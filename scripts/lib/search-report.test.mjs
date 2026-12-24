import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { buildReport, findOpportunities, getPeriods } from "./search-report.mjs";

const row = (query, page, impressions, position, clicks = 0) => ({
  keys: [query, `https://techhind.in${page}`],
  clicks,
  impressions,
  position,
});

describe("getPeriods", () => {
  it("returns two periods of 28 days without a gap", () => {
    assert.deepEqual(getPeriods("2026-12-24"), {
      current: { startDate: "2026-11-24", endDate: "2026-12-21" },
      previous: { startDate: "2026-10-27", endDate: "2026-11-23" },
    });
  });
});

describe("findOpportunities", () => {
  it("groups real searches at position 8 to 30 by page", () => {
    const result = findOpportunities([
      row("solar crm", "/solar-crm", 165, 13.3),
      row("solar crm software", "/solar-crm/", 124, 13.5),
      row("techhind", "/", 90, 9),
      row("solar amc", "/features/solar-service-warranty", 40, 44),
      row("/home/x/w.gameswow.info/tmp", "/", 30, 10),
      row("solar epc software", "/solar-epc-software", 47, 16.8),
    ]);
    assert.deepEqual(
      result.map(({ page, impressions }) => [page, impressions]),
      [["/solar-crm", 289], ["/solar-epc-software", 47]],
    );
  });
});

describe("buildReport", () => {
  it("shows the change and keeps brand searches apart", () => {
    const query = (name, clicks) => ({ keys: [name], clicks, impressions: 10, position: 5 });
    const report = buildReport({
      periods: getPeriods("2026-12-24"),
      current: {
        totals: { clicks: 40, impressions: 700, position: 14 },
        queries: [query("techhind", 9), query("solar crm", 4)],
        pages: [],
        queryPages: [],
      },
      previous: { totals: undefined, queries: [query("solar crm", 1)], pages: [], queryPages: [] },
      aiSearch: null,
    });
    assert.match(report, /Clicks: \*\*40\*\* \(\+40\)/);
    assert.match(report, /without "techhind": \*\*4\*\* \(\+3\)/);
    assert.match(report, /AI answers: Search Console gave no data/);
  });
});
