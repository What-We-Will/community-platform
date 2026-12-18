#!/usr/bin/env node
/**
 * Opens a browser, lets you log in to Action Network, then fetches
 * the full HTML body of every sent email and saves it to:
 *   content/newsletters/<id>.html
 *
 * Run: node scripts/capture-newsletters.mjs
 */

import { chromium } from "playwright";
import { writeFileSync, readFileSync, existsSync, mkdirSync } from "fs";
import { join, dirname } from "path";
import { fileURLToPath } from "url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = join(__dirname, "..");
const CONTENT_DIR = join(ROOT, "content", "newsletters");
const INDEX_PATH = join(CONTENT_DIR, "index.json");

if (!existsSync(INDEX_PATH)) {
  console.error("Run `npm run sync-newsletters` first to generate the index.");
  process.exit(1);
}

mkdirSync(CONTENT_DIR, { recursive: true });

const index = JSON.parse(readFileSync(INDEX_PATH, "utf8"));
const missing = index.filter((m) => !existsSync(join(CONTENT_DIR, `${m.id}.html`)));

if (missing.length === 0) {
  console.log("All newsletters already captured.");
  process.exit(0);
}

console.log(`\nWill capture ${missing.length} newsletter(s).\n`);

// Connect to existing Chrome with remote debugging, or launch new browser
let browser, page;
try {
  browser = await chromium.connectOverCDP("http://localhost:9222");
  const contexts = browser.contexts();
  const ctx = contexts[0] ?? await browser.newContext();
  page = await ctx.newPage();
  console.log("Connected to existing Chrome session.");
} catch {
  console.log("Could not connect to Chrome on port 9222.");
  console.log("Launching new browser — please log in to admin.actionnetwork.org...\n");
  browser = await chromium.launch({ headless: false, slowMo: 100 });
  const context = await browser.newContext();
  page = await context.newPage();
}

const isLoginPage = (url) =>
  url.includes("sign_in") || url.includes("sign-in") || url.includes("login") || url.includes("/users/");

const waitUntilLoggedIn = async (label) => {
  const deadline = Date.now() + 300_000;
  while (Date.now() < deadline) {
    await page.waitForTimeout(2000);
    if (!isLoginPage(page.url())) return;
  }
  console.error(`Timed out waiting for login on ${label}.`);
  await browser.close();
  process.exit(1);
};

// Make sure we're logged into admin.actionnetwork.org
await page.goto("https://admin.actionnetwork.org/emails", { waitUntil: "domcontentloaded", timeout: 30_000 }).catch(() => {});
await page.waitForTimeout(2000);

if (isLoginPage(page.url())) {
  console.log("================================================");
  console.log("Please log in at: " + page.url());
  console.log("You have 5 minutes. Do NOT close the browser.");
  console.log("================================================\n");
  await waitUntilLoggedIn("admin.actionnetwork.org");
  await page.goto("https://admin.actionnetwork.org/emails", { waitUntil: "domcontentloaded", timeout: 30_000 }).catch(() => {});
  await page.waitForTimeout(1000);
}

console.log(`Session confirmed at: ${page.url()}`);
console.log("Fetching emails...\n");

for (const item of missing) {
  // Convert to admin subdomain URL
  const adminUrl = item.adminUrl.replace("actionnetwork.org/emails", "admin.actionnetwork.org/emails").replace("/manage", "");

  process.stdout.write(`  Fetching: ${item.subject} ... `);
  try {
    await page.goto(adminUrl, { waitUntil: "networkidle", timeout: 30_000 });
    await page.waitForTimeout(1500);

    // If redirected to login, re-authenticate
    if (isLoginPage(page.url())) {
      console.log("\n⚠ Session expired — please log in again in the browser...");
      await waitUntilLoggedIn("re-auth");
      await page.goto(adminUrl, { waitUntil: "domcontentloaded", timeout: 30_000 }).catch(() => {});
      await page.waitForTimeout(1500);
    }

    let html = null;

    // Look for preview iframe or email body content
    html = await page.evaluate(() => {
      // Email preview iframe
      const iframes = Array.from(document.querySelectorAll("iframe"));
      for (const iframe of iframes) {
        try {
          const doc = iframe.contentDocument ?? iframe.contentWindow?.document;
          if (doc && doc.body && doc.body.innerHTML.length > 300) {
            return doc.documentElement.outerHTML;
          }
        } catch {}
      }
      // Email body containers
      for (const sel of [".email_body", ".email-body", ".message_body", "[class*='email']", ".main_content", "#email_body", ".body_wrapper"]) {
        const el = document.querySelector(sel);
        if (el && el.innerHTML.length > 300) return el.outerHTML;
      }
      // Full page as fallback
      return document.documentElement.outerHTML;
    });

    if (html && html.length > 200) {
      writeFileSync(join(CONTENT_DIR, `${item.id}.html`), html, "utf8");
      console.log("✓ saved");
    } else {
      console.log("⚠ could not extract body — skipping");
    }
  } catch (err) {
    console.log(`✗ error: ${err.message}`);
  }
}

await browser.close();

// Update index with hasHtml flags
const updated = index.map((m) => ({
  ...m,
  hasHtml: existsSync(join(CONTENT_DIR, `${m.id}.html`)),
}));
writeFileSync(INDEX_PATH, JSON.stringify(updated, null, 2));
console.log("\nDone. Run `npm run sync-newsletters` to refresh the index.\n");
