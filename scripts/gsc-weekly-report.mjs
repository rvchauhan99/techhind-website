#!/usr/bin/env node
/**
 * Weekly Google Search Console report. Stops with an error when access is missing or broken.
 *
 *   GSC_ACCESS_TOKEN  short-lived Google token with the scope webmasters.readonly.
 *                     In GitHub Actions the step before this one creates it, so no key is stored.
 *   GSC_SITE_URL      optional, default sc-domain:techhind.in
 *
 * Writes .seo/gsc-report.md and .seo/opportunities.json. Both are ignored by git.
 */
import { addGithubSummary, todayISO, writeWorkFile } from "./lib/seo-common.mjs";
import { buildReport, findOpportunities, getPeriods } from "./lib/search-report.mjs";

const SITE = process.env.GSC_SITE_URL || "sc-domain:techhind.in";

/** The customers are in India, so other countries must not change the topics or the numbers. */
const INDIA_ONLY = [{ filters: [{ dimension: "country", operator: "equals", expression: "ind" }] }];

async function query(token, body) {
  const response = await fetch(
    `https://www.googleapis.com/webmasters/v3/sites/${encodeURIComponent(SITE)}/searchAnalytics/query`,
    {
      method: "POST",
      headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
      body: JSON.stringify({ ...body, dimensionFilterGroups: INDIA_ONLY }),
    },
  );
  if (response.status === 401) throw new Error("Google did not accept the token. It is valid for one hour.");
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
  const token = process.env.GSC_ACCESS_TOKEN;
  if (!token) throw new Error("GSC_ACCESS_TOKEN is missing. See docs/RANK-LOOP.md, step 1.");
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
      "Search Console access works. The numbers are not shown here because this repository is public. See them in Search Console: " +
      "https://search.google.com/search-console/performance/search-analytics?resource_id=sc-domain%3Atechhind.in&num_of_days=28&compare_date=PREV&country=ind";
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
