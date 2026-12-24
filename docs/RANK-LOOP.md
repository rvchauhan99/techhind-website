# Search and content loop

| When (IST) | Workflow | Result |
| --- | --- | --- |
| Monday 10:00 | Weekly Search Report | Real Google Search numbers for 28 days against the 28 days before. It fails when access is missing. |
| Tuesday 10:00 | Weekly Content Pull Request | One new guide or one page improvement, as a pull request with a preview |
| Any time | You | Merge to publish, close to turn it down |
| 1st of the month | Monthly AEO Refresh | New `llms.txt` and `llms-full.txt` |

While a content pull request is open, no new one is written. Every pull request and every push to `main` also runs **Content Quality**.

## How the task is chosen

1. A page at position 8 to 30 in Google with at least 20 views in 28 days, if it was not changed in the last 8 weeks.
2. Otherwise, the next topic in `data/seo-topics.json`. Add your own topics there. A topic that you turned down is not proposed again.

## What the quality check blocks

- More than 30% the same text as another guide, also when only the keyword is different
- The same title or topic as another guide
- Fewer than 700 words, no screenshot, or links to pages that do not exist
- Money or percentages without an official source or an "example" label
- Claims without proof, such as "number 1", "the only CRM", "30% more deals" or "works offline"
- LinkedIn text that is missing, too long, or like an earlier one

Run it with `npm run seo:gate`. The rules are in `scripts/lib/quality.mjs`.

## LinkedIn

The scheduler reads `/rss.xml` and posts the `description` of each new item. That field holds the `linkedin` text of the guide, which you approve in the pull request. Page improvements are not in the feed. Their text is in the pull request, for you to copy.

## Setup (once)

1. **Search Console (done 24 Dec 2026, free, no key).** GitHub signs in to Google by itself. Nothing is stored, and only the `main` branch of this repository is accepted.
   - Google Cloud project `techhind-seo`, without a billing account. APIs: Search Console, IAM, IAM Service Account Credentials, Security Token Service.
   - Service account `search-report@techhind-seo.iam.gserviceaccount.com`, without roles or keys.
   - Workload identity pool `github`, provider `github-actions`, limited to the ID of this repository and to `main`.
   - Search Console → `techhind.in` → Settings → Users and permissions: the service account has Restricted access.
2. **Writer.** Run `claude setup-token` on your computer and save the result as the secret `CLAUDE_CODE_OAUTH_TOKEN`. It uses your Claude subscription.
3. **Pull requests (done 24 Dec 2026).** Settings → Actions → General → Workflow permissions → "Allow GitHub Actions to create and approve pull requests".

Then open Actions and run both weekly workflows once by hand.

This repository is public, so the workflow does not show the search numbers. It checks that access works and gives the link to the same period in Search Console.

## After a deploy

1. `npm run verify:live`
2. Search Console → Sitemaps: submit `https://techhind.in/sitemap.xml` again.
3. Search Console → URL Inspection: request indexing for the addresses in `scripts/gsc-url-inspection-list.txt`.
