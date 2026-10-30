import type { PowerfulCopy, CommandPageCopy } from "../cli-commands.ts";

export const cliPageCopy = {
  "title": "CLI",
  "description": "The DataTug command-line application — TUI for people, CLI for pipelines and AI agents.",
  "eyebrow": "Apps / CLI",
  "headline": "One binary. Two modes.",
  "lede": "datatug ships as a single binary with a full-screen TUI for people and one-shot CLI commands for shell pipelines and AI agents.",
  "tuiTitle": "Mode 1 — TUI (interactive)",
  "tui": "Full-screen text UI for people. Project picker, schema tree, query editor, results pane, history. Best for ad-hoc exploration on a developer workstation.",
  "tty": "Requires a TTY. Supported terminals: iTerm2, Alacritty, kitty, Terminal.app, Windows Terminal.",
  "cliTitle": "Mode 2 — CLI with parameters (stdin / stdout)",
  "cli": "One-shot commands. Reads parameters from flags and (where applicable) stdin. Writes results to stdout and diagnostics to stderr; commands such as `query run` choose the format with `--format` (grid by default, or json, jsonl, csv, yaml), and `compare` has `--json`. Meant for shell pipelines, CI jobs, Makefiles, and AI agents.",
  "query": "Run a query against a database URL or a saved query of a project, as JSON, CSV or a grid.",
  "snapshot": "Create, list, and restore project / database snapshots.",
  "diff": "Compare two copies of a database: schema changes, then every row.",
  "schema": "Print the schemas, tables and columns of a scanned project as text or JSON.",
  "reference": "Every command and flag: `datatug -h` and `datatug <command> -h`, and the CLI reference in the docs."
};

export const aiCopy = {
  "title": "AI",
  "description": "DataTug for AI agents and AI coding assistants — deterministic execution under intelligent intent.",
  "eyebrow": "AI",
  "headline": "Let AI work with your data, safely.",
  "lede": "AI decides intent; DataTug executes deterministically. Built for autonomous agents and AI coding assistants alike, with stable contracts the model can rely on.",
  "whyTitle": "Why an AI surface, specifically?",
  "why": "LLMs are excellent at choosing what should happen. They are unreliable at producing free-form SQL that runs safely against production data. DataTug closes that gap with a structured command layer the model calls instead.",
  "waysTitle": "Three ways to work with DataTug and AI",
  "waysAria": "Three ways to work with DataTug and AI",
  "statusesLabel": "Feature status",
  "ways": [
    {
      "title": "In your browser",
      "text": "Explore projects, inspect data, build queries, and chat with AI in the hosted DataTug app. Browser chat can use your own provider key or managed AI, depending on the configured path.",
      "first": "Open DataTug.app",
      "label": "Start with"
    },
    {
      "title": "In your terminal",
      "text": "Use the interactive TUI, chat about your data in plain words, or run repeatable commands in scripts and pipelines. The browser and terminal chat paths can hand a session across surfaces.",
      "first": "datatug chat",
      "label": "Start with"
    },
    {
      "title": "Integrated into your AI agent",
      "text": "Claude Code skills support project setup, discovery, schema scans, and validation. The local MCP server exposes project discovery, schemas, and saved SQL queries. Explore saved SQLite results as tables and records, sort and page rows, and rerun queries with parameters in the MCP Apps explorer developer preview. Tested with the contributor reference host; see the MCP guide for supported scope.",
      "first": "/plugin marketplace add sneat-co/ai-marketplace",
      "label": "Start with"
    }
  ],
  "openApp": "Open DataTug.app ↗",
  "terminalGuide": "Read the terminal app guide →",
  "skillsGuide": "Claude Code integration guide →",
  "mcpGuide": "MCP setup guide →",
  "seeAi": "See the three ways in action on DataTug.ai →",
  "installSkills": "Install the skills plugin",
  "integrations": "Integrations",
  "featuresTitle": "AI features inside those paths",
  "features": "DataTug chat is available in the browser and terminal. The query builder and schema discovery can grow to include AI-suggested joins, table explanations, and proposed queries; these capabilities are planned.",
  "plannedLabel": "Planned AI feature status",
  "sessionHandoff": "Carry an AI chat session between browser and terminal",
  "compareTitle": "vs SQL assistants and AI chat DB tools",
  "comparisons": [
    "No free-form SQL execution. Structured commands with typed parameters.",
    "Deterministic: same call, same result. No model temperature in the execution path.",
    "Safe by construction: snapshots, dry-runs, and cross-DB diffs as primitives.",
    "Observable: machine-parseable output, stable exit codes, explicit errors."
  ],
  "compare": "Full comparison →"
};

export const platformHomeCopy = {
  "title": "DataTug Platform",
  "description": "One open platform for exploring and understanding data in a browser, from a terminal, or with an AI agent.",
  "brand": "THE DATATUG PLATFORM",
  "lighthouseAlt": "A lighthouse shining over the harbour",
  "headline": "One platform.",
  "headlineAccent": "More from your data.",
  "lede": "Explore, connect, and automate data with open tools that work the way you do. Bring one question to a browser, the terminal, or an AI agent, then keep useful context close.",
  "choose": "Choose your way in",
  "docs": "Read the documentation",
  "proof": [
    "Open formats",
    "Local and hosted workflows",
    "Built for people and AI"
  ],
  "heroAlt": "Illustration of tugboats working together to guide ships through a blue-hour harbour",
  "heroCaption": "The DataTug harbour · Illustration",
  "jumpLabel": "Explore the platform",
  "jump": [
    "Three ways in",
    "Open formats",
    "Built on DataTug",
    "Ecosystem"
  ],
  "waysKicker": "THREE WAYS INTO YOUR DATA",
  "waysTitle": "One platform. Choose your workspace.",
  "waysLede": "AI chat is part of both the browser workspace and terminal app. Agent skills, MCP, and in-chat views are capabilities inside the AI-agent path, with status shown for each.",
  "showcase": {
    "kicker": "EXPLORE THE BROWSER WORKSPACE",
    "title": "A dashboard you can finish yourself.",
    "body": "Start with a complete Northwind dashboard, or follow a guided path that adds its cards one by one. Both paths lead to the same saved board; tutorial changes stay in your browser session.",
    "link": "Explore the dashboard showcase",
    "pending": "In preparation"
  },
  "preview": {
    "browserCaption": "Browser UI preview",
    "terminalCaption": "Terminal UI preview",
    "agentCaption": "Agent UI preview",
    "browser": "Browser workspace preview",
    "terminal": "Terminal workspace preview",
    "agent": "AI-agent tool preview",
    "workspace": "Workspace",
    "source": "Chinook · SQLite",
    "tables": "Tables",
    "customer": "Customer",
    "invoice": "Invoice",
    "queryName": "Total spend by country",
    "question": "Which countries have the highest total spend?",
    "run": "Run",
    "results": "Results",
    "country": "Country",
    "invoices": "Invoices",
    "totalSpend": "Total",
    "aiChat": "AI chat",
    "assistant": "DataTug",
    "answer": "Here are the countries with the highest total spend.",
    "command": "datatug",
    "agentTitle": "Coding agent",
    "toolCall": "POST /datatug/exec/run_query",
    "completed": "Illustrative result",
    "toolSummary": "Chinook · Invoice totals · 3 countries",
    "askFollowUp": "Ask a follow-up…",
    "countries": [
      "USA",
      "Canada",
      "France"
    ],
    "invoicesList": [
      "91",
      "56",
      "35"
    ],
    "totals": [
      "$523.06",
      "$303.96",
      "$195.10"
    ]
  },
  "interfaces": [
    {
      "title": "In your browser",
      "eyebrow": "DataTug.app",
      "alt": "Illustration of exploring a connected data schema",
      "body": "Explore projects, inspect schemas, use the visual query builder to drag-to-join relationships, view interactive charts, collaborate with a team, and chat with AI. Choose the hosted app or explore self-hosted options.",
      "links": [
        "Open DataTug.app ↗",
        "Ways to use DataTug"
      ]
    },
    {
      "title": "In your terminal",
      "eyebrow": "Terminal UI & CLI",
      "alt": "Illustration of a query and terminal workflow",
      "body": "Use the standalone Go binary for a keyboard-driven TUI, AI chat, TugQL queries, schema exploration and validation, or scriptable commands and dbcopy in repeatable workflows.",
      "links": [
        "Terminal app guide →",
        "CLI reference →"
      ]
    },
    {
      "title": "Integrated into your AI agent",
      "eyebrow": "Skills, MCP & result explorer",
      "alt": "Illustration of AI agent integrations",
      "body": "Use Claude Code skills for setup, discovery, schema scans, and validation. Connect the local MCP server for projects, schemas, and saved SQL queries. The MCP Apps explorer developer preview adds table and record views, sorting, paging, and parameter reruns for saved SQLite queries. Tested with the contributor reference host; see the setup guide for supported scope.",
      "links": [
        "Explore skills on DataTug.ai ↗",
        "Claude Code integration guide →",
        "MCP setup guide →",
        "Agent API reference →"
      ]
    }
  ],
  "statusesLabel": "Capability status",
  "foundationKicker": "A SHARED FOUNDATION",
  "foundationTitle": "From source to shared context.",
  "foundationLede": "DataTug brings data work into a project people and tools can return to. Each layer connects to the next; exact source and feature support depends on the current product path.",
  "foundationLink": "See how the platform fits together",
  "layers": [
    {
      "title": "Your data sources",
      "text": "Databases, APIs, files, and cloud services. The supported set depends on the driver and workflow."
    },
    {
      "title": "Reusable project context",
      "text": "Projects, schemas, TugQL queries, and domain meaning give people and tools a shared place to work."
    },
    {
      "title": "Three ways to work",
      "text": "Use the browser workspace, terminal UI and CLI, or integrate DataTug into an AI agent."
    }
  ],
  "formatsKicker": "OPEN FORMATS",
  "formatsTitle": "Keep your data work understandable.",
  "formatsIntro": "Your data definitions, queries, and semantic metadata belong to you. DataTug uses human-readable, Git-versioned formats that teams can inspect, review, and reuse.",
  "formats": [
    {
      "title": "Git-native projects",
      "code": ".datatug/",
      "body": "Project definitions, environments, and saved queries can be kept as readable JSON or YAML in your Git repository. Branch, review changes in pull requests, and inspect their history with familiar tools.",
      "link": "Learn about Git-native projects"
    },
    {
      "title": "TugQL query language",
      "code": "Tug Query Language · formerly DTQL",
      "body": "A portable query definition language for working across SQL, NoSQL, and file sources. It supports parameters, access policies, and query composition; source support and execution paths vary by release.",
      "link": "Learn about TugQL query language"
    },
    {
      "title": "MeaningGraph registry",
      "code": "Structure, meaning, or both",
      "body": "MeaningGraph is an open registry for data models and semantic definitions. Publish a DataModel, a meaning, or both. ModelSpec remains the supported logical model format; semantic links are optional. DataTug integration is planned.",
      "link": "Explore the MeaningGraph registry"
    }
  ],
  "incident": {
    "kicker": "A DATATUG PLATFORM PRODUCT",
    "title": "Incidents surface the truth. Incidentius preserves it.",
    "body": "Incidentius is an upcoming product in the DataTug platform, envisioned as a place to preserve an incident, its evidence, and its resolution so hard-won operational insight can inform what comes next. It will build on DataTug.app’s investigation foundation to help engineers preserve context as incidents unfold.",
    "alt": "Illustration of an open logbook for recording what an incident teaches",
    "caption": "Incident learning · illustration",
    "statusTitle": "Where Incidentius stands",
    "status": [
      "Incidentius landing page",
      "Incident workspace",
      "DataTug engine integration"
    ],
    "state": [
      "Live",
      "In development",
      "Planned"
    ],
    "explore": "Explore Incidentius",
    "docs": "Explore DataTug documentation"
  },
  "ecosystemKicker": "THE DATATUG ECOSYSTEM",
  "ecosystemTitle": "Connected projects, distinct roles.",
  "ecosystemIntro": "These projects form a wider ecosystem around DataTug. Each has its own scope, release, and level of integration.",
  "ecosystem": [
    {
      "name": "inGitDB",
      "badge": "DataTug ecosystem",
      "role": "A versioned database that stores structured data in text files under Git, designed to support Git-backed DataTug projects and pull-request or CI workflows.",
      "link": "Visit inGitDB"
    },
    {
      "name": "DALgo",
      "badge": "DataTug ecosystem",
      "role": "A database abstraction layer for Go. DataTug uses DALgo to work with heterogeneous databases through a shared interface; access behavior depends on the configured source and policy.",
      "link": "Visit DALgo"
    },
    {
      "name": "SpecScore",
      "badge": "DataTug ecosystem",
      "role": "A specification and linting methodology used in the wider engineering ecosystem to make requirements and implementation traceable.",
      "link": "Visit SpecScore"
    }
  ],
  "ecosystemAlt": "Illustration of connected data paths across a harbour",
  "ecosystemCaption": "Connected data paths · Illustration",
  "dependencies": "View the open-source dependencies list",
  "wider": "Also in the wider ecosystem: MeaningGraph (including the ModelSpec format), OpenVaultDB, UIBubbles, and Incidentius.",
  "ctaKicker": "START WHERE YOU ARE",
  "ctaTitle": "Bring one data question.",
  "ctaLede": "Install the CLI, explore the docs, or open the browser workspace. Choose a path and see the current capability status as you go.",
  "openApp": "Open DataTug.app",
  "exploreDocs": "Explore documentation",
  "cliOptions": "CLI install options",
  "quickInstall": "QUICK INSTALL · macOS & Linux",
  "copy": "Copy",
  "copyLabel": "Copy the macOS and Linux CLI install command",
  "windows": "Windows PowerShell:",
  "copied": "Copied",
  "copyFeedback": "Install command copied.",
  "copyFailed": "Copy failed",
  "clipboardFailed": "Clipboard access was blocked. Select and copy the command above."
};

export const powerfulCopy: PowerfulCopy = {
  "eyebrow": "Powerful commands",
  "title": "Five commands worth knowing",
  "lede": "These are in the binary today. Each one below was run on public sample data, and the output shown is what the command printed.",
  "more": "Read the page",
  "cards": {
    "compare": {
      "title": "datatug compare",
      "text": "Compare two copies of a database: schema changes first, then every row, table by table. Prints counts and the exact fields that differ, or the same as JSON."
    },
    "copy": {
      "title": "datatug db copy / db export",
      "text": "Copy tables between databases, or export a database to plain files you can commit to Git. Today they back up, restore and move tables without date columns, and the page lists what else to know first."
    },
    "queryRun": {
      "title": "datatug query run",
      "text": "Run a query against a database URL and get the rows as JSON, JSONL, CSV or YAML on stdout. Access policies apply unless you turn them off."
    },
    "scanShow": {
      "title": "datatug scan and show",
      "text": "Scan a database into a DataTug project, then print its schemas, tables and columns as stable text or JSON that an agent can read."
    },
    "skills": {
      "title": "Agent skills",
      "text": "The DataTug plugin gives an AI coding agent skills for the CLI. Six work today (install, init, projects, scan, validate, serve); datasets, queries and the query builder are in the plugin but not usable yet. Compare, copy, export, query run and show have no skill.",
      "link": "See the skills"
    }
  },
  "queryRunLabel": "Example: the rows of one table as JSON (the $key field is an internal record id the command prints on every row)",
  "checked": "Checked with datatug {version} on {date}."
};

export const comparePageCopy: CommandPageCopy = {
  "title": "datatug compare",
  "description": "Compare two databases at the schema and at every row with datatug compare: counts, the exact fields that differ, and JSON for agents. Real output on sample data.",
  "eyebrow": "Apps / CLI / compare",
  "headline": "Find out exactly what differs between two databases.",
  "lede": "datatug compare reads the schema and every row of two copies of a database and tells you what was added, removed or changed. People read the text. Agents and scripts read the JSON.",
  "problemTitle": "The problem it solves",
  "problem": [
    "You restored a backup, ran a migration, or copied data between environments, and you need proof that the copy matches, not a row count.",
    "A test or staging database has drifted from the reference, and you need to know which tables and which fields, not just that something is different.",
    "You want an agent to answer \"what changed?\" from facts. The comparison reads every row of every table and reports schema changes first, so the answer does not depend on a sample."
  ],
  "exampleTitle": "A real run",
  "exampleIntro": "Two SQLite copies of the public Northwind sample database. The right copy has four seeded differences: two prices changed, one category added, one shipper deleted, and one column added to Regions.",
  "steps": {
    "setup": {
      "label": "1. Make two copies and seed the differences",
      "text": "Needs git, curl, sqlite3 and the datatug CLI. The demo project supplies the environment and the database name the command needs."
    },
    "run": {
      "label": "2. Compare them",
      "text": "The environment is dev on both sides; --left-source and --right-source bind each side to a database URL held in an environment variable, so no connection string appears in the command line.",
      "outputLabel": "Output, complete"
    }
  },
  "agentsTitle": "For agents and scripts",
  "agentsText": "Add --json and the same comparison comes back as one JSON document: a summary, the schema changes, and one entry per table with its counts and, with --details, the records that differ.",
  "agentSteps": {
    "json": {
      "label": "Ask for JSON and read what you need",
      "outputLabel": "Output, complete"
    }
  },
  "agentNotes": [
    "The exit status is 0 whether or not the databases differ (checked with this run and with an identical pair). To gate a pipeline, read summary from the JSON and fail yourself when added, removed or changed is not zero.",
    "--details only limits how many example records are printed or returned (--limit, default 100). Every row is still compared.",
    "There is no DataTug skill for compare yet, so an AI coding agent runs the command in a shell. A skill is a follow-up."
  ],
  "limitsTitle": "What this page does not claim",
  "limitsIntro": "The example is SQLite against SQLite, and that is all this page ran.",
  "limits": [
    "The command reads two databases that a DataTug project declares for its environments, and you bind each side with --left-source and --right-source. It does not take two bare database URLs.",
    "Dates are strict. Northwind stores dates such as 1968-12-08 (Employees.BirthDate), and compare reads them. The Chinook sample stores 1962-02-18 00:00:00 in its DATETIME columns, and compare stops with \"unsupported temporal value string\" on Employee.BirthDate (datatug 0.78.0).",
    "A separate check of SQLite against PostgreSQL copies of the demo databases (datatug 0.78.0, DATATUG_PREVIEW_POSTGRES=1, --right-schema) is not part of this page and found, as current limitations: compare refused the Chinook, Northwind and AdventureWorks copies as shipped with \"shared columns have incompatible DALgo types\" (date or datetime against text, DECIMAL_TEXT against numeric); it reported \"foreign keys differ\" on tables whose keys match (from that separate check; comparing identical Chinook copies PostgreSQL against PostgreSQL showed no foreign-key differences); it exited 0 on differences; and, against the hosted PostgreSQL copies, it took about 9 to 20 seconds on the small databases and about 65 to 96 seconds on AdventureWorks.",
    "The help also lists BigQuery sources, table and key mappings for renamed tables, and keyless tables. None of that was run for this page, so none of it is promised here.",
    "Those timings are against hosted PostgreSQL copies, so they are mostly network time, not compare speed (a refusal takes about 0.1 s locally). Nothing is claimed about speed or scale.",
    "A column that exists on only one side is reported once as a schema change and then also as a changed value on every row, as the Regions lines above show (null to null)."
  ],
  "startTitle": "Try it",
  "startText": "Install the CLI, then run the commands above. For every flag run datatug compare -h; the CLI reference has the same list.",
  "docsLabel": "CLI reference: datatug compare",
  "back": "Back to the CLI page",
  "skillsNote": "Using an AI coding agent? The skills page lists what the DataTug plugin covers.",
  "skillsLink": "Skills",
  "checked": "Run with datatug {version} on {date}, on public sample data only.",
  "pathNote": "Paths in the recorded output are shown as /work, the folder the run was made in. Nothing else was edited.",
  "helpHint": "datatug compare -h"
};

export const backupPageCopy: CommandPageCopy = {
  "title": "Copy and export databases",
  "description": "Copy tables between databases with datatug db copy, export a database to Git-friendly files with datatug db export, and prove the copy with datatug compare. Works today for tables without date columns. Real output on sample data.",
  "eyebrow": "Apps / CLI / db copy and db export",
  "headline": "Back up, restore and move tables without date columns, then prove the copy.",
  "lede": "datatug db copy copies tables from one database to another. datatug db export writes a database as plain files you can keep in Git. Run datatug compare afterwards and the check does not depend on trust. Today this is dependable for tables without date columns; the limits are listed below the example.",
  "problemTitle": "The problem they solve",
  "problem": [
    "Backup and restore: keep a copy of a database as readable files in Git, and load it back into a database when you need it.",
    "Migrate or deploy: move tables from one environment to another, all of them or a chosen part, without writing a script for each table.",
    "Trust: after any copy, compare the result with the source row by row instead of counting rows."
  ],
  "exampleTitle": "A real round trip",
  "exampleIntro": "Start from the public Northwind sample database, copy it into a second SQLite file, export it to inGitDB files, restore from those files into a third file, and compare each result with the source.",
  "steps": {
    "setup": {
      "label": "1. A working copy of the sample",
      "text": "This drops the views and the four tables that have date columns or reference them. Dates are the first limit listed below."
    },
    "backup": {
      "label": "2. Copy it to another database",
      "text": "The target SQLite file has to exist before db copy runs; an empty file made by sqlite3 is enough.",
      "outputLabel": "Output"
    },
    "verify": {
      "label": "3. Check the copy with compare",
      "text": "Every row matches. The three schema lines are real: the copy does not carry foreign keys, and compare reports exactly that.",
      "outputLabel": "Output, complete"
    },
    "export": {
      "label": "4. Export to files you can commit",
      "text": "One records file per table, in a folder that does not exist yet; the folder appears only after every table has been written.",
      "outputLabel": "Output (the {n} timestamped log lines that the export prints first are left out)"
    },
    "restore": {
      "label": "5. Restore from those files and compare again",
      "text": "The restored file compares the same as the copy in step 3: 267 unchanged, nothing added, removed or changed.",
      "outputLabel": "Output, complete"
    },
    "partial": {
      "label": "6. Copy part of a database",
      "text": "Choose tables with --include or --exclude and rows with --where. The first run succeeds.",
      "outputLabel": "Output"
    },
    "again": {
      "label": "7. Run the same copy again",
      "text": "The target table already holds those rows, so the command refuses and exits 1 unless you pass --overwrite=recreate or --overwrite=reload.",
      "outputLabel": "Output (exit status 1)"
    }
  },
  "agentsTitle": "For agents and scripts",
  "agentsText": "Both commands take plain flags and print progress and errors to stderr; there is no --json on them today. For a machine-readable verdict, finish with datatug compare --json and read its summary, as the compare page shows.",
  "agentSteps": {},
  "agentNotes": [
    "Errors exit non-zero: 1 in the refusal above, and 4 in the date and missing-file cases listed under the limits below; a successful copy exits 0.",
    "--progress prints a line per table on stderr while copying.",
    "There is no DataTug skill for db copy or db export yet."
  ],
  "limitsTitle": "Know these limits first",
  "limitsIntro": "Checked with datatug 0.78.0. These are real findings from the runs on this page, not guesses.",
  "limits": [
    "Tables only. Views are not copied, and foreign keys are not carried to the copy (compare reports them as schema differences).",
    "Dates are not safe yet. Copying SQLite to SQLite rewrote date text such as 1968-12-08 as \"1968-12-08 00:00:00 +0000 UTC\" and exited 0, and compare then refused to read the copy (\"unsupported temporal value string\"). That is why the example drops Employees and Orders.",
    "The target SQLite file must already exist. If it does not, the error says \"source file does not exist\" and suggests running datatug demo, which is not the fix; create an empty file, as step 2 does.",
    "db export checks foreign keys and stops, writing nothing, when a table they point to is missing.",
    "The example moves SQLite and inGitDB data. The help lists PostgreSQL and BigQuery targets; none was run for this page, so none is promised.",
    "No speed or size figures are given; none were measured for publication."
  ],
  "startTitle": "Try it",
  "startText": "Install the CLI, then run the commands above in an empty folder. For every flag run datatug db copy -h and datatug db export -h.",
  "docsLabel": "CLI reference: datatug db",
  "back": "Back to the CLI page",
  "skillsNote": "Using an AI coding agent? The skills page lists what the DataTug plugin covers.",
  "skillsLink": "Skills",
  "checked": "Run with datatug {version} on {date}, on public sample data only.",
  "pathNote": "Paths in the recorded output are shown as /work, the folder the run was made in. The only other edit is the one named at step 4.",
  "helpHint": "datatug db copy -h"
};
