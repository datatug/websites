# Data boundary

`src/mock/` holds the language-neutral data behind the page's islands, separate
from components and copy so each module can be replaced by a real widget or API
without touching markup. Two kinds live here, and the page labels each one:

**Real** (from the recorded demo run, `@datatug/site-kit/demo`, which is the
verbatim output of `scripts/run-hero-demo.sh --json` in
datatug/datatug-demo-projects; nothing is rounded or typed by hand):

| module             | feeds                                         | replace with                                  |
| ------------------ | --------------------------------------------- | --------------------------------------------- |
| kit `demo/`        | result grid and chart, hero answer, OG card   | `<datatug-grid>` / `<datatug-chart>` on the saved query |
| `investigation.ts` `REAL_RUN` | "What the real run did"            | the run record of a `/demo` session           |
| `meaning.ts`       | values in the one-value inspector             | MeaningGraph node and evidence API            |
| `observations.ts`  | figures in the follow-up answer (computed)    | the data-observations feature                 |
| `concepts.ts` `ALIAS_SAMPLE`, `ALIAS_FILE` | "Some knowledge is data" | the project's reference data                  |

**Prototype, concept or illustrative** (labelled as such on the page):

| module             | feeds                                         |
| ------------------ | --------------------------------------------- |
| `investigation.ts` `TARGET_TRACE` | the prototype trace; steps with `happened: false` are target behaviour and carry a status |
| `meaning.ts` `CONCEPT_NODES` | the Geo.Country meaning node         |
| `concepts.ts`      | learn card, provenance example, Jev candidate ranking, session hand-off, Bubbles chat |
| kit `demo/` `JAZZ_ROWS`, `PATH_TABLES` | answer previews of scenarios 2 and 3 ("Prepared illustration") |

Rules: these modules hold identifiers, numbers, provenance classes and feature
ids only. Every human-readable string lives in `src/i18n/locales/*.ts` or the
kit strings, keyed by the ids used here.
