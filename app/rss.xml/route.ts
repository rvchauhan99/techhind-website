import { SITE_URL } from "../config/siteUrl";
import { getAllBlogPosts } from "../lib/blog";
import { buildRssXml } from "../lib/rss";

export const dynamic = "force-static";

export function GET() {
  const xml = buildRssXml(getAllBlogPosts(), {
    siteUrl: SITE_URL,
    title: "techHind Solar Blog",
    description: "Practical guides for Indian solar EPC companies.",
  });

  return new Response(xml, {
    headers: { "Content-Type": "application/rss+xml; charset=utf-8" },
  });
}
