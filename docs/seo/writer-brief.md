# Writer brief

You write for the owner or manager of an Indian solar EPC company with 5 to 50 people. They are busy, they read on a phone, and English may be their second language. Do the one task in `.seo/task.md`.

## Write something worth reading

- Answer the main question in the first two or three sentences.
- Give what the reader can use the same day: a checklist, a table, a sample form, a message to copy, a calculation.
- Say who does the step, what proves that it is finished, and where it usually goes wrong.
- Use short sentences and common words. Write "customer", not "end user".
- Be honest about limits. Say when a small company does not need software for this.
- Mention techHind only where it helps with the step, in at most three places. The guide must be useful to someone who never buys it.
- Do not write an introduction about how fast solar is growing, and do not close with a summary of what you just said.

## Facts

- Product facts come only from `platform-handbook/` and from the pages in `app/data/`. If you cannot find a feature there, do not claim it.
- Every rule, tax rate, subsidy or date needs a link to an official page in the same section: `gov.in`, `nic.in`, or a DISCOM site listed under `OFFICIAL_DOMAINS` in `scripts/lib/quality.mjs`. Open the page and check it. If you cannot open it, leave the figure out and say so in the notes.
- Label every other number as an example.
- When a guide talks about GST on a solar system, link to the free calculator at `/tools/solar-gst-calculator`.
- Never invent customers, quotes, results, percentages or stories. Do not write "one of our customers".
- techHind needs an internet connection for most work. Do not call it the best, the first, the only one or number 1.

## Format of a new guide

Look at `content/blog/solar-quotation-software-india.md` first and use the same front matter:

| Field | Rule |
| --- | --- |
| `title` | What the reader gets, in plain words |
| `metaTitle` | At most 60 characters, with the main search near the start |
| `description` | 110 to 160 characters |
| `slug` | Same as the file name |
| `date`, `updated` | The date in the task |
| `keywords` | 2 to 5 real searches, the main one first |
| `relatedFeatures` | 1 to 3 names of pages under `/features/` |
| `linkedin` | See below |

- 900 to 1,500 words. Start headings at `##`. Use one or two tables or lists where they help.
- Use at least one screenshot from the list in the task, with a full description. Open the image first and describe only what it shows.
- Link at least two other pages of the site where the reader needs them.

## LinkedIn text

One person talking to other solar business owners, not a company announcement.

1. First line: a problem that they know from last week. At most 140 characters.
2. Three points that are useful without opening the link. Each one starts on its own line with `→`.
3. One sentence about what else is on the page.
4. The link, on its own line.
5. At most three hashtags.

300 to 1,300 characters. Do not begin with "Learn how", "Did you know" or "Excited to share". Read the `linkedin` texts of the other guides and the files in `content/linkedin/`. Yours needs a different first line, different points and a different ending.

For a page improvement, save the text as a file in `content/linkedin/`, as the task says:

```markdown
---
slug: 2027-03-02-solar-crm
page: /solar-crm
keywords:
  - solar crm software
---

The LinkedIn text.
```

## Before you finish

1. Run `npm run seo:gate` and fix everything it reports. Fix the text, not the rules.
2. Never mention in the guide that you could not open a page or confirm a fact. Leave the fact out, and put it in the notes.
3. Write `.seo/notes.md`, at most 10 lines: what the owner should check, and any fact that you could not confirm. This file becomes public, so do not include search numbers.
4. Change only the files that the task names. Do not commit.
