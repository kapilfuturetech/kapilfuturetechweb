import { PollingQueueClient, type VercelRegion } from "@vercel/queue";
import { deliveryEnvironment, type EnquiryRecord } from "@/services/contact.service";
import { deliverEnquiry, DeliveryError, retryDelay } from "@/services/enquiry-delivery";

const retentionSeconds = 7 * 24 * 60 * 60;
const deliveryGroup = "google-sheet";
const replayGroup = "manual-replay";
type FailedDelivery = { record: EnquiryRecord; code: string };

function queueClient() {
  const configured = Number(process.env.ENQUIRY_GOOGLE_CONCURRENCY ?? 3);
  const concurrency = Number.isFinite(configured) ? Math.min(10, Math.max(1, Math.trunc(configured))) : 3;
  return {
    concurrency,
    client: new PollingQueueClient({
      region: (process.env.ENQUIRY_QUEUE_REGION ?? "iad1") as VercelRegion,
      deploymentId: null,
      headers: { "Vqs-Max-Concurrency": String(concurrency) },
    }),
  };
}

function topic() {
  return `kft-enquiries-${deliveryEnvironment()}`;
}

export async function enqueueEnquiry(record: EnquiryRecord) {
  await queueClient().client.send(topic(), record, { idempotencyKey: record.id, retentionSeconds });
}

export async function drainEnquiries() {
  const { client, concurrency } = queueClient();
  const counts = { delivered: 0, retried: 0, failed: 0 };
  const started = Date.now();

  for (let batch = 0; batch < 4 && Date.now() - started < 75_000; batch++) {
    const result = await client.receive<EnquiryRecord>(topic(), deliveryGroup, async (record, metadata) => {
      try {
        await deliverEnquiry(record);
        counts.delivered++;
      } catch (error) {
        const code = error instanceof DeliveryError ? error.code : "delivery_error";
        if ((error instanceof DeliveryError && error.permanent) || metadata.deliveryCount >= 10) {
          const failed = await client.send<FailedDelivery>(`${topic()}-failed`, { record, code }, {
            idempotencyKey: metadata.messageId,
            retentionSeconds,
          });
          counts.failed++;
          console.warn("Enquiry delivery failed", { id: record.id, failedMessageId: failed.messageId, code });
          return;
        }
        throw error;
      }
    }, {
      limit: concurrency,
      visibilityTimeoutSeconds: 420,
      retry: (error, metadata) => {
        counts.retried++;
        return { afterSeconds: retryDelay(error, metadata.deliveryCount) };
      },
    });
    if (!result.ok) break;
  }

  return counts;
}

export async function replayFailedEnquiry(messageId: string) {
  const { client } = queueClient();
  return client.receive<FailedDelivery>(`${topic()}-failed`, replayGroup, async ({ record }) => {
    await client.send(topic(), record, { idempotencyKey: `replay:${messageId}`, retentionSeconds });
  }, { messageId });
}
