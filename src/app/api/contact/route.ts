import { randomUUID } from "node:crypto";
import { appendFile, mkdir } from "node:fs/promises";
import path from "node:path";
import { catalogProducts } from "@/data/products/catalog-products";
import { getProductBrochure } from "@/data/products/product-brochures";
import { brochureCategory, parseEnquiry } from "@/lib/validations";
import { enquiryIdPattern, managedQueueEnabled } from "@/services/contact.service";
import { deliverEnquiry, DeliveryError, googleDeliveryConfigured } from "@/services/enquiry-delivery";
import { enqueueEnquiry } from "@/services/enquiry-queue";

export async function POST(request: Request) {
  const dev = process.env.NODE_ENV === "development";
  const queued = managedQueueEnabled();
  const localTest = dev && !queued && (process.env.ENQUIRY_LOCAL_TEST === "1" ||
    (!process.env.GOOGLE_ENQUIRY_URL?.trim() && !process.env.GOOGLE_ENQUIRY_SECRET?.trim()));

  const data = await request.formData().catch(() => null);
  const enquiry = data && parseEnquiry(data);
  if (!enquiry) {
    return Response.json({ error: "Check the required fields and enter a valid email address." }, { status: 400 });
  }

  const product = catalogProducts.find((item) => item.name === enquiry.product);
  if (enquiry.product && !product) {
    return Response.json({ error: "The selected product could not be found." }, { status: 400 });
  }

  const brochure = enquiry.category === brochureCategory && product && getProductBrochure(product.slug);
  if (enquiry.category === brochureCategory && !brochure) {
    return Response.json({ error: "A brochure is unavailable for this product." }, { status: 400 });
  }
  const result = { ok: true, ...(brochure ? { brochure } : {}) };

  try {
    if (localTest) {
      const directory = path.join(process.cwd(), ".local");
      const entry = JSON.stringify({ submittedAt: new Date().toISOString(), ...enquiry });
      await mkdir(directory, { recursive: true, mode: 0o700 });
      await appendFile(path.join(directory, "enquiries.jsonl"), `${entry}\n`, { mode: 0o600 });
      return Response.json({ ...result, localTest: true });
    }

    const id = request.headers.get("Idempotency-Key") ?? randomUUID();
    if (!enquiryIdPattern.test(id)) {
      return Response.json({ error: "Invalid submission identifier." }, { status: 400 });
    }
    if (!googleDeliveryConfigured()) throw new DeliveryError("sheet_setup_required");
    const record = { id: id.toLowerCase(), submittedAt: new Date().toISOString(), fields: enquiry };
    if (queued) await enqueueEnquiry(record);
    else await deliverEnquiry(record);

    return Response.json({ ...result, enquiryId: record.id });
  } catch (error) {
    const code = error instanceof DeliveryError ? error.code : "";
    const diagnostic = code === "sheet_setup_required"
      ? "Google Sheets is not configured. Check the Apps Script web app URL, secret, and delivery setup."
      : code === "unauthorized"
        ? "Google Apps Script denied access. Check the shared secret and web app permissions."
        : code === "google_unconfirmed"
          ? "Google did not confirm this enquiry. Run setupEnquiryDelivery and deploy the latest Apps Script version."
        : "";
    return Response.json({
      error: dev && diagnostic ? diagnostic : "Enquiries are temporarily unavailable.",
    }, { status: 503 });
  }
}
