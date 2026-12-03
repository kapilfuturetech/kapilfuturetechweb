import type { Enquiry } from "@/lib/validations";

export type DeliveryEnvironment = "production" | "staging";
export type EnquiryRecord = {
  id: string;
  submittedAt: string;
  fields: Enquiry;
};

export const enquiryIdPattern = /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

export function deliveryEnvironment(): DeliveryEnvironment {
  return process.env.ENQUIRY_ENVIRONMENT === "staging" ? "staging" : "production";
}

export function managedQueueEnabled() {
  return process.env.ENQUIRY_DELIVERY_MODE === "queue" ||
    (!process.env.ENQUIRY_DELIVERY_MODE && process.env.VERCEL === "1" && process.env.NODE_ENV === "production");
}
