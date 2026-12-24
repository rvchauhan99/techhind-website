/** Turns Search Console rows into a weekly report. No network access, so it is easy to test. */

const BRAND = /tech\s?hind/i;
/** Queries that no person would type, such as file paths from spam. */
const JUNK = /[/\\]|\.(com|info|net|org)\b|^site:/i;

const OPPORTUNITY = { minPosition: 8, maxPosition: 30, minImpressions: 5 };

export const isBrand = (query) => BRAND.test(query);

/** Two equal periods. Search Console needs about 3 days to finish its numbers. */
export function getPeriods(today, days = 28) {
  const shift = (date, by) => {
    const next = new Date(`${date}T00:00:00Z`);
    next.setUTCDate(next.getUTCDate() + by);
    return next.toISOString().slice(0, 10);
  };
  const end = shift(today, -3);
  const start = shift(end, -(days - 1));
  return {
    current: { startDate: start, endDate: end },
    previous: { startDate: shift(start, -days), endDate: shift(start, -1) },
  };
}

/** Pages that already rank on page 1 to 3 for a real search, with the biggest chance first. */
export function findOpportunities(queryPageRows) {
  const pages = new Map();
  for (const { keys, clicks, impressions, position } of queryPageRows) {
    const [query, url] = keys;
    if (isBrand(query) || JUNK.test(query)) continue;
    if (position < OPPORTUNITY.minPosition || position > OPPORTUNITY.maxPosition) continue;
    if (impressions < OPPORTUNITY.minImpressions) continue;
    const page = new URL(url).pathname.replace(/(.)\/$/, "$1");
    const entry = pages.get(page) ?? { page, impressions: 0, queries: [] };
    entry.impressions += impressions;
    entry.queries.push({ query, clicks, impressions, position: Number(position.toFixed(1)) });
    pages.set(page, entry);
  }
  return [...pages.values()]
    .map((entry) => ({
      ...entry,
      queries: entry.queries.sort((a, b) => b.impressions - a.impressions).slice(0, 15),
    }))
    .sort((a, b) => b.impressions - a.impressions);
}

const EMPTY = { clicks: 0, impressions: 0, position: 0 };

function change(now, before) {
  const difference = now - before;
  return difference === 0 ? "no change" : `${difference > 0 ? "+" : "−"}${Math.abs(difference)}`;
}

function compareRows(rows, previousRows, limit = 15) {
  const before = new Map(previousRows.map((row) => [row.keys[0], row]));
  return [...rows]
    .sort((a, b) => b.impressions - a.impressions)
    .slice(0, limit)
    .map((row) => {
      const old = before.get(row.keys[0]);
      const position = old
        ? `${row.position.toFixed(1)} (was ${old.position.toFixed(1)})`
        : `${row.position.toFixed(1)} (new)`;
      const name = row.keys[0].replace(/\|/g, "\\|").replace("https://techhind.in", "") || "/";
      return `| ${name} | ${row.clicks} | ${row.impressions} | ${position} |`;
    });
}

export function buildReport({ periods, current, previous, aiSearch }) {
  const now = current.totals ?? EMPTY;
  const before = previous.totals ?? EMPTY;
  const nonBrand = (rows) => rows.filter((row) => !isBrand(row.keys[0])).reduce((sum, row) => sum + row.clicks, 0);
  const table = (title, first, rows) => [
    `### ${title}`,
    "",
    ...(rows.length
      ? [`| ${first} | Clicks | Views | Position |`, "| --- | ---: | ---: | --- |", ...rows]
      : ["No data in this period."]),
    "",
  ];
  const opportunities = findOpportunities(current.queryPages);

  return [
    "## Google Search in India: last 28 days",
    "",
    `${periods.current.startDate} to ${periods.current.endDate}, compared with the 28 days before.`,
    "",
    `- Clicks: **${now.clicks}** (${change(now.clicks, before.clicks)})`,
    `- Views: **${now.impressions}** (${change(now.impressions, before.impressions)})`,
    `- Average position: **${now.position.toFixed(1)}** (was ${before.position.toFixed(1)})`,
    `- Clicks from named searches without "techhind": **${nonBrand(current.queries)}** (${change(nonBrand(current.queries), nonBrand(previous.queries))})`,
    aiSearch
      ? `- Google AI answers: **${aiSearch.clicks}** clicks, ${aiSearch.impressions} views`
      : "- Google AI answers: Search Console gave no data",
    "",
    ...table("Searches", "Search", compareRows(current.queries, previous.queries)),
    ...table("Pages", "Page", compareRows(current.pages, previous.pages)),
    "### Best chances to improve",
    "",
    ...(opportunities.length
      ? opportunities
          .slice(0, 8)
          .map(
            ({ page, impressions, queries }) =>
              `- **${page}**: ${impressions} views at position 8 to 30 for ${queries
                .slice(0, 5)
                .map(({ query, position }) => `"${query}" (${position})`)
                .join(", ")}`,
          )
      : ["No page ranks between position 8 and 30 with enough views."]),
    "",
  ].join("\n");
}
