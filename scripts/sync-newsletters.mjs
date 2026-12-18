#!/usr/bin/env node
/**
 * Syncs newsletter metadata from Action Network.
 * Run: node scripts/sync-newsletters.mjs
 *
 * Writes content/newsletters/index.json with metadata for all sent emails.
 * To add full content for a newsletter, save the email HTML to:
 *   content/newsletters/<id>.html
 */

import { writeFileSync, readFileSync, existsSync } from "fs";
import { join, dirname } from "path";
import { fileURLToPath } from "url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = join(__dirname, "..");
const CONTENT_DIR = join(ROOT, "content", "newsletters");
const INDEX_PATH = join(CONTENT_DIR, "index.json");

const API_KEY = process.env.ACTION_NETWORK_API_KEY;
if (!API_KEY) {
  console.error("ERROR: ACTION_NETWORK_API_KEY is not set.");
  console.error("Run: ACTION_NETWORK_API_KEY=<key> node scripts/sync-newsletters.mjs");
  process.exit(1);
}

const BASE_URL = "https://actionnetwork.org/api/v2";

async function fetchPage(page) {
  const url = `${BASE_URL}/messages?per_page=25&page=${page}`;
  const res = await fetch(url, { headers: { "OSDI-API-Token": API_KEY } });
  if (!res.ok) throw new Error(`API error ${res.status} on ${url}`);
  return res.json();
}

async function fetchAllMessages() {
  const messages = [];
  const first = await fetchPage(1);
  const totalPages = first.total_pages ?? 1;

  const EXCLUDED_IDS = [
    "9370d309-ce53-41b2-9be0-85a3a49eafe2", // Cancelled Workshop
    "2fbed0a7-acb0-427c-9e5b-e6e58a7cc359", // duplicate March 10 send
    "d8ddaa2a-8816-4069-96fe-b0f694349db4", // duplicate July 24 send
  ];
  const processPage = (data) => {
    for (const msg of data._embedded?.["osdi:messages"] ?? []) {
      if (msg.status !== "sent" || !msg.sent_start_date) continue;
      const id = msg.identifiers[0]?.replace("action_network:", "") ?? "";
      if (EXCLUDED_IDS.includes(id)) continue;
      messages.push({
        id,
        subject: msg.subject,
        name: msg.name,
        sentDate: msg.sent_start_date,
        adminUrl: msg.administrative_url,
      });
    }
  };

  processPage(first);
  for (let page = 2; page <= totalPages; page++) {
    processPage(await fetchPage(page));
  }

  return messages.sort((a, b) => b.sentDate.localeCompare(a.sentDate));
}

const messages = await fetchAllMessages();

// Merge with existing index to preserve any manually added fields
const existing = existsSync(INDEX_PATH)
  ? JSON.parse(readFileSync(INDEX_PATH, "utf8"))
  : [];
const existingById = Object.fromEntries(existing.map((m) => [m.id, m]));

const merged = messages.map((msg) => ({
  ...existingById[msg.id],
  ...msg,
  hasHtml: existsSync(join(CONTENT_DIR, `${msg.id}.html`)),
}));

writeFileSync(INDEX_PATH, JSON.stringify(merged, null, 2));
console.log(`✓ Synced ${merged.length} newsletters to content/newsletters/index.json`);
merged.forEach((m) => {
  const html = m.hasHtml ? "✓ html" : "  no html";
  console.log(`  [${html}] ${m.sentDate.slice(0, 10)}  ${m.subject}`);
});
console.log("\nTo add email content, save the HTML to:");
console.log("  content/newsletters/<id>.html");
