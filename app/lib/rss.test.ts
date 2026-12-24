import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { buildRssXml } from "./rss.ts";

const options = { siteUrl: "https://techhind.in", title: "Blog", description: "Guides" };
const post = { title: "AMC & service", slug: "amc", date: "2026-08-05", keywords: [], linkedin: "Line 1\nLine 2 <b>" };

describe("buildRssXml", () => {
  it("sends the approved LinkedIn text and leaves out guides without one", () => {
    const xml = buildRssXml([post, { ...post, slug: "no-text", linkedin: undefined }], options);
    assert.match(xml, /<description>Line 1\nLine 2 &lt;b&gt;<\/description>/);
    assert.equal(xml.match(/<item>/g)?.length, 1);
    assert.doesNotMatch(xml, /no-text/);
  });

  it("keeps the date and id when a guide is updated, so it is not posted again", () => {
    const xml = buildRssXml([{ ...post, updated: "2026-12-24" }], options);
    assert.match(xml, /<guid isPermaLink="true">https:\/\/techhind\.in\/blog\/amc<\/guid>/);
    assert.match(xml, /<pubDate>Wed, 05 Aug 2026/);
  });
});
