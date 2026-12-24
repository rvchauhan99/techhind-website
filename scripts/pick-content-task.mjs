#!/usr/bin/env node
/**
 * Chooses this week's content task and writes .seo/task.json and .seo/task.md.
 *
 *   npm run seo:task
 *   node scripts/pick-content-task.mjs --pull-requests=.seo/pull-requests.json
 *
 * Run `npm run seo:gsc` first to use real search data. Without it, the next topic of the queue is used.
 */
import fs from "node:fs";
import path from "node:path";
import {
  DATA_DIR,
  PUBLIC_DIR,
  ROOT,
  WORK_DIR,
  addGithubSummary,
  loadPosts,
  readJson,
  setGithubOutput,
  todayISO,
  writeWorkFile,
} from "./lib/seo-common.mjs";
import { describeTask, getRejectedSlugs, pickTask } from "./lib/content-task.mjs";

const pullRequestFile = process.argv.find((arg) => arg.startsWith("--pull-requests="))?.slice(16);
const pullRequests = pullRequestFile ? readJson(path.resolve(pullRequestFile)) : [];

const open = pullRequests.find(({ headRefName, state }) => headRefName.startsWith("seo/") && state === "OPEN");
if (open) {
  const message = `The content pull request ${open.url} is still open. Merge or close it, then the next one is written.`;
  console.log(message);
  addGithubSummary(message);
  setGithubOutput({ has_task: "false" });
  process.exit(0);
}

const today = todayISO();
const guides = loadPosts();
const redirects = readJson(path.join(DATA_DIR, "blog-redirects.json"));
const opportunities = readJson(path.join(WORK_DIR, "opportunities.json"), null);

const sitemapDates = fs.readFileSync(path.join(ROOT, "app/config/sitemapDates.ts"), "utf8");
const lastChanged = Object.fromEntries([
  ...[...sitemapDates.matchAll(/"(\/(?:features\/|solar-)[^"]+)": "(\d{4}-\d{2}-\d{2})"/g)].map((match) => [match[1], match[2]]),
  ...guides.map(({ slug, updated }) => [`/blog/${slug}`, updated]),
]);

const task = pickTask({
  opportunities,
  lastChanged,
  topics: readJson(path.join(DATA_DIR, "seo-topics.json")),
  usedSlugs: new Set([
    ...guides.map(({ slug }) => slug),
    ...Object.keys(redirects).map((from) => from.replace("/blog/", "")),
    ...getRejectedSlugs(pullRequests),
  ]),
  today,
});

if (!task) {
  const message = "No task this week: the topic queue in data/seo-topics.json is empty and no page is due for a change.";
  console.log(message);
  addGithubSummary(message);
  setGithubOutput({ has_task: "false" });
  process.exit(0);
}
if (!/^[a-z0-9-]+$/.test(task.slug)) throw new Error(`Invalid slug: ${task.slug}`);

writeWorkFile("task.json", { ...task, today, usedSearchData: opportunities !== null });
writeWorkFile(
  "task.md",
  describeTask(task, {
    guides,
    screenshots: fs.readdirSync(path.join(PUBLIC_DIR, "platform")).filter((name) => name.endsWith(".png")),
    today,
  }),
);
const summary = task.type === "improve" ? `Task: improve ${task.page}` : `Task: new guide "${task.title}"`;
console.log(summary);
addGithubSummary(summary);
setGithubOutput({ has_task: "true", branch: task.branch });
