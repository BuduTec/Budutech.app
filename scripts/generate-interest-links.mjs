#!/usr/bin/env node
// Generate signed per-company CAC email links for Sender import.
// 2024 (and earlier) cohort: intent=interested, CTA "I'm interested".
// 2025 cohort: intent=january_reminder, CTA "Remind me in January".
// Usage: INTEREST_LINK_SECRET=<Vercel secret> node scripts/generate-interest-links.mjs in.csv out.csv
// Input: email,company_name,rc_number,registration_date
// Output adds: registration_year,registration_date_display,cta_label,cta_url,interested_url,read_more_url
import { createHmac } from "crypto";
import { readFileSync, writeFileSync } from "fs";

const secret = process.env.INTEREST_LINK_SECRET?.trim();
if (!secret || secret.length < 24) {
  console.error("Set INTEREST_LINK_SECRET (24+ chars), identical to the Vercel value.");
  process.exit(1);
}
const [input, output] = process.argv.slice(2);
if (!input || !output) {
  console.error("Usage: node scripts/generate-interest-links.mjs input.csv output.csv");
  process.exit(1);
}

function parseCsv(text) {
  const rows = [];
  let row = [], field = "", quoted = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (quoted) {
      if (c === '"' && text[i + 1] === '"') { field += '"'; i++; }
      else if (c === '"') quoted = false;
      else field += c;
    } else if (c === '"') quoted = true;
    else if (c === ",") { row.push(field); field = ""; }
    else if (c === "\n" || c === "\r") {
      if (c === "\r" && text[i + 1] === "\n") i++;
      row.push(field); field = "";
      if (row.some((v) => v.trim())) rows.push(row);
      row = [];
    } else field += c;
  }
  row.push(field);
  if (row.some((v) => v.trim())) rows.push(row);
  return rows;
}

const csvCell = (v) => (/[",\n]/.test(v) ? `"${v.replace(/"/g, '""')}"` : v);
const rows = parseCsv(readFileSync(input, "utf8"));
const header = rows[0].map((h) => h.trim());
const idx = Object.fromEntries(header.map((h, i) => [h, i]));
for (const col of ["email", "company_name", "rc_number", "registration_date"]) {
  if (!(col in idx)) { console.error(`Missing column: ${col}`); process.exit(1); }
}

const exp = Math.floor(Date.now() / 1000) + 90 * 24 * 3600;
const out = [[...header, "registration_year", "registration_date_display", "cta_label", "cta_url", "interested_url", "read_more_url"]];
let skipped = 0;
for (const row of rows.slice(1)) {
  const email = (row[idx.email] || "").trim().toLowerCase();
  const companyName = (row[idx.company_name] || "").trim();
  const rcNumber = (row[idx.rc_number] || "").trim();
  const registrationDate = (row[idx.registration_date] || "").trim().slice(0, 10);
  const year = Number(registrationDate.slice(0, 4));
  if (!email || !companyName || !rcNumber || !year) { skipped++; continue; }
  const intent = year === 2025 ? "january_reminder" : "interested";
  const ctaLabel = intent === "january_reminder" ? "Remind me in January" : "I'm interested";
  const display = /^\d{4}-\d{2}-\d{2}$/.test(registrationDate)
    ? new Date(`${registrationDate}T00:00:00Z`).toLocaleDateString("en-GB", {
        day: "numeric", month: "long", year: "numeric", timeZone: "UTC",
      })
    : String(year);
  const data = Buffer.from(JSON.stringify({
    companyName, rcNumber, registrationYear: year,
    registrationDate: /^\d{4}-\d{2}-\d{2}$/.test(registrationDate) ? registrationDate : null,
    email, intent, exp,
  })).toString("base64url");
  const sig = createHmac("sha256", secret).update(data).digest("base64url");
  const url = `https://budutech.app/annual-returns/interested?t=${data}.${sig}`;
  out.push([...row, String(year), display, ctaLabel, url, url, "https://budutech.app/annual-returns"]);
}
writeFileSync(output, out.map((r) => r.map(csvCell).join(",")).join("\n") + "\n");
console.log(`Wrote ${out.length - 1} rows to ${output} (${skipped} skipped). Links expire in 90 days.`);
