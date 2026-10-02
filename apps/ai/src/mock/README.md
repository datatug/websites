# Mock-data boundary

Everything in `src/mock/` is **prepared demo data** for the landing-page islands.
It is deliberately separate from components and copy so each module can be
replaced by a real widget / API later without touching markup:

| module             | feeds                        | replace with                                   |
| ------------------ | ---------------------------- | ---------------------------------------------- |
| `scenarios.ts`     | hero composer chips          | the demo scenario catalogue served by DataTug.app |
| `investigation.ts` | investigation trace island   | a real investigation record (`/demo` session)  |
| `results.ts`       | AG Grid + chart island       | `<datatug-grid>` / `<datatug-chart>` on a real query |
| `meaning.ts`       | MeaningGraph inspector       | MeaningGraph node + evidence API               |

Rules: these modules hold language-neutral data only (identifiers, numbers,
provenance classes, status feature ids). Every human-readable string lives in
`src/i18n/locales/*.ts`, keyed by the ids used here. Numbers are rounded and
illustrative: Chinook totals are plausible, not live; population figures follow
World Bank SP.POP.TOTL to the nearest 0.1M and are not refreshed.
