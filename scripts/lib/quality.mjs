/** Quality rules for guides, page copy and LinkedIn text. No file access, so they are easy to test. */

export const LIMITS = {
  similarity: 0.3,
  minWords: 700,
  metaTitle: 60,
  description: [110, 160],
  linkedin: [300, 1300],
  linkedinHook: 140,
  hashtags: 5,
};

const BANNED_CLAIMS = [
  [/#\s?1\b|\bno\.?\s?1\b|\bnumber one\b/i, "a number one claim"],
  [/\bthe only (solar )?(crm|software|platform)\b|\bbuilt exclusively\b/i, "a claim to be the only one"],
  [/\b(india['’]s|the) (best|leading|top|largest|most trusted)\b[^.]{0,30}\b(crm|software|platform)\b/i, "a claim to be the best"],
  [/\b(trusted|used|loved) by (over |more than )?(\d|hundreds|thousands|leading|top)/i, "a customer count without proof"],
  [/\b\d+\s?(%|percent|per cent)\s+(more|faster|less|fewer|higher|lower|better)\b/i, "a results percentage without proof"],
  [/\b(up to|by) \d+\s?(%|percent|per cent)[^.]{0,40}\b(faster|time|work|deals|sales|conversion|cost)/i, "a results percentage without proof"],
  [/\bMNRE[- ](aligned|approved|certified|compliant)\b/i, "a government approval claim"],
  [/\b(works|working|access|available) offline\b/i, "an offline claim"],
  [/\bguaranteed?\b[^.]{0,30}\b(results|ranking|sales|leads|savings|uptime)/i, "a guarantee"],
  [/\bwe (could|can) ?not (open|access|confirm|verify|reach)\b/i, "a note from the writer that belongs in .seo/notes.md"],
  [/\b(world[- ]class|cutting[- ]edge|game[- ]chang\w+|revolutionary|seamless(ly)?)\b/i, "an empty marketing word"],
];

/** Lists the claims that the site must not make. */
export function findBannedClaims(text) {
  const found = [];
  for (const [pattern, reason] of BANNED_CLAIMS) {
    const match = text.match(pattern);
    if (match) found.push(`"${match[0]}" is ${reason}`);
  }
  return found;
}

const escapeRegExp = (value) => value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

const plainText = (markdown) =>
  markdown
    .replace(/!\[[^\]]*\]\([^)]*\)/g, " ")
    .replace(/\[([^\]]*)\]\([^)]*\)/g, "$1")
    .replace(/https?:\/\/\S+/g, " ")
    .replace(/[|*_#>`~]/g, " ")
    .replace(/\s+/g, " ")
    .trim();

const toWords = (text) => text.toLowerCase().match(/[\p{L}\p{N}]+/gu) ?? [];

export const countWords = (markdown) => toWords(plainText(markdown)).length;

/** Replaces the topic words, so that a template with a new keyword still counts as a copy. */
function maskTopic(text, topics) {
  return [...topics]
    .filter((topic) => topic.trim().length > 3)
    .sort((a, b) => b.length - a.length)
    .reduce(
      (result, topic) => result.replace(new RegExp(escapeRegExp(topic.trim().toLowerCase()), "g"), " topic "),
      text.toLowerCase(),
    );
}

function shingles(text, size) {
  const words = toWords(text);
  const result = new Set();
  for (let i = 0; i + size <= words.length; i += 1) result.add(words.slice(i, i + size).join(" "));
  return result;
}

function overlap(a, b) {
  const [small, large] = a.size <= b.size ? [a, b] : [b, a];
  if (!small.size) return 0;
  let shared = 0;
  for (const item of small) if (large.has(item)) shared += 1;
  return shared / small.size;
}

/** The share of the shorter text that also appears in the other one, from 0 to 1. */
export function similarity(textA, textB, { topicsA = [], topicsB = [], size = 5 } = {}) {
  return overlap(
    shingles(maskTopic(plainText(textA), topicsA), size),
    shingles(maskTopic(plainText(textB), topicsB), size),
  );
}

const topicsOf = (post) => [...post.keywords, post.title, post.slug.replace(/-/g, " ")];

const IGNORED_WORDS = new Set(
  "a an and by crm epc for from how in india indian of on or software solar step the to what with your companies company guide".split(" "),
);

function topicWords(post) {
  return new Set(
    toWords(`${post.title} ${post.keywords[0] ?? ""}`).filter((word) => !IGNORED_WORDS.has(word)),
  );
}

function sameTopic(a, b) {
  const [first, second] = [topicWords(a), topicWords(b)];
  const shared = [...first].filter((word) => second.has(word)).length;
  const total = new Set([...first, ...second]).size;
  return shared >= 2 && shared / total >= 0.6;
}

function findFrontMatterProblems(post) {
  const problems = [];
  const [minDescription, maxDescription] = LIMITS.description;
  if (!post.title) problems.push("title is missing");
  if (`${post.slug}.md` !== post.file) problems.push(`slug "${post.slug}" must match the file name`);
  if (!/^\d{4}-\d{2}-\d{2}$/.test(post.date)) problems.push("date must be written as YYYY-MM-DD");
  if (post.updated < post.date) problems.push("updated is earlier than date");
  if (post.metaTitle.length > LIMITS.metaTitle) {
    problems.push(`metaTitle has ${post.metaTitle.length} characters (limit ${LIMITS.metaTitle})`);
  }
  if (post.description.length < minDescription || post.description.length > maxDescription) {
    problems.push(
      `description has ${post.description.length} characters (needs ${minDescription} to ${maxDescription})`,
    );
  }
  if (post.keywords.length < 2) problems.push("at least 2 keywords are needed");
  if (!post.relatedFeatures.length) problems.push("at least 1 related feature is needed");
  return problems;
}

/** Government sites, the state DISCOMs we write about, and the government loan portal. */
const OFFICIAL_DOMAINS = [
  "gov.in",
  "nic.in",
  "rbi.org.in",
  "jansamarth.in",
  "guvnl.com",
  "dgvcl.com",
  "mgvcl.com",
  "pgvcl.com",
  "ugvcl.com",
  "mahadiscom.in",
  "jbvnl.co.in",
];
const OFFICIAL_SOURCE = new RegExp(
  `\\]\\(https:\\/\\/([a-z0-9-]+\\.)*(${OFFICIAL_DOMAINS.join("|").replaceAll(".", "\\.")})(\\/|\\))`,
  "i",
);
const FIGURE = /₹\s?\d|\bRs\.?\s?\d|\b\d+(\.\d+)?\s?(%|percent\b|per cent\b)/i;
const LABELLED_EXAMPLE = /\b(example|sample)\b/i;

/** Finds sections with money or percentages, but no official source and no "example" label. */
export function findUnsourcedFigures(body) {
  return body
    .split(/^(?=#{2,3} )/m)
    .filter(
      (part) =>
        FIGURE.test(part) &&
        !OFFICIAL_SOURCE.test(part) &&
        !part.includes("](/pricing") &&
        !LABELLED_EXAMPLE.test(part.replace(/\]\([^)]*\)/g, "]")),
    )
    .map((part) => {
      const heading = part.match(/^#{2,3} (.+)/)?.[1] ?? "Introduction";
      return `"${heading}" has the figure "${part.match(FIGURE)[0]}" without an official source link or an "example" label`;
    });
}

function findBodyProblems(post, { imageExists, isLivePage }) {
  const problems = [];
  const words = countWords(post.body);
  if (words < LIMITS.minWords) problems.push(`only ${words} words (needs ${LIMITS.minWords})`);
  if (/^# /m.test(post.body)) problems.push("the page adds the main heading, so start with ##");

  const images = [...post.body.matchAll(/!\[([^\]]*)\]\(([^)\s]+)/g)];
  if (!images.length) problems.push("no product screenshot");
  for (const [, alt, src] of images) {
    if (!imageExists(src)) problems.push(`image not found: ${src}`);
    if (alt.trim().length < 10) problems.push(`image needs a description: ${src}`);
  }

  const links = [...post.body.matchAll(/(?<!!)\[[^\]]+\]\((\/[^)\s]*)\)/g)].map((match) => match[1]);
  if (new Set(links).size < 2) problems.push("at least 2 links to other pages of the site are needed");
  for (const link of new Set(links)) {
    if (!isLivePage(link.replace(/[?#].*$/, "") || "/")) problems.push(`link to a page that does not exist: ${link}`);
  }
  return [...problems, ...findUnsourcedFigures(post.body)];
}

/** Checks one LinkedIn text: a short first line, 3 useful points and one link to our site. */
export function findLinkedInProblems(text) {
  const problems = [];
  const [min, max] = LIMITS.linkedin;
  if (!text) return ["LinkedIn text is missing"];
  if (text.length < min || text.length > max) {
    problems.push(`LinkedIn text has ${text.length} characters (needs ${min} to ${max})`);
  }
  const hook = text.split("\n")[0];
  if (hook.length > LIMITS.linkedinHook) {
    problems.push(`the first LinkedIn line has ${hook.length} characters (limit ${LIMITS.linkedinHook})`);
  }
  const points = text.split("\n").filter((line) => /^\s*([-•*→✓✔]|\d+[.)]|\p{Extended_Pictographic})/u.test(line));
  if (points.length < 3) problems.push("LinkedIn text needs 3 useful points, each on its own line");
  const links = text.match(/https?:\/\/\S+/g) ?? [];
  if (links.length !== 1 || !links[0].startsWith("https://techhind.in/")) {
    problems.push("LinkedIn text needs exactly one link, to a page on https://techhind.in/");
  }
  if ((text.match(/#\p{L}\w*/gu) ?? []).length > LIMITS.hashtags) problems.push("LinkedIn text has too many hashtags");
  return problems;
}

/**
 * Checks every post and returns [{ name, problems }].
 * `captions` are earlier LinkedIn texts that are not part of a guide: [{ name, text, keywords }].
 */
export function checkPosts(posts, { redirectedSlugs, featureSlugs, imageExists, isLivePage, captions = [] }) {
  const results = new Map(posts.map((post) => [post.file, []]));
  const report = (name, problem) => results.get(name)?.push(problem);

  for (const post of posts) {
    const add = (problems) => problems.forEach((problem) => report(post.file, problem));
    add(findFrontMatterProblems(post));
    add(findBodyProblems(post, { imageExists, isLivePage }));
    add(findBannedClaims([post.title, post.metaTitle, post.description, post.body, post.linkedin].join("\n")));
    add(findLinkedInProblems(post.linkedin));
    if (redirectedSlugs.has(post.slug)) report(post.file, "this address already redirects to another page");
    for (const slug of post.relatedFeatures) {
      if (!featureSlugs.has(slug)) report(post.file, `unknown related feature: ${slug}`);
    }
  }

  for (const [index, post] of posts.entries()) {
    for (const other of posts.slice(index + 1)) {
      const both = (problem) => {
        report(post.file, `${problem} ${other.file}`);
        report(other.file, `${problem} ${post.file}`);
      };
      const topics = { topicsA: topicsOf(post), topicsB: topicsOf(other) };
      const same = similarity(post.body, other.body, topics);
      if (same > LIMITS.similarity) both(`${Math.round(same * 100)}% the same text as`);
      if (post.title.toLowerCase() === other.title.toLowerCase()) both("same title as");
      else if (sameTopic(post, other)) both("same topic as");
      if (post.linkedin && other.linkedin) {
        const sameCaption = similarity(post.linkedin, other.linkedin, { ...topics, size: 4 });
        if (sameCaption > LIMITS.similarity) both(`LinkedIn text is ${Math.round(sameCaption * 100)}% the same as`);
      }
    }
  }

  const allCaptions = [
    ...posts.filter((post) => post.linkedin).map((post) => ({ name: post.file, text: post.linkedin, keywords: topicsOf(post) })),
    ...captions,
  ];
  for (const [index, caption] of captions.entries()) {
    const problems = [...findLinkedInProblems(caption.text), ...findBannedClaims(caption.text)];
    const earlier = allCaptions.slice(0, posts.filter((post) => post.linkedin).length + index);
    for (const other of earlier) {
      const same = similarity(caption.text, other.text, { topicsA: caption.keywords, topicsB: other.keywords, size: 4 });
      if (same > LIMITS.similarity) problems.push(`LinkedIn text is ${Math.round(same * 100)}% the same as ${other.name}`);
    }
    results.set(caption.name, problems);
  }

  return [...results].map(([name, problems]) => ({ name, problems }));
}
