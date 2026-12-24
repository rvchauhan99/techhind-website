import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";

export type BlogPost = {
  /** Shown as the page heading. */
  title: string;
  /** Shown in Google results and the browser tab. Falls back to `title`. */
  metaTitle: string;
  description: string;
  slug: string;
  date: string;
  updated?: string;
  keywords: string[];
  status: "draft" | "published";
  author: string;
  /** Feature page slugs linked at the end of the guide. */
  relatedFeatures: string[];
  /** Approved LinkedIn text. Posts without it are left out of the RSS feed. */
  linkedin?: string;
  body: string;
  readingMinutes: number;
};

const BLOG_DIR = path.join(process.cwd(), "content", "blog");

/** YAML turns 2026-08-05 into a Date object, so bring it back to plain text. */
function toDateString(value: unknown): string | undefined {
  if (value instanceof Date) return value.toISOString().slice(0, 10);
  return typeof value === "string" && value.trim() ? value.trim() : undefined;
}

function toList(value: unknown): string[] {
  if (Array.isArray(value)) return value.map(String).map((s) => s.trim()).filter(Boolean);
  if (typeof value === "string") return value.split(",").map((s) => s.trim()).filter(Boolean);
  return [];
}

function toText(value: unknown): string | undefined {
  return typeof value === "string" && value.trim() ? value.trim() : undefined;
}

export function parseBlogPost(raw: string, fallbackSlug: string): BlogPost | null {
  const { data, content } = matter(raw);
  const title = toText(data.title);
  const description = toText(data.description);
  if (!title || !description) return null;

  const body = content.trim();
  const words = body.split(/\s+/).filter(Boolean).length;

  return {
    title,
    metaTitle: toText(data.metaTitle) ?? title,
    description,
    slug: toText(data.slug) ?? fallbackSlug,
    date: toDateString(data.date) ?? "1970-01-01",
    updated: toDateString(data.updated),
    keywords: toList(data.keywords),
    status: data.status === "draft" ? "draft" : "published",
    author: toText(data.author) ?? "techHind",
    relatedFeatures: toList(data.relatedFeatures),
    linkedin: toText(data.linkedin),
    body,
    readingMinutes: Math.max(1, Math.round(words / 200)),
  };
}

export function getAllBlogPosts(options?: { includeDrafts?: boolean }): BlogPost[] {
  if (!fs.existsSync(BLOG_DIR)) return [];

  return fs
    .readdirSync(BLOG_DIR)
    .filter((file) => file.endsWith(".md") && !file.startsWith(".") && file !== "README.md")
    .map((file) =>
      parseBlogPost(fs.readFileSync(path.join(BLOG_DIR, file), "utf8"), path.basename(file, ".md"))
    )
    .filter((post): post is BlogPost => Boolean(post))
    .filter((post) => options?.includeDrafts || post.status === "published")
    .sort((a, b) => (b.updated ?? b.date).localeCompare(a.updated ?? a.date));
}

export function getBlogPostBySlug(
  slug: string,
  options?: { includeDrafts?: boolean }
): BlogPost | null {
  return getAllBlogPosts(options).find((post) => post.slug === slug) ?? null;
}

/** "2026-08-05" becomes "5 August 2026". */
export function formatBlogDate(date: string): string {
  return new Date(`${date}T00:00:00Z`).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
}
