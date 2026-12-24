#!/usr/bin/env node
/**
 * Blocks weak, copied or unproven content. Runs on every content pull request.
 *
 *   npm run seo:gate
 *   npm run seo:gate -- --dir=/path/to/other/posts   (checks those posts only)
 */
import fs from "node:fs";
import path from "node:path";
import {
  DATA_DIR,
  FEATURE_SLUGS,
  LINKEDIN_DIR,
  PUBLIC_DIR,
  ROOT,
  SITE_PAGES,
  addGithubSummary,
  loadPosts,
  readJson,
} from "./lib/seo-common.mjs";
import { checkPosts, findBannedClaims } from "./lib/quality.mjs";

const customDir = process.argv.find((arg) => arg.startsWith("--dir="))?.slice(6);
const posts = loadPosts(customDir);
if (!posts.length) throw new Error("No guides found to check");

const redirects = readJson(path.join(DATA_DIR, "blog-redirects.json"));
const customerStories = loadPosts(path.join(ROOT, "content", "customers"));
const livePages = new Set([
  ...SITE_PAGES,
  ...FEATURE_SLUGS.map((slug) => `/features/${slug}`),
  ...posts.filter((post) => post.status === "published").map((post) => `/blog/${post.slug}`),
  ...customerStories.map((story) => `/customers/${story.slug}`),
]);

const captions = customDir
  ? []
  : loadPosts(LINKEDIN_DIR).map((caption) => ({
      name: `linkedin/${caption.file}`,
      text: caption.body,
      keywords: caption.keywords,
    }));

const results = checkPosts(posts, {
  redirectedSlugs: customDir
    ? new Set()
    : new Set(Object.keys(redirects).map((from) => from.replace("/blog/", ""))),
  featureSlugs: new Set(FEATURE_SLUGS),
  imageExists: (src) => src.startsWith("/") && fs.existsSync(path.join(PUBLIC_DIR, src)),
  isLivePage: (link) => livePages.has(link.replace(/(.)\/$/, "$1")),
  captions,
});

/** Page copy lives in these files, so the same claims are blocked there. */
function listCopyFiles(dir) {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) return listCopyFiles(full);
    return /\.(tsx?|json)$/.test(entry.name) && !/\.test\./.test(entry.name) ? [full] : [];
  });
}

if (!customDir) {
  const files = [
    ...listCopyFiles(path.join(ROOT, "app")),
    ...["llms.txt", "llms-full.txt", "ai.txt"].map((name) => path.join(PUBLIC_DIR, name)),
  ];
  for (const file of files) {
    const problems = findBannedClaims(fs.readFileSync(file, "utf8").replace(/#[0-9a-f]{3,8}\b/gi, ""));
    if (problems.length) results.push({ name: path.relative(ROOT, file), problems });
  }
}

const failed = results.filter((result) => result.problems.length);
const report = [
  `## Content quality: ${failed.length ? "blocked" : "passed"}`,
  "",
  ...results.map(({ name, problems }) =>
    problems.length ? [`- ❌ **${name}**`, ...problems.map((problem) => `  - ${problem}`)].join("\n") : `- ✅ ${name}`,
  ),
].join("\n");

console.log(report);
addGithubSummary(report);
process.exit(failed.length ? 1 : 0);
