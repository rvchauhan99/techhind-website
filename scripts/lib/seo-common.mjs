/** Shared helpers for the SEO scripts. */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import matter from "gray-matter";

export const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");
export const BLOG_DIR = path.join(ROOT, "content", "blog");
export const LINKEDIN_DIR = path.join(ROOT, "content", "linkedin");
export const DATA_DIR = path.join(ROOT, "data");
export const HANDBOOK_DIR = path.join(ROOT, "platform-handbook");
export const PUBLIC_DIR = path.join(ROOT, "public");
/** Working files for one run. Ignored by git, because this repository can be public. */
export const WORK_DIR = path.join(ROOT, ".seo");

export const FEATURE_SLUGS = [
  "solar-lead-management",
  "solar-quotation-software",
  "solar-order-management",
  "solar-inventory-software",
  "solar-production-assembly",
  "b2b-solar-trading",
  "solar-payment-tracking",
  "solar-service-warranty",
  "solar-delivery-route-planning",
  "solar-field-team-app",
  "solar-hr-payroll",
];

export const SITE_PAGES = [
  "/",
  "/pricing",
  "/features",
  "/blog",
  "/solar-crm",
  "/solar-epc-software",
  "/solar-crm-vs-zoho",
  "/tools/solar-gst-calculator",
  "/privacy-policy",
  "/terms-conditions",
  "/data-deletion",
];

export function todayISO() {
  return new Date().toISOString().slice(0, 10);
}

export function readJson(file, fallback) {
  if (!fs.existsSync(file)) {
    if (fallback === undefined) throw new Error(`File not found: ${file}`);
    return fallback;
  }
  return JSON.parse(fs.readFileSync(file, "utf8"));
}

export function writeWorkFile(name, content) {
  fs.mkdirSync(WORK_DIR, { recursive: true });
  const file = path.join(WORK_DIR, name);
  fs.writeFileSync(file, typeof content === "string" ? content : `${JSON.stringify(content, null, 2)}\n`);
  return file;
}

const asDate = (value) =>
  value instanceof Date ? value.toISOString().slice(0, 10) : String(value ?? "");

/** Reads one Markdown file with front matter. */
export function parsePost(raw, file) {
  const { data, content } = matter(raw);
  return {
    file: path.basename(file),
    slug: String(data.slug ?? path.basename(file, ".md")),
    title: String(data.title ?? ""),
    metaTitle: String(data.metaTitle ?? data.title ?? ""),
    description: String(data.description ?? ""),
    status: String(data.status ?? "published"),
    date: asDate(data.date),
    updated: asDate(data.updated ?? data.date),
    keywords: Array.isArray(data.keywords) ? data.keywords.map(String) : [],
    relatedFeatures: Array.isArray(data.relatedFeatures) ? data.relatedFeatures.map(String) : [],
    linkedin: String(data.linkedin ?? "").trim(),
    body: content.trim(),
  };
}

export function loadPosts(dir = BLOG_DIR) {
  if (!fs.existsSync(dir)) return [];
  return fs
    .readdirSync(dir)
    .filter((name) => name.endsWith(".md") && name !== "README.md" && !/^[._]/.test(name))
    .sort()
    .map((name) => parsePost(fs.readFileSync(path.join(dir, name), "utf8"), name));
}

export function setGithubOutput(values) {
  if (!process.env.GITHUB_OUTPUT) return;
  const lines = Object.entries(values).map(([key, value]) => `${key}=${String(value ?? "")}\n`);
  fs.appendFileSync(process.env.GITHUB_OUTPUT, lines.join(""));
}

export function addGithubSummary(markdown) {
  if (process.env.GITHUB_STEP_SUMMARY) {
    fs.appendFileSync(process.env.GITHUB_STEP_SUMMARY, `${markdown}\n`);
  }
}
