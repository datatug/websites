# DataTug educational content strategy

Prepared 25 October 2026. This records editorial decisions; it does not claim the pages are published or indexed.

## Reader journey

A developer arrives with a SQL question, reads a direct answer, inspects real source rows, compares queries and expected results, tries an exercise, then follows a related lesson or opens DataTug's existing demo. Observable success: text renders without JavaScript, SQL reproduces the displayed tables, controls update the example, and destinations work. The initial batch contains two English SQL lessons and SQL/AI category navigation. Challenges remain a future series. Education must be useful without DataTug.

## Audit and architecture

The maintained repository is datatug/websites (formerly datatug/datatug-io), a pnpm workspace with Astro sites apps/app, apps/io and apps/ai plus packages/site-kit. The separate datatug-website checkout contains only a README. The datatug.app marketing surface uses static Astro, plain CSS, shared header/footer, canonical/social metadata and sitemap generation. The .io site's Starlight docs and reserved blog do not justify a second education publication.

Use /en/learn/, /en/learn/sql/, /en/learn/ai/ and /en/learn/sql/<slug>/. These follow English-only inner-page conventions and the landing Worker's existing /en/* ownership. Bare /learn/* would need new routing on a domain shared with the app. All educational canonicals belong to datatug.app. DataTug.ai and .io may link to these pages, but must not duplicate them. Keep Astro components and an article catalog; no new CMS.

Reuse site tokens, layouts, Astro code highlighting and sitemap infrastructure. Keep reusable questions, SQL, expected rows, dialect, dataset pins and hints separate from presentation for future challenges. The browser SQLite WASM service belongs to the separate Angular application's worker/dispatch stack. Importing that stack is disproportionate here: comparisons use tested precomputed output and must say so. They do not execute arbitrary reader SQL.

The app has AG Grid Community/Angular/Enterprise 36.2.0 and AG Charts Enterprise 14.2.0, with a conditional enterprise loader. The user confirmed that the AG licence covers datatug.app and is already used by the Angular app there. The user also clarified AG is optional and should be used only for clear benefits. For these small examples, native HTML tables and responsive SVG charts expose all rows and trends without a grid/chart runtime. Revisit AG for larger datasets, sorting or richer chart exploration. Do not copy licence keys unnecessarily. This release adds no paid visualisation dependency. Public licensing references: [AG Grid](https://github.com/ag-grid/ag-grid), [AG Charts](https://www.ag-grid.com/charts/react/licensing/).

The actual Chinook SQLite source is already in datatug-apps/apps/datatug-app/src/assets/showcase/. Its source-rights manifest pins demo-db/chinook revision 85ad3b4d4014dd5a6ee506410beee99771801811, SHA-256 7651ba378ac2fcd0dfc3c66fb101f7a7eed3ba39a612ec642b96e20702061f15, 1,007,616 bytes. Verified tables include Customer, Invoice, InvoiceLine, Track, Album and Genre: Customer has 59 rows, Invoice 412. Preserve Luis Rocha's MIT notice and document extraction. Northwind and AdventureWorks fleet integrations were identified but are not dependencies of these lessons. Label omissions from an extract; synthetic NULL/tie rows must never appear to be original data.

## Search intent and clusters

No keyword-volume tool or Search Console export was supplied. Priorities are qualitative editorial estimates based on prerequisite value and reproducibility, not measured traffic opportunities.

| Article | Primary phrase | Secondary concepts | Intent |
| --- | --- | --- | --- |
| SQL JOINs vs Subqueries: When to Use Each (and Why) | SQL joins vs subqueries | EXISTS vs IN; duplicates; NOT IN NULL; correlation; query plans | Choose a correct query shape |
| SQL Window Functions Explained with Practical Examples | SQL window functions | OVER; PARTITION BY; ranking ties; running totals; moving averages; ROWS vs RANGE | Analyse data while retaining source rows |

SQL links fundamentals → joins/existence/NULL → aggregation → windows → plans/indexes. AI links schema discovery → business meaning → text-to-SQL limits → safe access → evaluation → investigation. Link when the reader has a next question, without repetitive promotion. Each lesson links its category, sibling lesson, dataset, authoritative dialect docs and one working product destination. An empty AI category explains forthcoming coverage; unbuilt articles/challenges get no dead-end links.

## Technical SEO and AI discovery

Each article needs one descriptive H1, unique title ending in DataTug, useful description, self-canonical absolute datatug.app URL, logical headings, visible breadcrumbs, contents and related lessons. Character counts are editing aids, not guaranteed snippet lengths. Article/BreadcrumbList JSON-LD must match visible content. Do not invent people, credentials, reviews or publication dates. Attribute responsibility to the actual organisation and set publication/material-update dates only when those events occur. See [Google Article guidance](https://developers.google.com/search/docs/appearance/structured-data/article).

Sitemaps list real routes and only real translations. Verify HTML canonicals and sitemap language links together. Local builds default to noindex; the current deploy-app workflow explicitly sets PUBLIC_SITE_INDEXABLE=true. This is deployment configuration, not an article-only switch. Main changes auto-deploy: this batch must not merge to main without production authorisation. Before authorised publication, check deployed HTTP status, canonical, robots.txt, meta robots and X-Robots-Tag together. A sitemap does not prove indexing.

Put explanations, SQL and output tables in initial HTML. Use captions, table headers, text descriptions for diagrams, keyboard controls, visible focus and non-colour cues. Wide code/tables scroll locally; the page must not overflow on mobile. Honour reduced motion. Prefer vector teaching diagrams; future raster images need dimensions, meaningful alternatives, efficient formats and below-fold lazy loading. Load chart enhancement only on request. Test narrow and desktop layouts and browser errors. Measure field Core Web Vitals after launch; do not invent scores.

Google says AI Search uses normal search foundations and does not need special AI markup; inclusion is not guaranteed. Its [AI optimisation guidance](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide) says Google Search ignores llms.txt for visibility/ranking. The [llms.txt proposal](https://llmstxt.org/) remains an optional agent index, not evidence of ranking/citation improvement. Defer it until a named consumer and freshness owner justify it. Do not duplicate article bodies or imply universal adoption.

OAI-SearchBot search access is distinct from GPTBot training policy, according to [OpenAI crawler documentation](https://developers.openai.com/api/docs/bots). Review desired crawler access and actual CDN/WAF behaviour at publication; publishing permission is not permission to change training policy. Clear definitions, reproducible results, stable sections, caveats and primary references aid usability and audit. Citation benefits remain a hypothesis, not a promise about provider selection.

## Editorial credibility

Start with a business question; state prerequisites and dialect. Substantial examples include source rows, SQL, expected output, explanation and edge cases. Pin datasets and label synthetic counterexamples. Execute every displayed query and exercise solution against the stated source/extract with expected row values, counts and ordering. Explain LIMIT's position, SQLite scalar-subquery differences, default window frames and decimal rounding. No universal performance winner. Benchmarks require engine/version, schema, indexes, distribution, hardware, plans and reproducible procedure.

An independent technical reviewer checks SQL/clarity before publication or material edits; fix blockers and serious findings, record declined items with reasons. State actual author/team responsibility and disclose AI assistance without pretending a model is a human reviewer. Preparation dates are not publication dates. Add datePublished on actual publication and change dateModified for material updates. Review SQL/links quarterly, provider claims monthly, and errors promptly. Provide a working issue/report route and dated visible notes for substantive corrections. Never re-date unchanged content for freshness.

## Multilingual policy

The existing 14 locales are en, de, es, fr, it, ja, ko, pl, pt-br, ru, tr, uk, zh-cn and zh-tw. English is the source edition. Pick one translation using observed demand and an available technical reviewer; Russian is plausible given existing editorial coverage, not a traffic-backed decision. Expand one reviewed lesson at a time. Keep SQL identifiers, maintain a glossary for join/partition/frame/peer/existence, translate diagrams/metadata and rerun checks. Record source revision/reviewer and flag stale translations.

Each genuine translation has a self-canonical local URL, correct lang, local metadata and reciprocal hreflang; x-default points to English. Do not canonicalise translations to English or create links to absent editions. Add only published reviewed versions to HTML/sitemaps. See [Google localised versions](https://developers.google.com/search/docs/specialty/international/localized-versions). A labelled home-page fallback is acceptable in the language switcher. Do not publish 14 unreviewed machine-translated shells.

## Sustainable operations and measurement

Start with the two flagship lessons. Aim for one reviewed article every two weeks only while SQL testing, review and corrections remain funded. The roadmap is a proposal, not an instruction to generate it all. Effort is editorial person-days including examples/review, excluding waiting/translation. After launch, track Search Console impressions/clicks/queries/index coverage, consent-compatible demo handoffs, corrections and reproducibility failures. AI referrals and sampled citations have attribution limits; crawler visits alone do not establish authority. Reprioritise after six to eight weeks of actual data. Maintain a small useful library rather than a volume target.

## Initial article outlines and acceptance map

JOINs vs Subqueries starts with paying customers and result grain; introduces verified customer/invoice source tables; explains INNER/LEFT multiplication with a relationship diagram; defines scalar, non-correlated, correlated and derived-table subqueries; compares JOIN/DISTINCT/EXISTS/IN output; tests NOT IN NULL, missing correlation and missing join predicates; explains plans/indexes without timings; concludes with a decision table and three solved exercises. The interactive comparison follows one customer's output rows across alternative query forms. Its reusable source/example/result contract supports future challenge questions.

Window Functions starts with preserving invoice detail beside customer spend; compares original, grouped and windowed output; explains OVER, partitions and ordering using labelled diagrams; compares tied ranking functions; visualises running totals and moving averages; covers LAG/LEAD, ROWS/RANGE/default peers, top N, filtering via an outer query, portability and plan costs; concludes with three solved exercises. Controls must change the calculation or inspected rows rather than decorate the page. Every chart has a table/text equivalent and meaningful no-JavaScript output.

Automated SQL assertions, Astro diagnostics/build, unit tests, local-link/metadata checks, browser interaction checks, mobile overflow checks and an independent adversarial review are the release evidence. The final implementation report records the actual commands, counts and limitations; plans here are not verification receipts.
