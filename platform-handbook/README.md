# techHind Solar CRM Handbook

The chapters here become the public PDF at `public/TechHind-Solar-CRM-Handbook.pdf`. The weekly content writer also uses them as the source for product facts, so keep them correct.

| Path | Purpose |
|------|---------|
| `01-…` to `03-…`, `modules/`, `workflows/` | The chapters, in the order of the PDF |
| `scripts/build-pdf.mjs` | Builds the PDF |
| `scripts/capture-screenshots.mjs` | Takes screenshots of the demo system |
| `assets/screenshots/` | Original screenshots. They show names and phone numbers, so git ignores them. |

## Change the handbook

1. Edit the chapter.
2. Run `npm run handbook`. It needs Google Chrome.
3. Open the PDF and look at every page that you changed.

## Add a screenshot

1. Save the original in `assets/screenshots/`.
2. Add it to `SHOTS` in `scripts/prepare-platform-screenshots.mjs`, with a `hide` box over every name, phone number, email and address.
3. Run `npm run screenshots` and check the result in `public/platform/`.
4. Use that picture in the chapter: `![What it shows](../../public/platform/name.png)`. The PDF build refuses any other folder.
