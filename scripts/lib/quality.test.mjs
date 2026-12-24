import assert from "node:assert/strict";
import { describe, it } from "node:test";
import {
  checkPosts,
  findBannedClaims,
  findLinkedInProblems,
  findUnsourcedFigures,
  similarity,
} from "./quality.mjs";

const caption = [
  "The net meter file has not moved for three weeks.",
  "",
  "→ Give each stage one owner",
  "→ Decide what proves that it is finished",
  "→ Read the list of late files every Monday",
  "",
  "The guide has all 11 stages, the usual reason each one stops, and a table that you can copy for your own team and use this week.",
  "",
  "https://techhind.in/blog/net-meter-files",
].join("\n");

/** Different words for each seed, so that two posts never match by accident. */
const paragraph = (seed, words = 760) =>
  Array.from({ length: words }, (_, index) => `${seed}${index}`).join(" ");

const makePost = (overrides = {}) => ({
  file: "net-meter-files.md",
  slug: "net-meter-files",
  title: "Net meter files: how to keep them moving",
  metaTitle: "Net Meter Files: How to Keep Them Moving",
  description: "d".repeat(130),
  status: "published",
  date: "2026-12-01",
  updated: "2026-12-24",
  keywords: ["net meter file", "net meter status"],
  relatedFeatures: ["solar-order-management"],
  linkedin: caption,
  body: `${paragraph("a")}\n\n![Order stages with one late file](/platform/a.png)\n\n[CRM](/solar-crm) and [prices](/pricing)`,
  ...overrides,
});

const rules = {
  redirectedSlugs: new Set(["old-post"]),
  featureSlugs: new Set(["solar-order-management"]),
  imageExists: (src) => src === "/platform/a.png",
  isLivePage: (link) => ["/solar-crm", "/pricing"].includes(link),
};
const problemsOf = (...posts) => checkPosts(posts, rules).flatMap((result) => result.problems);

describe("checkPosts", () => {
  it("accepts a complete guide", () => {
    assert.deepEqual(problemsOf(makePost()), []);
  });

  it("blocks a template with a new keyword", () => {
    const template = (topic) => `${paragraph("w", 40)} ${topic} ${paragraph("z", 700)} ${topic}`;
    const first = makePost({ body: template("solar BOM software"), keywords: ["solar BOM software", "x"] });
    const second = makePost({
      file: "kits.md",
      slug: "kits",
      title: "Kits in the warehouse",
      body: template("inverter kit software"),
      keywords: ["inverter kit software", "y"],
    });
    assert.ok(problemsOf(first, second).some((problem) => /100% the same text as kits\.md/.test(problem)));
  });

  it("blocks the same topic and a repeated LinkedIn text", () => {
    const copy = makePost({ file: "b.md", slug: "b", title: "Keep net meter files moving", body: paragraph("b") });
    const problems = problemsOf(makePost(), copy);
    assert.ok(problems.includes("same topic as b.md"));
    assert.ok(problems.some((problem) => /LinkedIn text is \d+% the same as b\.md/.test(problem)));
  });

  it("blocks missing images, dead links, redirected addresses and thin text", () => {
    const problems = problemsOf(
      makePost({
        file: "old-post.md",
        slug: "old-post",
        body: "Short. ![Order stages screen](/platform/missing.png) [gone](/blog/gone) [CRM](/solar-crm)",
      }),
    );
    assert.ok(problems.includes("image not found: /platform/missing.png"));
    assert.ok(problems.includes("link to a page that does not exist: /blog/gone"));
    assert.ok(problems.includes("this address already redirects to another page"));
    assert.ok(problems.some((problem) => problem.startsWith("only ")));
  });

  it("compares a page improvement text with the guides", () => {
    const results = checkPosts([makePost()], {
      ...rules,
      captions: [{ name: "linkedin/x.md", text: caption, keywords: [] }],
    });
    assert.match(results.at(-1).problems.join(), /9\d% the same as net-meter-files\.md/);
  });
});

describe("findBannedClaims", () => {
  it("finds the claims that were on the old site", () => {
    for (const text of [
      "We could not open that portal while writing.",
      "India's #1 Solar CRM",
      "The only CRM made for solar",
      "Close 30% more deals",
      "Cut follow-up time by 40% with faster work",
      "MNRE aligned workflows",
      "The app works offline",
      "Trusted by 500 companies",
    ]) {
      assert.ok(findBannedClaims(text).length, text);
    }
  });

  it("accepts normal sentences", () => {
    const text = "The only document you need is the bill. Keep 10% of the payment for the last stage. Stage 1 is the site visit.";
    assert.deepEqual(findBannedClaims(text), []);
  });
});

describe("findUnsourcedFigures", () => {
  it("needs an official source or an example label in the same section", () => {
    assert.equal(findUnsourcedFigures("## GST\n\nThe rate is 5%.").length, 1);
    assert.equal(findUnsourcedFigures("## GST\n\nThe rate is 5% ([PIB](https://www.pib.gov.in/x)).").length, 0);
    assert.equal(findUnsourcedFigures("## Cost\n\nIn this example the kit costs ₹12,000.").length, 0);
    assert.equal(findUnsourcedFigures("## GST\n\n5% ([source](https://gov.in.example.com/x)).").length, 1);
    assert.equal(findUnsourcedFigures("## GST\n\n5% ([MSEDCL](https://www.mahadiscom.in/x)).").length, 0);
    assert.equal(findUnsourcedFigures("## GST\n\n5% ([blog](https://notmahadiscom.in/x)).").length, 1);
  });
});

describe("findLinkedInProblems", () => {
  it("accepts a short first line, 3 points and one link", () => {
    assert.deepEqual(findLinkedInProblems(caption), []);
  });

  it("blocks the old automatic text", () => {
    const old = "Learn how Indian Solar EPC companies use solar BOM software India as part of a complete Solar CRM.";
    assert.equal(findLinkedInProblems(old).length, 3);
  });
});

describe("similarity", () => {
  it("is 0 for different texts and 1 for equal texts", () => {
    assert.equal(similarity(paragraph("a", 50), paragraph("b", 50)), 0);
    assert.equal(similarity(paragraph("a", 50), paragraph("a", 50)), 1);
  });
});
