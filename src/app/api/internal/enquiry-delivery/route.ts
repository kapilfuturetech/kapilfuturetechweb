import { Buffer } from "node:buffer";
import { timingSafeEqual } from "node:crypto";
import { deliveryEnvironment, enquiryIdPattern, managedQueueEnabled } from "@/services/contact.service";
import { googleDeliveryConfigured, googleEnquiryRequest } from "@/services/enquiry-delivery";

import { drainEnquiries, replayFailedEnquiry } from "@/services/enquiry-queue";

export const maxDuration = 120;

function authorised(request: Request) {
  const secret = process.env.CRON_SECRET?.trim();
  if (!secret) return false;
  const expected = Buffer.from(`Bearer ${secret}`);
  const received = Buffer.from(request.headers.get("authorization") ?? "");
  return expected.length === received.length && timingSafeEqual(expected, received);
}

export async function GET(request: Request) {
  if (!authorised(request)) return new Response(null, { status: 401 });
  if (!managedQueueEnabled()) return Response.json({ mode: "direct" });
  if (!googleDeliveryConfigured()) return Response.json({ error: "Google delivery is not configured." }, { status: 503 });
  try {
    const counts = await drainEnquiries();
    return Response.json(counts);
  } catch {
    return Response.json({ error: "Enquiry delivery could not access its queue." }, { status: 503 });
  }
}

export async function POST(request: Request) {
  if (!authorised(request)) return new Response(null, { status: 404 });
  const body = await request.json().catch(() => null);
  if (body?.operation === "retry") {
    if (!managedQueueEnabled() || typeof body.messageId !== "string" || !/^[\w-]{1,256}$/.test(body.messageId)) {
      return new Response(null, { status: 400 });
    }
    try {
      const result = await replayFailedEnquiry(body.messageId);
      return Response.json(result, { status: result.ok ? 200 : 404 });
    } catch {
      return new Response(null, { status: 503 });
    }
  }
  if (deliveryEnvironment() !== "staging" || !managedQueueEnabled()) return new Response(null, { status: 404 });
  const ids: unknown = body?.ids;
  if (!Array.isArray(ids) || ids.length > 300 || new Set(ids).size !== ids.length ||
      !ids.every((id) => typeof id === "string" && enquiryIdPattern.test(id))) {
    return new Response(null, { status: 400 });
  }

  try {
    const sheet = await googleEnquiryRequest({ operation: "inspect", ids });
    if (sheet.ok !== true || sheet.environment !== "staging") return new Response(null, { status: 503 });
    return Response.json({ environment: "staging", sheet: sheet.counts });
  } catch {
    return new Response(null, { status: 503 });
  }
}
