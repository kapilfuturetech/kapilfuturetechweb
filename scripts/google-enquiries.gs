const ENQUIRY_FIELDS = [
  { key: "name", title: "Full name", required: true },
  { key: "email", title: "Work email", required: true },
  { key: "phone", title: "Contact phone", required: false },
  { key: "organization", title: "Organization", required: false },
  { key: "city", title: "City", required: false },
  { key: "category", title: "Enquiry category", required: true },
  { key: "product", title: "Product", required: false },
  { key: "message", title: "Project requirements", required: false },
];

function setupEnquiries() {
  const properties = PropertiesService.getScriptProperties();
  let formId = properties.getProperty("ENQUIRY_FORM_ID");
  let form;

  if (formId) {
    form = FormApp.openById(formId);
  } else {
    form = FormApp.create("Kapil Future Tech Website Enquiries");
    formId = form.getId();
    properties.setProperty("ENQUIRY_FORM_ID", formId);
  }

  const itemIds = {};
  for (const field of ENQUIRY_FIELDS) {
    const existing = form.getItems().find((item) => item.getTitle() === field.title);
    const item = field.key === "message"
      ? (existing ? existing.asParagraphTextItem() : form.addParagraphTextItem())
      : (existing ? existing.asTextItem() : form.addTextItem());
    item.setTitle(field.title).setRequired(field.required);
    itemIds[field.key] = item.getId();
  }

  let sheetId;
  try {
    sheetId = form.getDestinationId();
  } catch (error) {
    // Google Forms throws when the form has never been linked to a sheet.
    if (!/form currently has no response destination/i.test(String(error))) throw error;
  }

  if (!sheetId) {
    sheetId = properties.getProperty("ENQUIRY_SHEET_ID");
    if (!sheetId) {
      sheetId = SpreadsheetApp.create("Kapil Future Tech Website Enquiries").getId();
      properties.setProperty("ENQUIRY_SHEET_ID", sheetId);
    }
    form.setDestination(FormApp.DestinationType.SPREADSHEET, sheetId);
  }

  properties.setProperty("ENQUIRY_ITEM_IDS", JSON.stringify(itemIds));
  console.log("Form editor: " + form.getEditUrl());
  console.log("Response sheet: " + SpreadsheetApp.openById(sheetId).getUrl());
}

function doPost(event) {
  try {
    const properties = PropertiesService.getScriptProperties();
    const secret = properties.getProperty("GOOGLE_ENQUIRY_SECRET");
    const payload = JSON.parse(event.postData.contents);
    if (!secret || payload.secret !== secret) return enquiryResult(false, { code: "unauthorized" });
    if (payload.operation) return handleEnquiryDelivery(payload, properties);
    if (!payload.enquiry) return enquiryResult(false);

    const fields = { city: "", ...payload.enquiry };
    if (ENQUIRY_FIELDS.some((field) => typeof fields[field.key] !== "string" ||
      (field.required && !fields[field.key].trim()))) return enquiryResult(false);

    if (fields.category === "Brochure download") {
      if (!fields.product.trim() || !fields.city.trim() || !fields.phone.trim()) return enquiryResult(false);
    } else if (fields.category === "Product enquiry") {
      if (!fields.product.trim()) return enquiryResult(false);
    } else if (!fields.message.trim()) {
      return enquiryResult(false);
    }

    const form = FormApp.openById(properties.getProperty("ENQUIRY_FORM_ID"));
    const itemIds = JSON.parse(properties.getProperty("ENQUIRY_ITEM_IDS"));
    const response = form.createResponse();
    for (const field of ENQUIRY_FIELDS) {
      const value = fields[field.key];
      if (!value) continue;
      const item = form.getItemById(itemIds[field.key]);
      const textItem = field.key === "message" ? item.asParagraphTextItem() : item.asTextItem();
      response.withItemResponse(textItem.createResponse(value));
    }
    response.submit();
    return enquiryResult(true);
  } catch {
    return enquiryResult(false);
  }
}

function enquiryResult(ok, details = {}) {
  return ContentService.createTextOutput(JSON.stringify({ ok, ...details }))
    .setMimeType(ContentService.MimeType.JSON);
}

const DELIVERY_HEADERS = ["Enquiry ID", "Submitted at (UTC)", ...ENQUIRY_FIELDS.map((field) => field.title)];
const DELIVERY_ID = /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

function setupEnquiryDelivery() {
  const properties = PropertiesService.getScriptProperties();
  const environment = properties.getProperty("ENQUIRY_DESTINATION_ENVIRONMENT");
  if (environment !== "production" && environment !== "staging") {
    throw new Error("Set ENQUIRY_DESTINATION_ENVIRONMENT to production or staging in Script properties.");
  }

  const formId = properties.getProperty("ENQUIRY_FORM_ID")?.trim();
  if (!formId) throw new Error("Run setupEnquiries first to create the form and save ENQUIRY_FORM_ID.");

  let form;
  try {
    form = FormApp.openById(formId);
  } catch (error) {
    throw new Error("Cannot open the form. Check that ENQUIRY_FORM_ID is the ID from the form's editor URL and that your account can edit it.", { cause: error });
  }
  const spreadsheet = SpreadsheetApp.openById(form.getDestinationId());
  const tabName = environment === "production" ? "Website enquiries" : "Website enquiries (staging)";
  let sheet = spreadsheet.getSheetByName(tabName);
  if (!sheet) {
    sheet = spreadsheet.insertSheet(tabName);
    sheet.getRange(1, 1, 1, DELIVERY_HEADERS.length).setValues([DELIVERY_HEADERS]);
    sheet.setFrozenRows(1);
  } else if (sheet.getRange(1, 1, 1, DELIVERY_HEADERS.length).getDisplayValues()[0].join("|") !== DELIVERY_HEADERS.join("|")) {
    throw new Error("The existing delivery tab has unexpected headers.");
  }

  properties.setProperties({
    ENQUIRY_DELIVERY_SHEET_ID: spreadsheet.getId(),
    ENQUIRY_DELIVERY_TAB_ID: String(sheet.getSheetId()),
    ENQUIRY_DELIVERY_ENVIRONMENT: environment,
  });
  console.log("Delivery tab: " + spreadsheet.getUrl() + "#gid=" + sheet.getSheetId());
}

function handleEnquiryDelivery(payload, properties) {
  const environment = properties.getProperty("ENQUIRY_DELIVERY_ENVIRONMENT");
  if (!environment) return enquiryResult(false, { code: "sheet_setup_required" });
  if (payload.environment !== environment) return enquiryResult(false, { code: "environment_mismatch" });

  try {
    const spreadsheetId = properties.getProperty("ENQUIRY_DELIVERY_SHEET_ID");
    const tabId = properties.getProperty("ENQUIRY_DELIVERY_TAB_ID");
    if (!spreadsheetId || !tabId) return enquiryResult(false, { code: "sheet_setup_required" });
    const sheet = SpreadsheetApp.openById(spreadsheetId).getSheetById(Number(tabId));
    if (!sheet) return enquiryResult(false, { code: "sheet_setup_required" });

    if (payload.operation === "inspect" && environment === "staging") {
      const ids = payload.ids;
      if (!Array.isArray(ids) || ids.length > 300 || ids.some((id) => !DELIVERY_ID.test(id))) {
        return enquiryResult(false, { code: "invalid_record" });
      }
      const counts = Object.fromEntries(ids.map((id) => [id, 0]));
      const total = sheet.getLastRow() - 1;
      if (ids.length && total > 0) {
        for (const [id] of sheet.getRange(2, 1, total, 1).getDisplayValues()) {
          if (Object.prototype.hasOwnProperty.call(counts, id)) counts[id]++;
        }
      }
      return enquiryResult(true, { environment, counts });
    }

    if (payload.operation !== "deliver") return enquiryResult(false, { code: "invalid_record" });
    const record = payload.record;
    if (!record || !DELIVERY_ID.test(record.id) || !Number.isFinite(Date.parse(record.submittedAt)) ||
        ENQUIRY_FIELDS.some(({ key }) => typeof record.fields?.[key] !== "string")) {
      return enquiryResult(false, { code: "invalid_record" });
    }

    const lock = LockService.getScriptLock();
    if (!lock.tryLock(2000)) return enquiryResult(false, { code: "google_busy" });
    try {
      const row = sheet.getLastRow() + 1;
      const existing = row > 2 && sheet.getRange(2, 1, row - 2, 1)
        .createTextFinder(record.id).matchEntireCell(true).findNext();
      if (existing) return enquiryResult(true, { id: record.id });
      if (row > sheet.getMaxRows()) sheet.insertRowsAfter(sheet.getMaxRows(), 100);

      const values = [record.id, record.submittedAt, ...ENQUIRY_FIELDS.map(({ key }) => record.fields[key])];
      // Treat visitor input as text, including formulas and phone numbers.
      sheet.getRange(row, 1, 1, values.length).setValues([values.map((value) => value ? "'" + value : "")]);
      SpreadsheetApp.flush();
      return enquiryResult(true, { id: record.id });
    } finally {
      lock.releaseLock();
    }
  } catch {
    return enquiryResult(false, { code: "google_write_failed" });
  }
}
