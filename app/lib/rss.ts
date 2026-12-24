export type RssPost = {
  title: string;
  slug: string;
  date: string;
  updated?: string;
  keywords: string[];
  linkedin?: string;
};

type RssOptions = { siteUrl: string; title: string; description: string };

function escapeXml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

function toRfc822(date: string): string {
  return new Date(`${date}T00:00:00.000Z`).toUTCString();
}

/**
 * Builds /rss.xml. The LinkedIn scheduler reads this feed and posts each
 * <description> word for word, so it holds the approved LinkedIn text and
 * leaves out any guide that has none.
 */
export function buildRssXml(posts: RssPost[], { siteUrl, title, description }: RssOptions): string {
  const approved = posts
    .filter((post) => post.linkedin)
    .sort((a, b) => b.date.localeCompare(a.date));

  const lastChange = approved
    .map((post) => post.updated ?? post.date)
    .sort()
    .at(-1);

  const items = approved.map((post) => {
    const link = escapeXml(`${siteUrl}/blog/${post.slug}`);
    return [
      "    <item>",
      `      <title>${escapeXml(post.title)}</title>`,
      `      <link>${link}</link>`,
      `      <guid isPermaLink="true">${link}</guid>`,
      `      <description>${escapeXml(post.linkedin ?? "")}</description>`,
      `      <pubDate>${toRfc822(post.date)}</pubDate>`,
      ...post.keywords.map((keyword) => `      <category>${escapeXml(keyword)}</category>`),
      "    </item>",
    ].join("\n");
  });

  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">',
    "  <channel>",
    `    <title>${escapeXml(title)}</title>`,
    `    <link>${escapeXml(`${siteUrl}/blog`)}</link>`,
    `    <description>${escapeXml(description)}</description>`,
    "    <language>en-IN</language>",
    ...(lastChange ? [`    <lastBuildDate>${toRfc822(lastChange)}</lastBuildDate>`] : []),
    `    <atom:link href="${escapeXml(`${siteUrl}/rss.xml`)}" rel="self" type="application/rss+xml"/>`,
    ...items,
    "  </channel>",
    "</rss>",
    "",
  ].join("\n");
}
