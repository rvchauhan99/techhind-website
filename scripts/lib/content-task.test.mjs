import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { describeTask, getRejectedSlugs, pickTask } from "./content-task.mjs";

const topics = [
  { slug: "solar-amc-checklist", title: "Solar AMC checklist", query: "solar amc checklist", angle: "…", handbook: ["a.md"] },
  { slug: "delivery-challan", title: "Delivery challan", query: "delivery challan", angle: "…", handbook: ["b.md"] },
];
const opportunity = { page: "/solar-crm", impressions: 165, queries: [{ query: "solar crm", position: 13.3 }] };
const input = {
  opportunities: [opportunity],
  lastChanged: { "/solar-crm": "2026-10-01" },
  topics,
  usedSlugs: new Set(),
  today: "2026-12-29",
};

describe("pickTask", () => {
  it("improves a page near page 1 first", () => {
    const task = pickTask(input);
    assert.equal(task.type, "improve");
    assert.equal(task.branch, "seo/improve-solar-crm-2026-12-29");
  });

  it("leaves a page alone for 8 weeks after a change", () => {
    const task = pickTask({ ...input, lastChanged: { "/solar-crm": "2026-12-24" } });
    assert.equal(task.slug, "solar-amc-checklist");
  });

  it("uses the topic queue without Search Console access and skips used topics", () => {
    const task = pickTask({ ...input, opportunities: null, usedSlugs: new Set(["solar-amc-checklist"]) });
    assert.equal(task.slug, "delivery-challan");
  });

  it("returns nothing when there is no work", () => {
    assert.equal(pickTask({ ...input, opportunities: [], topics: [] }), null);
  });
});

describe("getRejectedSlugs", () => {
  it("returns closed content branches only", () => {
    const slugs = getRejectedSlugs([
      { headRefName: "seo/solar-amc-checklist", state: "CLOSED" },
      { headRefName: "seo/delivery-challan", state: "MERGED" },
      { headRefName: "fix-menu", state: "CLOSED" },
    ]);
    assert.deepEqual(slugs, ["solar-amc-checklist"]);
  });
});

describe("describeTask", () => {
  const context = { guides: [], screenshots: ["a.png"], today: "2026-12-29" };

  it("names the searches without their numbers, because the task can be public", () => {
    const task = pickTask(input);
    assert.deepEqual(task.queries, ["solar crm"]);
    assert.match(describeTask(task, context), /- "solar crm"\n/);
    assert.doesNotMatch(JSON.stringify(task) + describeTask(task, context), /13\.3|165/);
  });

  it("names the right file for each kind of page", () => {
    const describe = (page) => describeTask({ ...pickTask(input), page }, context);
    assert.match(describe("/solar-crm"), /Edit `app\/data\/pillarPages\.ts`/);
    assert.match(describe("/features/solar-inventory-software"), /Edit `app\/data\/platformFeatures\.ts`/);
    assert.match(describe("/blog/solar-inventory-software-epc"), /Edit `content\/blog\/solar-inventory-software-epc\.md`/);
  });
});
