/**
 * Ushar order receiver for Google Sheets.
 *
 * Every order placed on the website lands as a new row in the "Orders" tab, and (optionally)
 * an email alert is sent. Setup steps: integrations/google-sheets/SETUP.md in the website project.
 *
 * Security:
 * - Each order is signed by the website (HMAC-SHA256 with ORDER_WEBHOOK_SECRET). Unsigned or
 *   tampered requests are rejected, so nobody can push fake orders into the sheet.
 * - Orders older than 10 minutes are rejected (stops replays); the same order ref is never added twice.
 * - Customer text is written as plain text, never as a formula (blocks spreadsheet formula injection).
 */

const SHEET_NAME = "Orders";
const STATUSES = ["New", "Confirmed", "Dispatched", "Delivered", "Cancelled", "Returned"];
const HEADERS = [
  "Received (PKT)", "Order ref", "Status", "Name", "Phone", "WhatsApp", "City", "Address",
  "Email", "Items", "Subtotal (Rs)", "Delivery (Rs)", "Total (Rs)", "Notes", "Payment",
];
const COLUMN_WIDTHS = [130, 110, 105, 160, 130, 90, 110, 260, 180, 300, 100, 100, 100, 220, 130];
const MAX_AGE_MS = 10 * 60 * 1000;

/* ------------------------------------------------------------------ Sheet menu */

function onOpen() {
  SpreadsheetApp.getUi().createMenu("Ushar").addItem("Connect website…", "connectWebsite").addToUi();
}

function connectWebsite() {
  const ui = SpreadsheetApp.getUi();
  const secret = ui.prompt(
    "Connect website (1 of 2)",
    "Paste the ORDER_WEBHOOK_SECRET value from the website settings:",
    ui.ButtonSet.OK_CANCEL,
  );
  if (secret.getSelectedButton() !== ui.Button.OK) return;
  const value = secret.getResponseText().trim();
  if (value.length < 32) {
    ui.alert("That secret looks too short. Copy the whole value and try again.");
    return;
  }
  const email = ui.prompt(
    "Connect website (2 of 2)",
    "Email address for new-order alerts (leave empty for no emails):",
    ui.ButtonSet.OK_CANCEL,
  );
  if (email.getSelectedButton() !== ui.Button.OK) return;

  PropertiesService.getScriptProperties().setProperties({
    ORDER_WEBHOOK_SECRET: value,
    NOTIFY_EMAIL: email.getResponseText().trim(),
  });
  ordersSheet_();
  ui.alert(
    "Connected.\n\nNext: Deploy → New deployment → Web app (Execute as: Me, Who has access: Anyone). " +
      "Copy the Web app URL into ORDER_WEBHOOK_URL on the website.",
  );
}

/* ------------------------------------------------------------------ Web endpoint */

function doPost(e) {
  try {
    const props = PropertiesService.getScriptProperties();
    const secret = props.getProperty("ORDER_WEBHOOK_SECRET");
    if (!secret) return reply_({ ok: false, error: "not_configured" });

    const body = e && e.postData ? String(e.postData.contents || "") : "";
    const sig = String((e && e.parameter && e.parameter.sig) || "");
    if (!body || body.length > 16384 || !safeEqual_(sig, hmacHex_(body, secret))) {
      return reply_({ ok: false, error: "bad_signature" });
    }

    const order = JSON.parse(body);
    if (!/^USH-[A-Z0-9]{6}$/.test(String(order.ref))) return reply_({ ok: false, error: "bad_ref" });
    const age = Math.abs(Date.now() - new Date(order.createdAt).getTime());
    if (!(age < MAX_AGE_MS)) return reply_({ ok: false, error: "stale" });

    const lock = LockService.getScriptLock();
    lock.waitLock(20000);
    try {
      const sheet = ordersSheet_();
      if (alreadyRecorded_(sheet, order.ref)) return reply_({ ok: true, duplicate: true });
      sheet.appendRow(rowFor_(order));
      SpreadsheetApp.flush();
    } finally {
      lock.releaseLock();
    }

    notify_(order, props.getProperty("NOTIFY_EMAIL"));
    return reply_({ ok: true });
  } catch (err) {
    console.error("Order receiver failed:", err);
    return reply_({ ok: false, error: "server_error" });
  }
}

function doGet() {
  return reply_({ ok: false, error: "post_only" });
}

/* ------------------------------------------------------------------ Helpers */

function ordersSheet_() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sheet = ss.getSheetByName(SHEET_NAME);
  if (sheet) return sheet;

  sheet = ss.insertSheet(SHEET_NAME, 0);
  sheet
    .getRange(1, 1, 1, HEADERS.length)
    .setValues([HEADERS])
    .setFontWeight("bold")
    .setBackground("#4a2e1d")
    .setFontColor("#f4e7d6");
  sheet.setFrozenRows(1);
  COLUMN_WIDTHS.forEach((w, i) => sheet.setColumnWidth(i + 1, w));
  sheet
    .getRange("C2:C")
    .setDataValidation(SpreadsheetApp.newDataValidation().requireValueInList(STATUSES, true).setAllowInvalid(false).build());
  sheet.getRange("H2:J").setWrap(true);
  sheet.getRange("N2:N").setWrap(true);
  sheet.getRange("K2:M").setNumberFormat("#,##0");
  return sheet;
}

function alreadyRecorded_(sheet, ref) {
  const last = sheet.getLastRow();
  if (last < 2) return false;
  return !!sheet.getRange(2, 2, last - 1, 1).createTextFinder(ref).matchEntireCell(true).findNext();
}

function rowFor_(o) {
  const c = o.customer || {};
  const digits = String(c.phone || "").replace(/\D/g, "");
  const items = (o.lines || [])
    .map((l) => `${num_(l.qty)} × ${l.name} (${l.size}) @ Rs ${money_(l.unitPrice)}`)
    .join("\n");
  return [
    Utilities.formatDate(new Date(o.createdAt), "Asia/Karachi", "yyyy-MM-dd HH:mm"),
    text_(o.ref),
    "New",
    text_(c.name),
    text_(c.phone),
    /^92\d{10}$/.test(digits) ? `=HYPERLINK("https://wa.me/${digits}","Message")` : "",
    text_(c.city),
    text_(c.address),
    text_(c.email),
    text_(items),
    num_(o.subtotal),
    num_(o.delivery),
    num_(o.total),
    text_(o.notes),
    o.payment === "cash_on_delivery" ? "Cash on delivery" : text_(o.payment),
  ];
}

function notify_(o, to) {
  if (!to) return;
  try {
    const c = o.customer || {};
    const lines = (o.lines || []).map((l) => `  ${l.qty} × ${l.name} (${l.size})   Rs ${money_(l.total)}`);
    MailApp.sendEmail({
      to: to,
      subject: `New Ushar order ${o.ref}: Rs ${money_(o.total)} (${oneLine_(c.city)})`,
      body: [
        `Order ${o.ref}, cash on delivery`,
        "",
        ...lines,
        "",
        `Subtotal  Rs ${money_(o.subtotal)}`,
        `Delivery  Rs ${money_(o.delivery)}`,
        `Total     Rs ${money_(o.total)}`,
        "",
        `${c.name}`,
        `${c.phone}${c.email ? "  ·  " + c.email : ""}`,
        `${c.address}, ${c.city}`,
        o.notes ? `\nNotes: ${o.notes}` : "",
        "",
        `Open the sheet: ${SpreadsheetApp.getActiveSpreadsheet().getUrl()}`,
      ].join("\n"),
    });
  } catch (err) {
    console.error("Order email failed (the order is still saved in the sheet):", err);
  }
}

function hmacHex_(message, key) {
  const bytes = Utilities.computeHmacSha256Signature(message, key, Utilities.Charset.UTF_8);
  return bytes.map((b) => ((b + 256) % 256).toString(16).padStart(2, "0")).join("");
}

function safeEqual_(a, b) {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return diff === 0;
}

/** Customer text as plain text: a leading = + - @ would otherwise make Sheets run it as a formula. */
function text_(v) {
  if (v === null || v === undefined) return "";
  const s = String(v);
  return /^[=+\-@\t\r]/.test(s) ? "'" + s : s;
}

function oneLine_(v) {
  return String(v || "").replace(/[\r\n]+/g, " ").slice(0, 60);
}

function num_(v) {
  const n = Number(v);
  return Number.isFinite(n) ? n : "";
}

function money_(v) {
  return String(Math.round(Number(v) || 0)).replace(/\B(?=(\d{3})+(?!\d))/g, ",");
}

function reply_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}
