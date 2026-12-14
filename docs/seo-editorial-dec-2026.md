# SEO – Marge Brief (Dec 2026)

- Preserve canonical URLs and all editorial publications, including future scheduled articles.
- Tool search titles/descriptions (31 FR/US pages): `scripts/extras.js`; important article snippets: `assets/data/seo.json`.
- Replace repetitive search-query dumps with valuable on-page content. Keep alternative terminology for internal search and structured descriptions, not keyword-stuffed visible lists.
- Keep relevant editorial links and at most six related free tools; always link the full tool directory.
- Verify `node scripts/build-site.js && node scripts/audit-seo.js && node scripts/audit-tools.js` and browser smoke tests before merge.
- Review Search Console by page, query, device and country every 28 days; use impressions, clicks, CTR, average position, and indexing coverage. No guaranteed rankings; no invented keyword volumes.
- Google's actual search title and snippet may differ from authored metadata.
