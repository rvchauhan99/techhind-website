import assert from "node:assert/strict";
import { it } from "node:test";
import path from "node:path";
import { DATA_DIR, FEATURE_SLUGS, SITE_PAGES, loadPosts, readJson } from "./seo-common.mjs";

it("sends every removed guide straight to a live page", () => {
  const redirects = Object.entries(readJson(path.join(DATA_DIR, "blog-redirects.json")));
  const guides = loadPosts().map(({ slug }) => `/blog/${slug}`);
  const live = new Set([...SITE_PAGES, ...FEATURE_SLUGS.map((slug) => `/features/${slug}`), ...guides]);
  for (const [from, to] of redirects) {
    assert.ok(live.has(to), `${from} goes to ${to}, which does not exist`);
    assert.ok(!live.has(from), `${from} is a live page and also a redirect`);
  }
});
