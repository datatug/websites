# Prioritised editorial roadmap

Prepared 25 October 2026. Priorities are qualitative editorial estimates, not keyword-volume forecasts. P0 = initial batch, P1 = next foundation, P2 = expansion. Effort is person-days including examples/review, excluding waiting and translation. Product references are candidates to verify at drafting, not promises of current support. Two P0 rows anchor the initial articles; 24 additional rows are future proposals. Do not generate them automatically.

## SQL & Data Skills

| Priority / effort | Working title | Audience / search intent | Educational value | Dataset | Visuals | DataTug context to verify | Internal links |
| --- | --- | --- | --- | --- | --- | --- | --- |
| P0 / initial | SQL JOINs vs Subqueries: When to Use Each (and Why) | Developers / comparison | Cardinality, existence, NULL | Chinook extract | Row multiplication, result switch | Dataset browsing | JOINs, EXISTS, windows |
| P0 / initial | SQL Window Functions Explained with Practical Examples | Analysts, learners / tutorial | Analyse while retaining detail | Chinook extract | Partitions, running totals | Query results | GROUP BY, CTEs, plans |
| P1 / 3d | SQL JOINs Explained: Read the Relationship First | Beginners / tutorial | Keys, INNER/LEFT semantics without misleading Venn diagrams | Chinook | Relationship lines, unmatched rows | Schema browsing | JOINs vs subqueries, duplicates |
| P1 / 2d | Common SQL Mistakes That Produce Plausible Wrong Answers | Developers, QA / troubleshooting | Fanout, NULL filters, predicates, order | Chinook plus edge fixtures | Wrong/right result diffs | Result comparison | JOINs, NULL, windows |
| P1 / 3d | How to Explore an Unfamiliar Database | Support, analysts / workflow | Keys, cardinalities and meaning before analysis | Northwind | Schema map, exploration sequence | Schema discovery | AI schema discovery, indexes |
| P2 / 3d | SQL vs NoSQL: Choose by Access Pattern | Developers / comparison | Model the same requirement and explain tradeoffs | Northwind plus illustrative documents | Model/access matrix | Source navigation, verify providers | Exploration, business meaning |
| P1 / 2d | EXISTS vs IN: Membership, NULLs and Duplicates | Intermediate SQL / comparison | Membership vs existence and unsafe anti-membership | Chinook plus NULL fixture | Truth tables | Query results | JOINs vs subqueries, NULL |
| P1 / 2d | CTEs vs Subqueries: Clarity Without Guessing the Plan | Developers / comparison | Readability and engine-specific materialisation | Chinook | Query decomposition, plans | Saved queries | JOINs vs subqueries, plans |
| P1 / 2d | GROUP BY vs Window Functions: Which Rows Survive? | Analysts / comparison | Result grain versus analytical scope | Chinook invoices | Three output shapes | Result inspection | Windows, aggregation |
| P1 / 4d | Understanding SQL Execution Plans Without Cargo Cults | Developers / diagnostic tutorial | Scans, searches, joins, sorts with engine labels | Chinook plus scaled fixture | Annotated SQLite plans | Execution; verify plan viewer before linking | Indexes, JOINs, AI plans |
| P1 / 3d | Indexes Explained Through Real Query Shapes | Developers / tutorial | Composite order, selectivity, write costs | Chinook | Index order, plan before/after | Schema browsing | Plans, windows |
| P1 / 3d | Finding and Removing Duplicate Records Safely | QA, developers / how-to | Define identity; preview and transact repairs | Labelled duplicate fixture | Groups and keeper selection | Read-only diagnosis; no unverified write CTA | ROW_NUMBER, fanout |
| P1 / 2d | SQL NULL Explained: Unknown Is a Third Outcome | Beginners / tutorial | Predicates, aggregates, outer joins | Northwind plus NULL fixture | Truth tables | Query results | EXISTS vs IN, SQL mistakes |
| P2 / 3d | Top N per Group: Exact Counts or Include Ties? | Analysts / how-to | ROW_NUMBER vs RANK/DENSE_RANK | Chinook tracks | Tie comparison | Dataset queries | Windows, CTEs |
| P2 / 3d | SQL Dates: Calendar Days, Missing Days and Time Zones | Support, analysts / troubleshooting | Row windows are not calendar windows | Northwind plus timezone fixture | Sparse/dense timeline | SQL examples | Moving averages, investigations |
| P2 / 3d | Aggregation Grain: Why Your Revenue Doubled | Analysts, QA / debugging | Diagnose fanout before summing | Chinook Invoice/InvoiceLine | Cardinality trace | Compare results | JOINs, mistakes, windows |

## AI & the Future of Data Work

| Priority / effort | Working title | Audience / search intent | Educational value | Dataset | Visuals | DataTug context to verify | Internal links |
| --- | --- | --- | --- | --- | --- | --- | --- |
| P1 / 4d | Can AI Really Understand Your Database? | Developers, AI engineers / evaluation | Separate recall, business understanding and validated execution | Chinook | Evidence/assumption map | AI exploration, available mode | Business meaning, evaluation |
| P1 / 4d | Why Text-to-SQL Is Harder Than It Looks | AI engineers / explanation | Ambiguity, join paths, time and grain | Northwind | Wrong/right SQL, ambiguity tree | AI query assistance | JOINs, evaluation, semantic models |
| P1 / 4d | Giving AI Agents Safe Database Access | AI/platform engineers / architecture | Permissions, limits, audit and consent | Chinook isolated read-only environment | Permission/request flow | MCP/query tools, exact policies | Security risks, schema discovery |
| P1 / 4d | AI Agents and Semantic Data Models | AI engineers, analysts / concept tutorial | Bind metrics to explicit definitions | Northwind | Metric-to-column lineage | Semantic metadata, shipped surface | Business meaning, evaluation |
| P1 / 5d | How to Evaluate Text-to-SQL Accuracy | QA, AI engineers / methodology | Result equivalence, ambiguity, safety, leakage | Pinned Chinook question suite | Scorecard, counterexamples | Reproducible execution | Text-to-SQL, mistakes |
| P1 / 4d | AI-Generated SQL Security Risks and Practical Guardrails | Developers, platform engineers / risk education | Permissions, unsafe writes, resource limits, data disclosure defensively | Isolated synthetic database | Trust boundaries, allowed/denied examples | Query policy, exact enforcement | Safe access, evaluation |
| P2 / 5d | AI-Assisted Database Investigations: Keep the Evidence Trail | Support, analysts / workflow | Hypothesis → query → evidence → conclusion | Northwind incident scenario | Investigation timeline | Investigation/context features, verify availability | Exploration, SQL mistakes |
| P2 / 4d | Can AI Explain SQL Execution Plans? Test the Explanation | Developers / experiment | Separate fluent explanations from accurate diagnosis | Chinook and recorded SQLite plans | Checked plan annotations | AI assistance; no unverified plan-tool claim | Plans, indexes, evaluation |
| P1 / 3d | Database Schema Discovery for AI Agents | AI engineers / implementation concepts | Keys, samples, metadata, bounded context | Chinook | Schema/context map | MCP schema metadata | Exploration, safe access |
| P1 / 3d | Why Business Meaning Matters More Than Table Names | Analysts, AI engineers / explanation | Revenue, refunds, status, time ambiguity | Northwind plus refund fixture | Competing metric definitions | Semantic metadata | Semantic models, text-to-SQL |
