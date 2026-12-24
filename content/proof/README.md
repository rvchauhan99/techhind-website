# Customer names and usage numbers

This folder controls three parts of the home page:

| File | Shows on the site |
|---|---|
| `customers.json` | Customer logos, and customer quotes |
| `metrics.json` | Usage numbers, such as projects or kW |
| `../customers/*.md` | Full customer stories at `/customers/<name>` |

Each part stays hidden until at least one entry is published. The site shows only what is
in these files, so please add only real customers and real numbers.

## How to edit without a developer

1. Open the file on GitHub and click the pencil icon.
2. Make the change and click **Commit changes**.
3. Vercel updates the site in a few minutes. If something is missing, the update stops, the
   old site stays online, and the Vercel log says what to fix.

## Add a customer

Get written permission first. An email or a WhatsApp message is enough. Save it.

Copy the example block in `customers.json` and fill it in:

```json
{
  "id": "surya-power",
  "published": true,
  "company": "Surya Power",
  "city": "Rajkot",
  "state": "Gujarat",
  "website": "https://example.com",
  "logo": "/customers/surya-power.png",
  "installedKw": 450,
  "quote": "One or two sentences in the customer's own words.",
  "personName": "Full name",
  "personRole": "Director",
  "permissionDate": "2027-01-15"
}
```

- `id`: small letters and hyphens, different for every customer.
- `permissionDate`: the day the customer said yes, as YYYY-MM-DD. Without it, the customer
  cannot be published.
- `logo`: upload a PNG to `public/customers/` first. Leave it empty to show the name only.
- `quote`: optional. If you add one, `personName` and `personRole` are also required.
- `installedKw` and `website`: optional. Leave `0` or `""` if you do not want to show them.

To hide a customer, change `published` to `false`. Do this on the same day if a customer
asks you to remove their name.

## Add a usage number

In `metrics.json`, fill in the block and set `published` to `true`:

```json
{
  "published": true,
  "label": "Solar projects managed",
  "value": 1200,
  "suffix": "+",
  "asOf": "2027-01-31",
  "source": "Total orders in all live customer accounts, counted on 31 Jan 2027"
}
```

- `asOf` is shown on the site, so visitors know how fresh the number is.
- `source` is not shown. It is a note for you, so you can count it the same way next time.
- Use totals only. Never publish a number that reveals one customer's business.
- Update the numbers every three months.

## Add a customer story

1. Publish the customer in `customers.json`.
2. Copy `content/customers/_template.md` to a new file, such as `surya-power.md`.
3. Fill it in and change `status` to `published`.

The story appears at `/customers/surya-power`, in the sitemap, and as a link below the
customer's quote.
