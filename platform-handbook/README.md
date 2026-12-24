# techHind Solar CRM Handbook

The chapters here become the public PDF at `public/TechHind-Solar-CRM-Handbook.pdf`. The weekly content writer also uses them as the source for product facts, so keep them correct.

| Path | Purpose |
|------|---------|
| `01-…` to `03-…`, `modules/`, `workflows/` | The chapters, in the order of the PDF |
| `scripts/build-pdf.mjs` | Builds the PDF |
| `scripts/capture-screenshots.mjs` | Takes screenshots of the demo system |
| `assets/demo/` | Original screens of the sample company. Only on your computer, because git ignores them. |
| `assets/screenshots/` | Old originals from June 2026. Do not use them: they show personal details. |

## Change the handbook

1. Edit the chapter.
2. Run `npm run handbook`. It needs Google Chrome.
3. Open the PDF and look at every page that you changed.

## Add a screenshot

Use only a sample company with invented people, phone numbers and prices. Never use the screen of a real customer.

1. Save the original in `assets/demo/`. Use a window of 1440 × 810 at 133% scale, with the side menu closed.
2. Add its name to `scripts/prepare-platform-screenshots.mjs`: a whole screen, a close-up with a crop, or a phone screen.
3. Run `npm run screenshots` and check the result in `public/platform/`.
4. Use that picture in the chapter: `![What it shows](../../public/platform/name.png)`. The PDF build refuses any other folder.
