# Marge Brief — Search Console action baseline (18 Nov–11 Dec 2026)

Source: owner-provided Search Console CSV exports, before the latest SEO releases. These are historical observations, **not post-release results**.

- Google Search: **845 impressions**, **8 clicks** (CTR **0.95%**, calculated).
- United States: **426 impressions**, France: **220 impressions** (other countries make up the remainder).
- Position is an average over different queries; never equate average position with one constant rank.

## Immediate high-intent opportunities

| Page | Impressions | Clicks | Average position | What to do |
|---|---:|---:|---:|---|
| /en/us-short-term-rental-rules-4-checks-before-you-buy-2026 | 87 | 0 | 7.93 | Evaluate intent vs visible result title and page introduction; get query+page data before rewriting again. |
| /fr/outils/calcul-taxe-de-sejour | 77 | 0 | 18.53 | Strengthen contextual links from related French articles, verify jurisdiction and rate freshness. |
| /en/tools/airbnb-property-management-fee-calculator | 93 | 0 | 78.48 | Main problem is **ranking**, not necessarily CTR; reinforce topical authority and earn relevant mentions. |
| /en/airbnb-cleaning-app-turnover-software-cost-2026 | 57 | 0 | 51.67 | More topical depth and useful internal links before snippet experiments. |
| /en/tools/contractor-hourly-rate-calculator | 52 | 1 | 52.13 | Ranking needs improvement; user-facing calculator value must be differentiated. |
| /en/tools/saas-content-roi-calculator | 40 | 1 | 54.35 | Expand related research and link useful studies/articles to this tool. |

Notable query: **"taxe de séjour paris 2027"** had 12 impressions, zero clicks, average position 7.58. The query cannot be assumed to map to one page without a combined *query × page* export.

## Measurement

Export a comparable 28-day period in Search Console with **Pages** and **Queries** (plus *Query × Page* where available), per country/device and date. Run:

`node scripts/search-console-opportunities.js Pages.csv Requêtes.csv`

Compare clicks, impressions, CTR, and position for each tool before/after, accounting for indexing lag and different seasonal demand. Do not promise a specific ranking or CTR gain. Prefer technical correctness and useful content over mass-producing low-value pages.
