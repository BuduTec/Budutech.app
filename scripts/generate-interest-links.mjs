#!/usr/bin/env node
// Generate signed per-company "I'm interested" links for Sender import.
//
// Usage:
//   INTEREST_LINK_SECRET=<same secret as Vercel> \
//     node scripts/generate-interest-links.mjs input.csv output.csv
//
// Input CSV columns: email,company_name,rc_number,registration_date
// Output adds: registration_year, interested_url, read_more_url
// Never commit the secret or the output CSV (it contains recipient emails).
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

const exp = Math.floor(Date.now() / 1000) + 90 * 24 * 3600; // 90 days
const out = [[...header, "registration_year", "interested_url", "read_more_url"]];
let skipped = 0;
for (const row of rows.slice(1)) {
  const email = (row[idx.email] || "").trim().toLowerCase();
  const companyName = (row[idx.company_name] || "").trim();
  const rcNumber = (row[idx.rc_number] || "").trim();
  const year = Number((row[idx.registration_date] || "").slice(0, 4));
  if (!email || !companyName || !rcNumber || !year) { skipped++; continue; }
  const data = Buffer.from(JSON.stringify({
    companyName, rcNumber, registrationYear: year, email, exp,
  })).toString("base64url");
  const sig = createHmac("sha256", secret).update(data).digest("base64url");
  out.push([...row, String(year),
    `https://budutech.app/annual-returns/interested?t=${data}.${sig}`,
    "https://budutech.app/annual-returns"]);
}
writeFileSync(output, out.map((r) => r.map(csvCell).join(",")).join("\n") + "\n");
console.log(`Wrote ${out.length - 1} rows to ${output} (${skipped} skipped). Links expire in 90 days.`);
