import { createPool, type Pool } from "mysql2/promise";
import type { EnquiryRecord } from "@/services/contact.service";

let pool: Pool | undefined;

export class MysqlEnquiryError extends Error {
  constructor(readonly code: string) {
    super(code);
  }
}

function getPool() {
  if (pool) return pool;

  const host = process.env.MYSQL_HOST?.trim() || "localhost";
  const port = Number(process.env.MYSQL_PORT?.trim() || 3306);
  const database = process.env.MYSQL_DATABASE?.trim();
  const user = process.env.MYSQL_USER?.trim();
  const password = process.env.MYSQL_PASSWORD;
  if (!database || !user || !password || !Number.isInteger(port) || port < 1 || port > 65535) {
    throw new MysqlEnquiryError("MYSQL_CONFIG");
  }

  pool = createPool({
    host,
    port,
    database,
    user,
    password,
    charset: "utf8mb4",
    connectionLimit: 5,
    queueLimit: 50,
    connectTimeout: 10000,
  });
  return pool;
}

export async function saveMysqlEnquiry({ id, fields }: EnquiryRecord) {
  const { name, email, phone, organization, city, category, product, message } = fields;
  try {
    await getPool().execute(
      `INSERT INTO websiteenquries
        (enquiry_id, name, email, phone, organization, city, category, product, message)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
        ON DUPLICATE KEY UPDATE enquiry_id = websiteenquries.enquiry_id`,
      [id, name, email, phone || null, organization || null, city || null, category, product || null, message || null],
    );
  } catch (error) {
    const code = error && typeof error === "object" && "code" in error ? error.code : undefined;
    throw new MysqlEnquiryError(typeof code === "string" && /^[A-Z0-9_]+$/.test(code) ? code : "MYSQL_WRITE_FAILED");
  }
}
