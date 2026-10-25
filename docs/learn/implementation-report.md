# Educational articles: implementation report

This records pre-publication verification. The user subsequently authorised merge and live publication on 25 October 2026; publication copy and structured dates were updated accordingly. The candidate receipts below remain historical; deployment will be verified separately.

25 October 2026. Implemented in datatug/websites on WB branch `datatug-seo-articles`. No production deployment or main merge occurred. Main changes automatically deploy apps/app, so this candidate remains unmerged until publication is authorised.

## Delivered

- `/en/learn/`: three-series educational index; challenges clearly future work.
- `/en/learn/sql/`: SQL category with both article links.
- `/en/learn/ai/`: honest initial category, with no unbuilt article destinations.
- `/en/learn/sql/joins-vs-subqueries/`: JOINs, EXISTS, IN, scalar/derived subqueries, cardinality, NULL, mistakes, plans and decision guide.
- `/en/learn/sql/window-functions/`: OVER, partitions, ordering, ties, frames, running totals, moving averages, neighbors and top N.

Both articles include copyable highlighted SQL, source/result tables, teaching illustrations, related links and three exercises with hints and checked solutions. Query/result switches, customer highlighting and chart controls progressively enhance static content. Alternatives, result tables, charts and exercise solutions remain readable without JavaScript. Comparisons use precomputed verified results, not browser SQL execution.

Existing Astro layouts, tokens, canonical/social metadata, Article/TechArticle and BreadcrumbList JSON-LD, breadcrumbs, contents, Learn navigation and sitemap infrastructure are reused. English-only pages have no fictional translated alternates. Visible attribution distinguishes AI-assisted preparation from publication. Publication dates are absent until actual publication.

The [strategy](strategy.md) covers SEO, AI discovery, editorial credibility and multilingual rollout. The [roadmap](editorial-roadmap.md) contains 24 future topics plus the two initial articles, each with audience, intent, value, dataset, visual, product context, links, priority and effort. Future topics have not been generated.

## Data and component decisions

The downloadable Chinook fixture contains unchanged projected values for four customers and all 21 invoices of customers 1–3 from the existing pinned showcase database. Customer 4's omitted invoices are explicit; the extract does not claim to represent their full history. NULL/tie demonstrations use labelled synthetic fixtures. Provenance records source SHA/provider revision, and the MIT notice accompanies the fixture. Both SQL downloads contain all displayed queries and solutions.

The user confirmed AG licence coverage of datatug.app and clarified AG use is optional. Native tables and SVGs fit this small dataset. No AG dependency/key, new chart library, CMS, SQL execution engine or challenge platform was added. The lockfile is unchanged. The Angular app's browser SQLite stack was inspected and not imported into Astro.

## Verification

These are local candidate receipts, not CI or production receipts.

| Check | Command / evidence | Result |
| --- | --- | --- |
| SQL/provenance | `python3 apps/app/scripts/verify-learn-sql.py --source <existing showcase chinook.sqlite>` | 30 examples, both downloads and source SHA/values pass; SQLite 3.53.4 |
| Astro diagnostics | `pnpm --filter datatug-app-landing check` | 0 errors, 0 warnings, 39 existing hints |
| Final build | From apps/app: `node node_modules/astro/bin/astro.mjs build` | 56 pages and sitemap |
| Unit suite | From apps/app: `node --test --test-reporter=spec 'tests/unit/*.test.mjs'` | 293 total: 284 pass, 0 fail, 9 existing conditional skips |
| Browser suite | From apps/app: `node node_modules/@playwright/test/cli.js test --config playwright.learn.config.ts` | All 6 pass, independently rerun after final build |
| Local links | Built-HTML traversal of five learning pages | 215 links and fragments resolve |
| Whitespace | `git diff --check` | Pass |

Browser tests cover canonical/social/schema metadata, sitemap, local destinations, no-JavaScript solutions, query selection/highlighting, clipboard SQL, result grain, frames and chart controls. They check overflow at 320/390/1280px and axe serious/critical issues in the learning surface. No dedicated content formatter/linter script exists; Astro diagnostics and whitespace checks were run. This is not external Rich Results certification or field performance measurement.

Expected versus observed screenshots: desktop headings/breadcrumbs/sidebar contents should remain readable without overlap; both do at 1440px. At 390px, headings should wrap and contents should enter normal flow; both do with zero document overflow. The moving-average chart should show solid/dashed series with exact tabular values; observed both, with table scrolling confined locally. Browser page-error lists were empty. Temporary screenshots live under `/private/tmp/datatug-*-mobile-top.png`, `/private/tmp/datatug-*-desktop*.png` and `/private/tmp/datatug-window-moving-mobile.png`.

The first unit run caught five new navigation failures (Learn localisation and own-route allowlists). All were fixed before the passing full rerun.

## Independent review

Native Codex / Sol (6.1), gpt-6.1-sol, reviewed the candidate independently. Review r1: zero blockers, zero majors, two minors. Both were fixed: parallel output/partition diagrams no longer imply a sequence, and unused chart JSON was removed. Review r2: zero blockers, zero majors, zero minors. No findings declined. Reviewer independently reran SQL/provenance and whitespace checks; browser results above were separately verified by the root agent.

## Publication boundary

No production deploy or main merge. The production workflow sets PUBLIC_SITE_INDEXABLE=true; local builds default to noindex. Deployed crawler/CDN behaviour, Search Console indexing, field Core Web Vitals, provider citations and live article URLs remain unverified because the candidate is unpublished. On an authorised publication, replace pending-publication copy with the real date/structured dates and verify deployed canonical/robots/headers. Those future actions have not been executed.

Temporary preview owner: this chat, Python HTTP preview 127.0.0.1:4379, tool session 64845; stopped with Ctrl-C after screenshots. Playwright owns private port4378 and teardown. Other worktrees' previews were untouched.
