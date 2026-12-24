#!/usr/bin/env node
/** Writes the title and text of the content pull request: .seo/pr-title.txt and .seo/pr-body.md. */
import fs from "node:fs";
import path from "node:path";
import { LINKEDIN_DIR, WORK_DIR, loadPosts, readJson, writeWorkFile } from "./lib/seo-common.mjs";

const task = readJson(path.join(WORK_DIR, "task.json"));
const guide = loadPosts().find(({ slug }) => slug === task.slug);
const caption =
  task.type === "new-guide"
    ? guide?.linkedin
    : loadPosts(LINKEDIN_DIR).find(({ file }) => file === `${task.today}-${task.slug}.md`)?.body;
if (!caption) throw new Error("The writer did not save a LinkedIn text");

const notesFile = path.join(WORK_DIR, "notes.md");
const notes = fs.existsSync(notesFile) ? fs.readFileSync(notesFile, "utf8").trim() : "";
const page = task.type === "improve" ? task.page : `/blog/${task.slug}`;
const sources = guide
  ? [...new Set([...guide.body.matchAll(/\]\((https:\/\/[^)\s]+)\)/g)].map((match) => match[1]))]
  : [];

const isNew = task.type === "new-guide";
writeWorkFile("pr-title.txt", isNew ? `New guide: ${guide.title}` : `Improve ${page}`);
writeWorkFile(
  "pr-body.md",
  [
    isNew
      ? `A new guide for **${page}**. It goes live, and to LinkedIn, only when you merge this.`
      : `Better answers on **${page}**. The change goes live only when you merge this.`,
    "",
    "## Before you merge",
    "",
    "1. Open the Vercel preview link below and read the page once.",
    "2. Check that everything it says about techHind is true today.",
    "3. Read the LinkedIn text.",
    "4. **Merge** to publish, or **close** to turn it down. A closed topic is not proposed again.",
    "",
    "## LinkedIn text",
    "",
    isNew ? "Sent by the RSS feed after you merge:" : "Not sent automatically. Copy it if you want to post it:",
    "",
    "```text",
    caption,
    "```",
    "",
    ...(sources.length ? ["## Sources to check", "", ...sources.map((url) => `- ${url}`), ""] : []),
    ...(notes ? ["## Notes from the writer", "", notes, ""] : []),
    ...(task.usedSearchData ? [] : ["_Search Console is not connected yet, so this topic comes from `data/seo-topics.json`._", ""]),
    "🤖 Generated with [Claude Code](https://claude.com/claude-code)",
    "",
  ].join("\n"),
);
