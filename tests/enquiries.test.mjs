import assert from "node:assert/strict";
import { randomUUID } from "node:crypto";
import { readFileSync } from "node:fs";
import { mkdtemp, readFile, rm } from "node:fs/promises";
import { createRequire } from "node:module";
import { tmpdir } from "node:os";
import path from "node:path";
import { test } from "node:test";
import vm from "node:vm";
import ts from "typescript";

const require = createRequire(import.meta.url);
const script = readFileSync("scripts/google-enquiries.gs", "utf8");
const led = "KFT RGB LED Drone Status Indicator";
const general = { name: "Test enquiry", email: "test@example.com", phone: "", organization: "", city: "", category: "General enquiry", product: "", message: "Testing" };
const product = { ...general, category: "Product enquiry", product: led, message: "" };
const brochure = { ...product, category: "Brochure download", city: "Hyderabad", phone: "2025550100" };

function makeRequest(payload, id = randomUUID()) {
  return new Request("https://localhost/api/contact", {
    method: "POST", headers: { "Idempotency-Key": id }, body: new URLSearchParams(payload),
  });
}

function googleMock() {
  const rows = new Map();
  let writes = 0;
  const sheet = {
    getMaxRows: () => 1000,
    getLastRow: () => Math.max(1, ...rows.keys()),
    getRange(row, _column, count = 1) {
      return {
        createTextFinder: (id) => ({
          matchEntireCell: () => ({
            findNext: () => Array.from({ length: count }, (_, index) => rows.get(row + index))
              .find((values) => values?.[0] === id),
          }),
        }),
        getDisplayValues: () => Array.from({ length: count }, (_, index) => [rows.get(row + index)?.[0] ?? ""]),
        setValues: ([values]) => {
          writes++;
          rows.set(row, values.map((value) => value.replace(/^'/, "")));
        },
      };
    },
  };
  const properties = {
    GOOGLE_ENQUIRY_SECRET: "test-key",
    ENQUIRY_DELIVERY_ENVIRONMENT: "staging",
    ENQUIRY_DELIVERY_SHEET_ID: "test-sheet",
    ENQUIRY_DELIVERY_TAB_ID: "1",
  };
  const sandbox = vm.createContext({
    PropertiesService: { getScriptProperties: () => ({ getProperty: (key) => properties[key] }) },
    SpreadsheetApp: { openById: () => ({ getSheetById: () => sheet }), flush() {} },
    LockService: { getScriptLock: () => ({ tryLock: () => true, releaseLock() {} }) },
    ContentService: { MimeType: { JSON: "json" }, createTextOutput: (body) => ({ setMimeType: () => body }) },
  });
  vm.runInContext(script, sandbox);
  return {
    rows, writes: () => writes,
    post: (body) => JSON.parse(sandbox.doPost({ postData: { contents: body } })),
  };
}

async function setup(t) {
  const directory = await mkdtemp(path.join(tmpdir(), "kft-enquiry-test-"));
  t.after(() => rm(directory, { recursive: true, force: true }));
  const google = googleMock();
  const topics = new Map();
  const queueOptions = [];
  const retryDelays = [];
  const mysqlRows = new Map();
  const failure = { queue: false, timeoutAfterWrite: false, googleStatus: 0, mysql: false };
  const env = {
    NODE_ENV: "production", ENQUIRY_DELIVERY_MODE: "queue", ENQUIRY_ENVIRONMENT: "staging",
    GOOGLE_ENQUIRY_URL: "https://script.google.com/macros/s/mock/exec", GOOGLE_ENQUIRY_SECRET: "test-key",
  };
  class MockQueue {
    constructor(options) { queueOptions.push(options); }

    async send(topic, payload, options) {
      if (failure.queue) throw new Error("Queue unavailable");
      const messages = topics.get(topic) ?? new Map();
      topics.set(topic, messages);
      if (messages.has(options.idempotencyKey)) return { messageId: messages.get(options.idempotencyKey).messageId };
      const entry = { messageId: randomUUID(), payload, deliveryCount: 0 };
      messages.set(options.idempotencyKey, entry);
      return { messageId: entry.messageId };
    }

    async receive(topic, group, handler, options) {
      const messages = [...(topics.get(topic)?.values() ?? [])]
        .filter((entry) => entry.acked !== group && (!options.messageId || entry.messageId === options.messageId))
        .slice(0, options.limit ?? 1);
      for (const entry of messages) {
        entry.deliveryCount++;
        try {
          await handler(entry.payload, entry);
          entry.acked = group;
        } catch (error) {
          if (!options.retry) throw error;
          retryDelays.push(options.retry(error, entry).afterSeconds);
        }
      }
      return messages.length ? { ok: true } : { ok: false, reason: "empty" };
    }
  }

  const mockFetch = async (input, { body }) => {
    assert.equal(new URL(input).hostname, "script.google.com");
    if (failure.googleStatus) return new Response(null, { status: failure.googleStatus });
    const result = google.post(body);
    if (failure.timeoutAfterWrite) {
      failure.timeoutAfterWrite = false;
      throw new Error("Simulated timeout after committed Sheet write");
    }
    return Response.json(result);
  };

  const modules = {
    "@vercel/queue": { PollingQueueClient: MockQueue },
    "@/data/products/catalog-products": { catalogProducts: [{ name: led, slug: "led" }] },
    "mysql2/promise": {
      createPool(options) {
        assert.equal(options.database, "test-enquiries");
        return {
          async execute(sql, parameters) {
            assert.match(sql, /INSERT INTO websiteenquries/);
            assert.match(sql, /ON DUPLICATE KEY UPDATE/);
            assert.equal(sql.match(/\?/g).length, parameters.length);
            if (failure.mysql) throw new Error("Database unavailable");
            if (!mysqlRows.has(parameters[0])) mysqlRows.set(parameters[0], [...parameters]);
          },
        };
      },
    },
  };
  function load(file) {
    const exports = {};
    const output = ts.transpileModule(readFileSync(file, "utf8"), {
      compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022, esModuleInterop: true },
    }).outputText;
    vm.runInNewContext(output, {
      exports, require: (name) => modules[name] ?? require(name),
      fetch: mockFetch, Response, URL, AbortSignal, process: { env, cwd: () => directory },
    });
    return exports;
  }
  modules["@/lib/validations"] = load("src/lib/validations.ts");
  modules["@/data/products/product-brochures"] = load("src/data/products/product-brochures.ts");
  modules["@/services/contact.service"] = load("src/services/contact.service.ts");
  modules["@/services/enquiry-mysql"] = load("src/services/enquiry-mysql.ts");
  modules["@/services/enquiry-delivery"] = load("src/services/enquiry-delivery.ts");
  const queue = load("src/services/enquiry-queue.ts");
  modules["@/services/enquiry-queue"] = queue;
  const { POST } = load("src/app/api/contact/route.ts");
  return { POST, queue, google, failure, env, directory, topics, queueOptions, retryDelays, mysqlRows };
}

test("rejects invalid data and does not report success if the queue rejects the write", async (t) => {
  const { POST, failure, topics } = await setup(t);
  assert.equal((await POST(makeRequest({ ...general, email: "invalid" }))).status, 400);
  assert.equal((await POST(makeRequest({ ...brochure, city: "" }))).status, 400);
  assert.equal((await POST(makeRequest({ ...general, message: "   " }))).status, 400);
  assert.equal((await POST(makeRequest({ ...product, phone: "call me" }))).status, 400);
  assert.equal((await POST(makeRequest({ ...brochure, phone: "" }))).status, 400);
  failure.queue = true;
  assert.equal((await POST(makeRequest(general))).status, 503);
  assert.equal(topics.size, 0);
});

test("local direct delivery uses Google without a database, and explicit file mode stays isolated", async (t) => {
  const { POST, env, google, directory } = await setup(t);
  env.NODE_ENV = "development";
  delete env.ENQUIRY_DELIVERY_MODE;
  const response = await POST(makeRequest(product));
  assert.equal(response.status, 200);
  assert.equal(google.writes(), 1);
  env.ENQUIRY_LOCAL_TEST = "1";
  assert.deepEqual(await (await POST(makeRequest(general))).json(), { ok: true, localTest: true });
  const saved = await readFile(path.join(directory, ".local", "enquiries.jsonl"), "utf8");
  assert.equal(JSON.parse(saved).email, general.email);
  assert.equal(google.writes(), 1);
});

test("MySQL mode saves all enquiry types, deduplicates retries and reports write failures", async (t) => {
  const { POST, env, failure, google, mysqlRows, topics } = await setup(t);
  Object.assign(env, {
    NODE_ENV: "development",
    ENQUIRY_DELIVERY_MODE: "mysql",
    ENQUIRY_LOCAL_TEST: "1",
    MYSQL_DATABASE: "test-enquiries",
    MYSQL_USER: "test-user",
    MYSQL_PASSWORD: "test-password",
  });
  delete env.GOOGLE_ENQUIRY_URL;
  delete env.GOOGLE_ENQUIRY_SECRET;

  const id = randomUUID();
  for (const payload of [general, { ...general, message: "Retry" }]) {
    assert.deepEqual(await (await POST(makeRequest(payload, id))).json(), { ok: true, enquiryId: id });
  }
  assert.equal(mysqlRows.get(id).at(-1), general.message);
  assert.equal((await POST(makeRequest(product))).status, 200);
  assert.equal((await (await POST(makeRequest(brochure))).json()).brochure.endsWith(".pdf"), true);
  assert.equal(mysqlRows.size, 3);
  assert.equal(google.writes(), 0);
  assert.equal(topics.size, 0);

  failure.mysql = true;
  assert.equal((await POST(makeRequest(general))).status, 503);
  assert.equal(mysqlRows.size, 3);
});

test("dual delivery confirms both writes and safely retries partial failures", async (t) => {
  const { POST, env, failure, google, mysqlRows, topics } = await setup(t);
  Object.assign(env, {
    ENQUIRY_DELIVERY_MODE: "both",
    MYSQL_DATABASE: "test-enquiries",
    MYSQL_USER: "test-user",
    MYSQL_PASSWORD: "test-password",
  });

  const contactId = randomUUID();
  failure.googleStatus = 503;
  assert.equal((await POST(makeRequest(general, contactId))).status, 503);
  assert.ok(mysqlRows.has(contactId));
  assert.equal(google.writes(), 0);
  failure.googleStatus = 0;
  assert.equal((await POST(makeRequest(general, contactId))).status, 200);

  const brochureId = randomUUID();
  failure.timeoutAfterWrite = true;
  assert.equal((await POST(makeRequest(brochure, brochureId))).status, 503);
  const brochureResponse = await POST(makeRequest(brochure, brochureId));
  assert.equal(brochureResponse.status, 200);
  assert.match((await brochureResponse.json()).brochure, /\.pdf$/);

  const productId = randomUUID();
  failure.mysql = true;
  assert.equal((await POST(makeRequest(product, productId))).status, 503);
  assert.equal(google.writes(), 2);
  failure.mysql = false;
  assert.equal((await POST(makeRequest(product, productId))).status, 200);

  const ids = [contactId, brochureId, productId];
  assert.deepEqual([...mysqlRows.keys()], ids);
  assert.deepEqual([...google.rows.values()].map(([id]) => id), ids);
  assert.equal(google.writes(), 3);
  assert.equal(topics.size, 0);
});

test("accepts 300 concurrent requests across all three flows and delivers distinct Sheet rows", async (t) => {
  const { POST, queue, topics, google, queueOptions } = await setup(t);
  const flows = [general, product, brochure];
  const ids = Array.from({ length: 300 }, () => randomUUID());
  const timings = await Promise.all(ids.map(async (id, index) => {
    const started = performance.now();
    const response = await POST(makeRequest(flows[index % 3], id));
    assert.equal(response.status, 200);
    const body = await response.json();
    assert.equal(body.enquiryId, id);
    if (index % 3 === 2) assert.match(body.brochure, /KFT-LED.*\.pdf$/);
    else assert.equal(body.brochure, undefined);
    return performance.now() - started;
  }));
  assert.equal(topics.get("kft-enquiries-staging").size, 300);
  assert.equal(google.writes(), 0);
  for (let delivered = 0; delivered < 300;) {
    const batch = await queue.drainEnquiries();
    assert.ok(batch.delivered > 0);
    delivered += batch.delivered;
  }
  const report = google.post(JSON.stringify({ operation: "inspect", environment: "staging", secret: "test-key", ids }));
  assert.equal(google.writes(), 300);
  assert.ok(ids.every((id) => report.counts[id] === 1));
  assert.ok(queueOptions.every(({ headers }) => headers["Vqs-Max-Concurrency"] === "3"));
  timings.sort((a, b) => a - b);
  t.diagnostic(`300/300 mocked queue accepts, p95=${Math.round(timings[284])} ms in process`);
});

test("deduplicates producer retries and retries a committed Google write without appending twice", async (t) => {
  const { POST, queue, google, failure, topics, retryDelays } = await setup(t);
  const id = randomUUID();
  const replies = await Promise.all(Array.from({ length: 8 }, () => POST(makeRequest(brochure, id))));
  assert.ok(replies.every((response) => response.status === 200));
  assert.equal(topics.get("kft-enquiries-staging").size, 1);
  failure.timeoutAfterWrite = true;
  await queue.drainEnquiries();
  assert.equal(google.writes(), 1);
  assert.ok(retryDelays[0] >= 420);
  assert.equal([...google.rows.values()][0][0], id);
});

test("parks permanent failures and replays them after the cause is fixed", async (t) => {
  const { POST, queue, google, topics, failure } = await setup(t);
  assert.equal((await POST(makeRequest(general))).status, 200);
  failure.googleStatus = 401;
  assert.equal((await queue.drainEnquiries()).failed, 1);
  assert.equal(google.writes(), 0);
  const [failed] = topics.get("kft-enquiries-staging-failed").values();
  assert.equal(failed.payload.code, "unauthorized");
  failure.googleStatus = 0;
  assert.equal((await queue.replayFailedEnquiry(failed.messageId)).ok, true);
  assert.equal((await queue.drainEnquiries()).delivered, 1);
  assert.equal(google.writes(), 1);
});
