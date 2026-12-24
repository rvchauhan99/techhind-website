#!/usr/bin/env node
/**
 * Weekly Google Search Console report. Stops with an error when access is missing or broken.
 *
 *   GSC_SERVICE_ACCOUNT_JSON  key of a Google service account that is a user of the property
 *   GSC_SITE_URL              optional, default sc-domain:techhind.in
 *
 * Writes .seo/gsc-report.md and .seo/opportunities.json. Both are ignored by git.
 */
import crypto from "node:crypto";
import { addGithubSummary, todayISO, writeWorkFile } from "./lib/seo-common.mjs";
import { buildReport, findOpportunities, getPeriods } from "./lib/search-report.mjs";

const SITE = process.env.GSC_SITE_URL || "sc-domain:techhind.in";

function readServiceAccount() {
  const raw = process.env.GSC_SERVICE_ACCOUNT_JSON;
  if (!raw) {
    throw new Error("The secret GSC_SERVICE_ACCOUNT_JSON is missing. See docs/RANK-LOOP.md, step 1.");
  }
  let account;
  try {
    account = JSON.parse(raw.trim().startsWith("{") ? raw : Buffer.from(raw, "base64").toString("utf8"));
  } catch {
    // The original error can show part of the key, so it is not passed on.
    throw new Error("GSC_SERVICE_ACCOUNT_JSON is not valid JSON. Paste the whole key file.");
  }
  if (!account.client_email || !account.private_key) {
    throw new Error("GSC_SERVICE_ACCOUNT_JSON has no client_email or private_key. Use a service account key.");
  }
  return account;
}

async function getAccessToken({ client_email, private_key }) {
  const now = Math.floor(Date.now() / 1000);
  const encode = (value) => Buffer.from(JSON.stringify(value)).toString("base64url");
  const unsigned = `${encode({ alg: "RS256", typ: "JWT" })}.${encode({
    iss: client_email,
    scope: "https://www.googleapis.com/auth/webmasters.readonly",
    aud: "https://oauth2.googleapis.com/token",
    iat: now,
    exp: now + 3600,
  })}`;
  const signature = crypto.sign("RSA-SHA256", Buffer.from(unsigned), private_key).toString("base64url");
  const response = await fetch("https://oauth2.googleapis.com/token", {
    method: "POST",
    body: new URLSearchParams({
      grant_type: "urn:ietf:params:oauth:grant-type:jwt-bearer",
      assertion: `${unsigned}.${signature}`,
    }),
  });
  if (!response.ok) throw new Error(`Google did not accept the service account key (HTTP ${response.status}).`);
  return (await response.json()).access_token;
}

async function query(token, body) {
  const response = await fetch(
    `https://www.googleapis.com/webmasters/v3/sites/${encodeURIComponent(SITE)}/searchAnalytics/query`,
    {
      method: "POST",
      headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
      body: JSON.stringify(body),
    },
  );
  if (response.status === 403) {
    throw new Error(
      `The service account cannot read ${SITE}. Add its email in Search Console → Settings → Users and permissions, and enable the Search Console API.`,
    );
  }
  if (!response.ok) throw new Error(`Search Console request failed (HTTP ${response.status}).`);
  return (await response.json()).rows ?? [];
}

async function readPeriod(token, period) {
  const [totals, queries, pages, queryPages] = await Promise.all([
    query(token, period),
    query(token, { ...period, dimensions: ["query"], rowLimit: 5000 }),
    query(token, { ...period, dimensions: ["page"], rowLimit: 1000 }),
    query(token, { ...period, dimensions: ["query", "page"], rowLimit: 5000 }),
  ]);
  return { totals: totals[0], queries, pages, queryPages };
}

async function main() {
  const token = await getAccessToken(readServiceAccount());
  const periods = getPeriods(todayISO());
  const [current, previous] = await Promise.all([
    readPeriod(token, periods.current),
    readPeriod(token, periods.previous),
  ]);
  if (!current.totals) throw new Error(`Search Console returned no data for ${SITE}.`);

  // AI answers are a newer report, so a problem here must not stop the main one.
  const aiSearch = await query(token, { ...periods.current, scope: "generativeAi" })
    .then((rows) => rows[0] ?? null)
    .catch(() => null);

  const report = buildReport({ periods, current, previous, aiSearch });
  writeWorkFile("gsc-report.md", report);
  writeWorkFile("opportunities.json", findOpportunities(current.queryPages));

  const isPublicRun = process.env.GITHUB_ACTIONS === "true" && process.env.REPO_PRIVATE !== "true";
  if (isPublicRun) {
    const notice =
      "Search Console access works. The numbers are hidden because this repository is public: " +
      "make it private to see them here, or run `npm run seo:gsc` on your computer.";
    console.log(notice);
    addGithubSummary(notice);
    return;
  }
  console.log(report);
  addGithubSummary(report);
}

main().catch((error) => {
  console.error(`Search report failed: ${error.message}`);
  addGithubSummary(`## Search report failed\n\n${error.message}`);
  process.exit(1);
});
