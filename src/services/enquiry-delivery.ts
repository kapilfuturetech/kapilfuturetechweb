import { deliveryEnvironment, type EnquiryRecord } from "@/services/contact.service";

const permanentCodes = new Set(["unauthorized", "environment_mismatch", "invalid_record", "slot_conflict", "sheet_setup_required"]);

export class DeliveryError extends Error {
  constructor(readonly code: string) {
    super(code);
  }

  get permanent() {
    return permanentCodes.has(this.code);
  }
}

export function googleDeliveryConfigured() {
  const url = process.env.GOOGLE_ENQUIRY_URL?.trim();
  return Boolean(url && /^https:\/\/script\.google\.com\/(?:a\/macros\/[^/]+\/|macros\/)s\/[\w-]+\/exec$/.test(url)
    && process.env.GOOGLE_ENQUIRY_SECRET?.trim());
}

export async function googleEnquiryRequest(payload: object) {
  if (!googleDeliveryConfigured()) throw new DeliveryError("sheet_setup_required");
  const response = await fetch(process.env.GOOGLE_ENQUIRY_URL!.trim(), {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      ...payload,
      environment: deliveryEnvironment(),
      secret: process.env.GOOGLE_ENQUIRY_SECRET?.trim(),
    }),
    cache: "no-store",
    signal: AbortSignal.timeout(15000),
  });
  if ([400, 401, 403, 404, 410].includes(response.status) ||
      response.url.startsWith("https://accounts.google.com/")) {
    throw new DeliveryError("unauthorized");
  }
  if (!response.ok) throw new DeliveryError(`google_http_${response.status}`);
  return await response.json().catch(() => ({ ok: false, code: "google_invalid_response" }));
}

export async function deliverEnquiry(record: EnquiryRecord) {
  let result;
  try {
    result = await googleEnquiryRequest({ operation: "deliver", record });
  } catch (error) {
    if (error instanceof DeliveryError) throw error;
    throw new DeliveryError("google_unreachable");
  }
  if (result?.ok === true && result.id === record.id) return;
  const code = typeof result?.code === "string" &&
    /^(?:unauthorized|environment_mismatch|invalid_record|slot_conflict|sheet_setup_required|google_busy|google_write_failed|google_invalid_response)$/.test(result.code)
    ? result.code : "google_unconfirmed";
  throw new DeliveryError(code);
}

export function retryDelay(error: unknown, deliveryCount: number) {
  const backoff = Math.min(3600, 30 * 2 ** Math.max(0, deliveryCount - 1));
  return Math.max(backoff, error instanceof DeliveryError && error.code === "google_unreachable" ? 420 : 0) +
    Math.floor(Math.random() * 15);
}
