import { randomUUID } from "node:crypto";
import { setTimeout as wait } from "node:timers/promises";

const rawOrigin = process.env.STAGING_ENQUIRY_ORIGIN;
const token = process.env.STAGING_CRON_SECRET;
if (!rawOrigin || !token) throw new Error("Set STAGING_ENQUIRY_ORIGIN and STAGING_CRON_SECRET.");
const origin = new URL(rawOrigin);
if (origin.protocol !== "https:" || origin.pathname !== "/" || origin.username || origin.password ||
    origin.search || origin.hash || ["kapilfuturetech.com", "www.kapilfuturetech.com"].includes(origin.hostname)) {
  throw new Error("Use a dedicated HTTPS staging origin.");
}
const internal = new URL("/api/internal/enquiry-delivery", origin);
const contact = new URL("/api/contact", origin);

async function inspect(ids) {
  const response = await fetch(internal, {
    method: "POST",
    redirect: "error",
    headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
    body: JSON.stringify({ ids }),
    signal: AbortSignal.timeout(22000),
  });
  if (!response.ok) throw new Error(`Staging verification returned HTTP ${response.status}.`);
  const report = await response.json();
  if (report.environment !== "staging") throw new Error("The deployment did not confirm a staging Sheet.");
  return report;
}

// Check both the staging server and its Google destination before posting any leads.
await inspect([]);
const run = randomUUID();
const ids = Array.from({ length: 300 }, () => randomUUID());
const product = "KFT RGB LED Drone Status Indicator";
const results = await Promise.all(ids.map(async (id, index) => {
  const data = new URLSearchParams({
    name: `KFT staging test ${run} #${index + 1}`,
    email: `staging-${id}@example.com`,
    phone: "",
    organization: "",
    city: "",
    category: "General enquiry",
    product: "",
    message: "Synthetic load test. No follow-up needed.",
  });
  if (index % 3 !== 0) {
    data.set("category", index % 3 === 1 ? "Product enquiry" : "Brochure download");
    data.set("product", product);
    data.set("message", "");
  }
  if (index % 3 === 2) {
    data.set("city", "Hyderabad");
    data.set("phone", "2025550100");
  }

  const start = performance.now();
  try {
    const response = await fetch(contact, {
      method: "POST",
      redirect: "error",
      headers: { "Idempotency-Key": id },
      body: data,
      signal: AbortSignal.timeout(45000),
    });
    const body = await response.json().catch(() => null);
    return {
      status: response.status,
      accepted: response.ok && body?.ok === true && body.enquiryId === id &&
        (index % 3 !== 2 || body.brochure?.startsWith("/pdf/hardware/")),
      latency: performance.now() - start,
    };
  } catch {
    return { status: "network_error", accepted: false, latency: performance.now() - start };
  }
}));

const latencies = results.map(({ latency }) => latency).sort((a, b) => a - b);
const percentile = (p) => Math.round(latencies[Math.ceil(latencies.length * p) - 1]);
const accepted = results.filter((result) => result.accepted).length;
const statuses = Object.groupBy(results, ({ status }) => status);
console.log(JSON.stringify({
  run, submitted: ids.length, accepted, p50Ms: percentile(.5), p95Ms: percentile(.95),
  p99Ms: percentile(.99), maxMs: percentile(1),
  statuses: Object.fromEntries(Object.entries(statuses).map(([status, entries]) => [status, entries.length])),
}));

const deadline = Date.now() + Number(process.env.STAGING_DELIVERY_TIMEOUT_MS ?? 2700000);
let uniqueRows = 0;
let duplicateRows = 0;
do {
  try {
    const report = await inspect(ids);
    uniqueRows = ids.filter((id) => report.sheet[id] === 1).length;
    duplicateRows = ids.reduce((count, id) => count + Math.max(0, (report.sheet[id] ?? 0) - 1), 0);
    console.log(JSON.stringify({ accepted, uniqueRows, duplicateRows }));
    if (accepted < 300 || duplicateRows || uniqueRows === 300) break;
  } catch (error) {
    console.log(error.message);
  }
  if (Date.now() < deadline) await wait(15000);
} while (Date.now() < deadline);

if (accepted !== 300 || uniqueRows !== 300 || duplicateRows !== 0 ||
    percentile(.95) > Number(process.env.STAGING_MAX_P95_MS ?? 5000)) process.exitCode = 1;
