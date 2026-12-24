# Guides on techhind.in/blog

One Markdown file is one guide. The file name is the address: `solar-amc-checklist.md` becomes `/blog/solar-amc-checklist`.

- `status: published` shows the guide on the site. `status: draft` hides it.
- `linkedin` is the text for LinkedIn. It goes into `/rss.xml`, and the LinkedIn scheduler posts it word for word. A guide without this field is not in the feed.
- Do not change `slug` or `date` after publishing: the scheduler can then post the guide again. Use `updated` for changes.
- If you remove a guide, add its address to `data/blog-redirects.json`.

Check your changes with `npm run seo:gate`. The writing rules are in [docs/seo/writer-brief.md](../../docs/seo/writer-brief.md).
