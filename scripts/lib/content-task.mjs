/** Chooses the one content task of the week. No file or network access, so it is easy to test. */

const WEEKS_BETWEEN_CHANGES = 8;
const MIN_IMPRESSIONS = 20;

const daysBetween = (from, to) => (Date.parse(to) - Date.parse(from)) / 86_400_000;

/**
 * A page that already ranks near page 1 comes first, because that pays back fastest.
 * Otherwise the next topic from the queue becomes a new guide.
 *
 * @param {object} input
 * @param {{page: string, impressions: number, queries: object[]}[] | null} input.opportunities from Search Console, or null without access
 * @param {Record<string, string>} input.lastChanged page → date of its last real change
 * @param {{slug: string}[]} input.topics
 * @param {Set<string>} input.usedSlugs guides that exist, redirect, or were turned down before
 * @param {string} input.today
 */
export function pickTask({ opportunities, lastChanged, topics, usedSlugs, today }) {
  const page = (opportunities ?? []).find(
    (entry) =>
      entry.impressions >= MIN_IMPRESSIONS &&
      lastChanged[entry.page] &&
      daysBetween(lastChanged[entry.page], today) >= WEEKS_BETWEEN_CHANGES * 7,
  );
  if (page) {
    const slug = page.page.split("/").at(-1);
    // Names only: the task is public while the repository is public.
    const queries = page.queries.map(({ query }) => query);
    return { type: "improve", slug, page: page.page, queries, branch: `seo/improve-${slug}-${today}` };
  }

  const topic = topics.find(({ slug }) => !usedSlugs.has(slug));
  return topic ? { type: "new-guide", ...topic, branch: `seo/${topic.slug}` } : null;
}

/** Topics whose pull request was closed without merging. They are not proposed again. */
export function getRejectedSlugs(pullRequests) {
  return pullRequests
    .filter(({ headRefName, state }) => headRefName.startsWith("seo/") && state === "CLOSED")
    .map(({ headRefName }) => headRefName.slice(4));
}

const PILLARS = ["/solar-crm", "/solar-epc-software", "/solar-crm-vs-zoho"];

function getImproveFile(page) {
  if (page.startsWith("/blog/")) return `content/blog/${page.slice(6)}.md`;
  return PILLARS.includes(page) ? "app/data/pillarPages.ts" : "app/data/platformFeatures.ts";
}

/** The assignment that the writer reads. */
export function describeTask(task, { guides, screenshots, today }) {
  const context = [
    "## Guides that exist (do not repeat their topic or wording)",
    "",
    ...guides.map(({ slug, title }) => `- /blog/${slug}: ${title}`),
    "",
    "## Screenshots you can use",
    "",
    ...screenshots.map((name) => `- /platform/${name}`),
    "",
  ];

  if (task.type === "improve") {
    const file = getImproveFile(task.page);
    return [
      `# Task: improve ${task.page}`,
      "",
      `Edit \`${file}\`. Change only the entry for this page.`,
      "",
      "People see this page in Google for these searches, the most frequent first, but it is not on page 1:",
      "",
      ...task.queries.map((query) => `- "${query}"`),
      "",
      "Find the questions behind these searches that the page answers badly or not at all, and answer them.",
      "",
      file.startsWith("content/")
        ? `Set \`updated: ${today}\` and keep \`slug\`, \`date\` and \`linkedin\` as they are.`
        : `Set the date of "${task.page}" in \`app/config/sitemapDates.ts\` to ${today}.`,
      "",
      `Write a new LinkedIn text in \`content/linkedin/${today}-${task.slug}.md\`. It links to https://techhind.in${task.page}.`,
      "",
      ...context,
    ].join("\n");
  }

  return [
    `# Task: write a new guide`,
    "",
    `- File: \`content/blog/${task.slug}.md\``,
    `- Date: ${today}`,
    `- Working title: ${task.title}`,
    `- Main search: ${task.query}`,
    `- Angle: ${task.angle}`,
    `- Product facts: ${task.handbook.map((file) => `\`platform-handbook/${file}\``).join(", ")}`,
    "",
    ...context,
  ].join("\n");
}
