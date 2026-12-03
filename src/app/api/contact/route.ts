import { randomUUID } from "node:crypto";
import { appendFile, mkdir } from "node:fs/promises";
import path from "node:path";
import { catalogProducts } from "@/data/products/catalog-products";
import { getProductBrochure } from "@/data/products/product-brochures";
import { brochureCategory, parseEnquiry } from "@/lib/validations";
import { enquiryIdPattern, managedQueueEnabled } from "@/services/contact.service";
import { deliverEnquiry, DeliveryError, googleDeliveryConfigured } from "@/services/enquiry-delivery";
import { enqueueEnquiry } from "@/services/enquiry-queue";
import { MysqlEnquiryError, saveMysqlEnquiry } from "@/services/enquiry-mysql";

const mysqlDiagnostics: Record<string, string> = {
  MYSQL_CONFIG: "Check the MySQL database name, user, password and port in the server environment.",
  ECONNREFUSED: "MySQL refused the connection. Make sure MySQL is running at MYSQL_HOST and MYSQL_PORT. For a hosted database, use the database server's hostname when running the app on your computer.",
  ENOTFOUND: "The MySQL host could not be resolved. Check MYSQL_HOST.",
  ETIMEDOUT: "The MySQL connection timed out. Check the host, port, and database access settings.",
  ER_ACCESS_DENIED_ERROR: "MySQL rejected the login. Check the database user, password, and allowed hosts.",
  ER_BAD_DB_ERROR: "MySQL could not find the configured database. Check MYSQL_DATABASE.",
  ER_NO_SUCH_TABLE: "The selected MySQL database has no websiteenquries table.",
  ER_BAD_FIELD_ERROR: "The websiteenquries schema is missing an expected column. Check that the enquiry_id migration ran.",
};

export async function POST(request: Request) {
  const dev = process.env.NODE_ENV === "development";
  const queued = managedQueueEnabled();
  const mode = process.env.ENQUIRY_DELIVERY_MODE;
  const saveToMysql = mode === "mysql" || mode === "both";
  const saveToSheets = mode !== "mysql";
  const localTest = dev && !queued && !saveToMysql && (process.env.ENQUIRY_LOCAL_TEST === "1" ||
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
    const record = { id: id.toLowerCase(), submittedAt: new Date().toISOString(), fields: enquiry };
    if (saveToSheets && !googleDeliveryConfigured()) throw new DeliveryError("sheet_setup_required");
    if (saveToMysql) await saveMysqlEnquiry(record);
    if (saveToSheets) {
      if (queued) await enqueueEnquiry(record);
      else await deliverEnquiry(record);
    }

    return Response.json({ ...result, enquiryId: record.id });
  } catch (error) {
    if (error instanceof MysqlEnquiryError) {
      console.error("MySQL enquiry write failed", error.code);
      return Response.json({
        error: dev && mysqlDiagnostics[error.code] || "Enquiries are temporarily unavailable.",
      }, { status: 503 });
    }
    const code = error instanceof DeliveryError ? error.code : "";
    if (code) console.error("Google Sheets enquiry delivery failed", code);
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
