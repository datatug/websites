/**
 * English pain-point editorial copy. The words are the reviewed draft: the hub, eight articles,
 * and nothing added to the claims. Navigation (the hub link, the next article) is added by the pages.
 */
export const PAIN_POINTS_PUBLISHED = '2026-10-27';

/** The four home-page cards, in the order the promo lists them. Not the hub order. */
export const PROMO_SLUGS = [
  'ungoverned-agent-database-access',
  'ai-without-business-context',
  'text-to-sql-you-cannot-trust',
  'reconciling-exports-by-hand',
] as const;

export const HUB = {
  "seoTitle": "Pain points of data tools — DataTug",
  "title": "Pain points of traditional data tools",
  "description": "Pain points of traditional data tools: an agent with a database password, text to SQL you cannot check, and exports you reconcile by hand. Eight short accounts.",
  "intro": [
    "Pain points of traditional data tools are the jobs the tool leaves with a person. An export disagrees with the other export, a generated query fails [text to SQL accuracy](/en/pain-points/text-to-sql-you-cannot-trust/), an agent holds a database password, or each engine has its own client. This page is one short account of eight pains that show up often, and that DataTug's current product can actually help with. Read the problem first. The product is the last line, and each heading opens a longer article."
  ]
} as const;

export interface PainSection {
  id: string;
  heading: string;
  paragraphs: readonly string[];
}

export interface PainArticle {
  slug: string;
  title: string;
  description: string;
  /** Visible first paragraph when it must be longer than the meta description. */
  lede?: string;
  hub: readonly string[];
  opening: readonly string[];
  sections: readonly PainSection[];
}

export const ARTICLES: readonly PainArticle[] = [
  {
    "slug": "ungoverned-agent-database-access",
    "title": "Safe AI agent database access",
    "description": "Safe AI agent database access, including Claude Code database access, still depends on the role you attach. A password in the prompt is not a control.",
    "opening": [
      "Safe AI agent database access means an assistant can ask a question without a password pasted into the prompt, and without a login that writes unless a person chooses that. Claude Code database access, through a skills plugin or an MCP (Model Context Protocol) server, still uses the database role you attach. A large language model (LLM) does not supply that control.",
      "A support engineer is stuck on one order. The status says packed, the customer says it never shipped, and the person who knows the schema is in another meeting. The engineer points a coding agent at the production database and asks why the order is stuck. The setup box wants a connection string. Pasting it is the fastest way to get an answer, so the string goes into the chat.",
      "The agent finds the row. Then it \"fixes\" the status with an update, because the question was phrased as a problem to solve and the login it was given can write. The engineer who pasted the string does not own the orders table. The payments team does. By the afternoon, nobody can list the statements that ran. The transcript has the password in it, and so does whatever log the model provider keeps.",
      "That is the pain. An assistant that can query a database can also be the thing that changes a record. The person who connected it is often not the person who owns the data. A password that lives in the prompt is a credential the assistant keeps. The useful question is which control still lets the assistant do the job."
    ],
    "sections": [
      {
        "id": "what-you-are-actually-handing-over",
        "heading": "What you are actually handing over",
        "paragraphs": [
          "A database login is a bundle of rights, not a search box. If the string belongs to the application user, the agent inherits every grant that user has: the tables the app writes, the migrations role someone added during an incident, the right to read a column the support staff are not supposed to see. The chat interface hides that bundle behind a single field labeled connection.",
          "Two different problems get mixed together because they happen in the same paste.",
          "The first is authority. Who is allowed to ask, and who is allowed to change a row? Those are different jobs. A question about a stuck order needs a select. Repairing the row is a decision a person makes after reading the row, with a login that is allowed to write, and with the statement visible before it runs.",
          "The second is custody of the secret. A password in a prompt is no longer in the secret store. It is in a session other people may open, and in a request that left the building. Rotating it means finding every place it was pasted."
        ]
      },
      {
        "id": "why-the-usual-tools-do-not-supply-that-control",
        "heading": "Why the usual tools do not supply that control",
        "paragraphs": [
          "A SQL client keeps the human in the loop because the human is the one typing. The login can still be too powerful, and people do paste production passwords into desktop tools. The difference is that an update is a statement the person chose to run, in a window they can scroll. An agent chooses the next statement from a goal. The window, if there is one, shows it after the fact, or not at all.",
          "A BI tool usually avoids this pain by never offering a write. That limit is also why it cannot answer today's stuck order. The dashboard was built last quarter. Exporting it to a spreadsheet drops the live credential and the live row together. The file is stale by the time it is attached to the ticket, and the password problem has been replaced with a copy of the data in someone's inbox.",
          "A text-to-SQL chat wired to one database is the tool that looks like the fix. It takes a sentence and runs SQL. In practice the setup is still a connection string, often the same application user, often pasted into a config the chat can read. The product answers. It does not, as a class, hand you a separate read-only role, a statement log, and a place for the secret that is outside the prompt. If it runs with the rights it was given, an update is a successful query. Whether you can read the statement before that happens is [text to SQL accuracy](/en/pain-points/text-to-sql-you-cannot-trust/). The SQL client assumes a careful person. The BI tool assumes a question someone already modeled. The spreadsheet assumes yesterday's extract is enough. The chat assumes the connection you supplied is the control."
        ]
      },
      {
        "id": "what-to-put-in-place-before-the-agent-runs",
        "heading": "What to put in place before the agent runs",
        "paragraphs": [
          "You can do this with the database you already have. None of it requires a new product.",
          "Create a role whose only job is questions. Grant select on the schemas those questions need, and stop there. No insert, no update, no delete, no right to change grants, no ownership of the application role. Name the role after the job (`agent_read` is enough) so a later audit can see it. The PostgreSQL and MySQL statements are [read-only database access for AI agents](/en/learn/ai/read-only-database-access-for-ai-agents/).",
          "Keep the password out of the prompt. Put it in an environment variable, a local file the process reads, or the secret store you already use for the app. If the only setup the tool offers is a text box, do not paste the production URI into it. Point the tool at a read replica or a restored copy when you have one, and use production when the question is actually about production.",
          "Give the role to a person, not to a shared admin login several teams know. A named role can be revoked without locking the application out.",
          "Log the statements. If you cannot list what the agent ran, you do not yet have a control. The database's own statement log, or the proxy you already run in front of it, is the list. Read it once on a quiet day so you know where it is.",
          "Treat writes as a second step. When a row really does need to change, a person reads the statement and runs it with a login that is allowed to write. Handing the agent both roles because the second login was annoying is how the first bad update happens. If a tool cannot show you the statement before a write, it is the wrong tool for the write.",
          "Start on a copy when the question allows it. A restored snapshot answers \"what did this order look like?\" without the right to change what the customer sees now. A bad select is a wrong number. A bad update is a wrong table."
        ]
      },
      {
        "id": "where-datatug-fits",
        "heading": "Where DataTug fits",
        "paragraphs": [
          "DataTug is one way to put the question on the sources the project opens. The surfaces datatug.app lists as available are the web app, AI chat, the terminal UI and CLI, the Claude Code skills plugin, and an MCP server. The sources marked as working today are SQLite, PostgreSQL, MySQL, Oracle, SQL Server, BigQuery, inGitDB, and REST APIs.",
          "The question stays on those sources, through a surface an agent can call or a person can type into. The read-only role, where the password lives, and the statement log are still yours to set on the database. The public page does not say the agent is unable to modify rows. If the login you attach can write, the control is still the login.",
          "Personal and public projects are free. The [demo](https://datatug.app/demo/start) needs no account if you want to look before you point anything at your own database. When you connect an agent, the [skills plugin](https://datatug.ai/skills/) and the [MCP setup](https://datatug.io/en/docs/integrations/mcp/) are the doors the site already documents. The [database MCP server](/en/features/mcp-server/) page is the local setup for that server: the daemon keeps the connection and the policies, and the tools run saved SQL or saved TugQL instead of a connection string in the prompt. The only project write is a label proposal the owner confirms or dismisses. It does not write database rows. Set the database role first."
        ]
      }
    ],
    "hub": [
      "An assistant that can query a database can also be the thing that changes a record. The person who connected it is often not the person who owns the data, and a password that lives in the prompt is a credential the assistant keeps. The open question is which control still lets the assistant do the job.",
      "DataTug helps by giving that agent the Claude Code skills plugin or the MCP server, and by keeping the question in AI chat over the sources the project opens."
    ]
  },
  {
    "slug": "ai-without-business-context",
    "title": "The model does not know what \"customer\" means",
    "description": "An assistant that only sees tables will pick a meaning for customer. The number looks confident, and the model does not arrive knowing which definition you use.",
    "opening": [
      "Someone asks a plain question: how many customers did we add in September? The warehouse has four tables that could answer it. `users` is a login. `accounts` is the company that pays. `billing_contacts` is a person on an invoice. `crm_people` is whoever sales typed in this quarter. All four have a date column, and three of them have \"customer\" somewhere in a comment or a foreign key.",
      "The assistant picks `users.created_at`, counts the rows, and returns a number with a short explanation of the SQL. The number is arithmetically right and commercially wrong. Product wanted people who signed up. Finance wanted accounts with a paid invoice. Sales wanted companies that have an open opportunity. The answer does not say which of those it chose. The wrong definition is invisible inside a confident sentence.",
      "That is the hard part of using AI on business data. The model does not arrive knowing what \"customer\" means in your company. It knows what the word means in general, and it can see column names. It will pick a likely one."
    ],
    "sections": [
      {
        "id": "the-definition-is-the-missing-input",
        "heading": "The definition is the missing input",
        "paragraphs": [
          "A schema tells you the shape. `users.id` is an integer, `accounts.id` is an integer, and `invoices.account_id` points at accounts. Nothing in that shape says which row a \"customer\" is when the board asks for a count. The meaning lives in the way finance closes the month, in a footnote on a slide, or in the head of the person who built the first dashboard. An assistant that only sees tables does not see any of those.",
          "The failure mode is quiet. A query that joins the wrong table often errors, and someone notices. A query that counts the wrong entity returns a tidy integer. People forward tidy integers. By the time the argument starts, the original question has been forgotten and two teams are defending two counts.",
          "The same collision happens with \"order\" (placed, paid, shipped, or returned), \"active\" (logged in, billed, or not cancelled), and \"last month\" (calendar, fiscal, or trailing thirty days). The model will choose. It will not show the choices it discarded unless you read the query. That reading is [text to SQL accuracy](/en/pain-points/text-to-sql-you-cannot-trust/). A larger model can be fluent about invoices and still not know that a billing contact is never the customer you count."
        ]
      },
      {
        "id": "why-the-usual-tools-leave-the-meaning-on-the-floor",
        "heading": "Why the usual tools leave the meaning on the floor",
        "paragraphs": [
          "A SQL client will run the right query once you know which table is the customer. It will not store the sentence that says so, and it will not stop the next person from counting `users` because that table is first in the sidebar. The knowledge stays with the person who already had it.",
          "A BI tool can hold a measure called Customers, and a good semantic model is exactly this sentence made queryable. Many teams do not have that model. They have a workbook per analyst. Each workbook picks a column. The names match. The filters do not. When an assistant is pointed at the warehouse instead of at the model, it never sees the measure. It sees the tables the measure was supposed to hide.",
          "A spreadsheet makes the column header do the job of a definition. \"New customers\" in row 1 is whatever was pasted underneath. Next month someone pastes users because the export was easier to pull. The header stays. Excel will not argue.",
          "A text-to-SQL chat on one database is fluent and under-informed. It reads names. `customer_id` looks like the answer even when your company uses `account_id` for the paying relationship and `customer_id` for a legacy import that nobody has dropped. The chat has no place, unless you built one, to read \"for revenue questions, customer means an account with a paid invoice.\" If that sentence exists only in a wiki the assistant was not given, the assistant will answer without it and sound finished. A client runs SQL. A chart shows a measure someone already defined. A sheet calculates a range. None of those tools are required to know what your company means by customer."
        ]
      },
      {
        "id": "write-the-sentence-down-then-make-the-assistant-use-it",
        "heading": "Write the sentence down, then make the assistant use it",
        "paragraphs": [
          "Pick the ten words that cause arguments. Customer, order, active, revenue, churn, and the date you mean by \"last month\" are enough to start. For each one, write a sentence a new teammate can apply:",
          "Customer, for a revenue question, means a row in `accounts` with at least one paid invoice. A user is a login. A billing contact is a person named on the invoice and is not a customer count.",
          "Put the grain in the same sentence. One row per account, not per user and not per contact. Say which date decides \"added in September\": the invoice's paid date, the account's created date, or the first paid invoice's date. Those are three different counts, and all three are defensible until you pick one.",
          "Keep the sentence next to the schema, in a file the team already opens. A markdown file beside the migrations is a fine place. A wiki page nobody links from the repo will lose. When you ask an assistant, put the sentence in the question: \"Count accounts with a paid invoice in September. Do not count users.\" The sentence in the question is the check you can see.",
          "[MeaningGraph](https://meaninggraph.io) is an open registry for shared data definitions. People keep them in a Git repository, reuse a definition another project already wrote, and contribute a change the same way they contribute code. A \"customer\" that your whole company agrees on can live there as a meaning with a source revision, so the next project does not invent a fourth one. That registry is useful on its own. datatug.app's knowledge-graph page marks the DataTug integration with MeaningGraph as planned, so do not treat a definition on meaninggraph.io as something DataTug already reads for you. Write it, point the assistant at it, and read the query.",
          "When two people disagree, compare the sentences before the numbers. Most of the time the tables are fine and the word was doing two jobs."
        ]
      },
      {
        "id": "where-datatug-fits",
        "heading": "Where DataTug fits",
        "paragraphs": [
          "DataTug does not add a business glossary on the page the product shows today. What it does show is the path from the question to the evidence. In AI chat it plans the query, runs it, and shows the query and the rows behind the answer, on the databases and REST APIs the project opens. The sources marked as working today are SQLite, PostgreSQL, MySQL, Oracle, SQL Server, BigQuery, inGitDB, and REST APIs. You can do that from the web app, the terminal UI and CLI, or the chat.",
          "That is enough to catch the September mistake, if you look. The planned query names `users` or it names `accounts`. The rows are logins or they are paid accounts. You still have to know which one you meant. The sentence you wrote is how you know. The product shows you what it used.",
          "If you want to see that pattern before you connect your own data, the [demo](https://datatug.app/demo/start) opens without an account. Personal and public projects are free. Bring the definition of customer with you. The model still will not arrive with it."
        ]
      }
    ],
    "hub": [
      "An assistant that only sees tables will pick a meaning for \"customer\" from whichever column looks likely. The answer comes back confident, and the wrong definition is invisible inside it. Teaching that meaning is the hard part of using AI on business data, and the model does not arrive with it.",
      "DataTug helps by planning the question in AI chat and showing the query and the rows behind the answer."
    ]
  },
  {
    "slug": "unknown-schema-change-impact",
    "title": "A renamed column, and no list of what breaks",
    "description": "A renamed column breaks the reports and jobs that still use the old name. What you can list before you merge, and what no single catalog will list for you.",
    "opening": [
      "The column has been wrong for a year. `orders.customer_id` stores an account id, and every new hire trips on it. Someone renames it to `orders.account_id` in PostgreSQL, updates the application, and merges on Thursday. The migration succeeds. The app starts. The person who renamed the column goes to lunch.",
      "The nightly job still says `customer_id`. So does a Metabase question finance runs on Monday, a notebook a teammate saved in March, and a view in the reporting schema that nobody remembered because it lives in a different repository. Each one fails on its own schedule. The first page arrives Friday night. The second arrives when finance opens the question. There is no list of them. There is a memory, and the memory was incomplete.",
      "The worry is not the rename. The worry is the unknown reach of it. Reports, jobs, and other teams were reading the old name. Teams describe the workaround as a standing job: before you change a column, walk the building. That job does not scale, and it does not survive the person who holds the map leaving."
    ],
    "sections": [
      {
        "id": "what-a-database-will-and-will-not-tell-you",
        "heading": "What a database will and will not tell you",
        "paragraphs": [
          "The database knows the column's name, type, and the foreign keys that were declared. After the migration it knows the new name. It does not know about the question saved in a BI tool, the script in a cron on a box somebody else administers, or the spreadsheet that has the old name in a header because it was exported in June. Those consumers are outside the catalog.",
          "Declared foreign keys help for consumers inside the same database, and only if people actually declared them. A string copy of the id in another system is invisible. An ORM that selects `*` and then reads a property by name fails in the application, not in the migration. The migration's success is a statement about the database. It is not a statement about everyone who had the old name written down.",
          "So the fear is rational. A renamed or dropped column does not stay inside one table. The blast radius is the set of readers, and that set is not a query you can run against one catalog unless you have already collected the readers into one place. Most teams have not."
        ]
      },
      {
        "id": "why-the-usual-tools-stop-at-the-current-shape",
        "heading": "Why the usual tools stop at the current shape",
        "paragraphs": [
          "A SQL client is good at the current shape of one connection. You can list columns, and you can see that `customer_id` is gone. You cannot ask it who still selects the old name, because those selects are not in this database. Open a second client for the reporting server and you have a second current shape. You still do not have the notebook.",
          "A BI tool knows the questions saved inside it. That is a real list, and it is worth exporting before you merge. It is a list of that tool. The job in the other scheduler, the dbt model in another repo, and the partner query someone runs by hand are absent. Teams get hurt when they treat the BI dependency list as the whole list.",
          "An export to Excel freezes the old header. It does not break when the column is renamed. It breaks later, when someone refreshes it, or it never breaks and keeps publishing the old extract. Silence is not safety. The file has left the system that would have errored.",
          "A text-to-SQL chat pointed at one database learns the new name the next time it reads the catalog. That protects the next chat. It does nothing for the saved SQL that already contains the old name, and it does not produce the list of those statements. Asking the chat \"what will this rename break?\" gets you a guess from whatever context you pasted in. A guess is not a list you can trust.",
          "The tools show you the schema they are connected to, at the moment you look. Impact is a question about other systems at other times. Those are different questions."
        ]
      },
      {
        "id": "a-list-you-write-is-better-than-a-list-you-imagine",
        "heading": "A list you write is better than a list you imagine",
        "paragraphs": [
          "Search before you rename. Search the application repo, the transformations repo, the scheduler, and the BI tool's question list. Include the old name in quotes. Write down what you found, including the places you could not search. An incomplete list on a page is something the next person can extend. A feeling that you checked is not.",
          "Prefer expand, then contract, when the column is read by anything you do not fully control. Add `account_id`, write both, move the readers you found, then drop `customer_id` in a later migration. A single-step rename is the version with the widest blast, because every missed reader fails at once. Two steps cost a migration. They also give you a week when both names work.",
          "Put the old name in the migration message and in the pull request. The next failure will be searched by someone who was not in the review. They will search for `customer_id`. If that string exists only in the deleted line of a diff, they may not find the change.",
          "If the list is thin and the column is on the path of a nightly job, do the change when a person can watch the job. Thursday night is a choice. It is a worse choice when you already know the list is incomplete.",
          "A data contract is a different piece of work. It is a written promise about a column — name, type, meaning, who is allowed to change it — and a check that fails when a change breaks the promise. Browsing a catalog does not enforce that promise, and it does not compute the upstream and downstream graph for you. If you want the contract, write the promise and run the check. Do not expect a schema browser to have done it quietly."
        ]
      },
      {
        "id": "where-datatug-fits",
        "heading": "Where DataTug fits",
        "paragraphs": [
          "DataTug shows the current schema in the web app, the CLI and terminal UI, and AI chat, for the sources the project opens. The ones marked as working today are SQLite, PostgreSQL, MySQL, Oracle, SQL Server, BigQuery, inGitDB, and REST APIs. Tables and columns from those sources sit in one project, so the name you are about to change is something you can look up without opening a different client per engine.",
          "That is the part the product shows. It is not an impact list, and it is not a data contract. DataTug does not enforce contracts, and it does not compute who is upstream or downstream of a column. After you look up `customer_id` in the project, the search across repos and the expand-then-contract migration are still yours.",
          "When the schema you need to inspect is one of those sources, open it in [datatug.app](https://datatug.app/home) or from the [CLI](https://datatug.io/install/). Personal and public projects are free. Use the project as the place you look. Keep the list of readers in the pull request, where a schema browser cannot put it."
        ]
      }
    ],
    "hub": [
      "A renamed or dropped column does not stay inside one table. Reports, jobs, and other teams were reading the old name, and there is no list of them you can trust from memory. The worry is constant, and teams describe the workaround as a standing job.",
      "DataTug helps by showing the current schema in one project, in the web app, the CLI and terminal UI, and AI chat. The list of what will break is still yours to make."
    ]
  },
  {
    "slug": "reconciling-exports-by-hand",
    "title": "Reconcile two CSV exports",
    "description": "Reconcile two CSV exports and compare data between two systems by the key, before the totals. A space or a capital letter can break a match by hand.",
    "opening": [
      "Reconcile two CSV (comma-separated values) exports when two systems report the same fact and the totals do not match. Compare data between two systems on the key before you argue about the numbers. A space or a different capital letter is enough to break a weekly match done by hand.",
      "Every Monday a retail team pulls two files. The shop system exports units sold. The warehouse system exports units that left the shelf. Both files are \"the week's products.\" The totals disagree. Someone opens a spreadsheet and lines the rows up with a lookup on the product name.",
      "Most rows match. The ones that matter do not. \"Mint tea 20 bags\" in the shop file and \"Mint Tea 20 Bags \" in the warehouse file are different keys. A trailing space and a capital letter drop the row. The person doing the match fixes a handful by hand, eyeballs the rest, and sends a number on Wednesday afternoon. Next Monday the files arrive again, the formulas are half broken, and the match starts over.",
      "The argument, until the unmatched rows are listed, is about which file is right. Often neither total is wrong. They are totals of two different sets, joined on a key that is not a key."
    ],
    "sections": [
      {
        "id": "the-key-is-the-whole-problem",
        "heading": "The key is the whole problem",
        "paragraphs": [
          "Two systems can export the same fact and still not share an identifier. The shop thinks in the name printed on the shelf. The warehouse thinks in the name on the purchase order, typed by a different person, in a different case, with a different habit about spaces. A human can see that those are one product. A lookup cannot, because a lookup compares characters.",
          "Once the key fails, every downstream symptom appears. The totals diverge. A product looks like it sold and was never stocked, or was stocked and never sold. Someone adds a manual override column that works for this week and is wrong next week, when the same product is spelled a third way. The match finishes late because the failures show up one row at a time, and next week remembers the override only if it was left in the sheet. The two systems never agreed on an id. The weekly process papers over that with a display name."
        ]
      },
      {
        "id": "why-each-usual-tool-gets-you-as-far-as-one-file",
        "heading": "Why each usual tool gets you as far as one file",
        "paragraphs": [
          "Excel, and the lookup functions in it, do exactly what they claim. They match equal keys. They do not know that a trailing space is insignificant, unless you add a column that trims and case-folds, and then you have to remember to match on that column rather than on the original. Teams skip the extra column because the raw name \"usually\" matches. The usual rows are not the ones that change the total.",
          "A BI tool can model both sources, clean the key once, and refresh, after someone has loaded both feeds. The weekly pain exists because the files arrive and the person under time pressure opens them. The model, if it was started, is the project that did not get finished. The sheet cannot be postponed, so the sheet wins every Monday.",
          "Two SQL clients are two grids. You can export each and you are back in the sheet. You cannot join them in either client, because each client is attached to one engine. The copy drops the types, the original spacing, and any id you forgot to select.",
          "A text-to-SQL chat on one database can tidy one of the exports. It cannot see the other file. Ask it why the totals disagree and it will explain the table it can see. The other total is not in the prompt unless you pasted it, and a pasted total without the rows is not something you can match.",
          "The tools are each competent at one side of the join. The pain is the join."
        ]
      },
      {
        "id": "make-the-key-boring-and-keep-the-rows-that-fail",
        "heading": "Make the key boring, and keep the rows that fail",
        "paragraphs": [
          "Match on a stable id if one exists in both systems. A SKU, a barcode, a product id the shop already stores and the warehouse already receives. If the id is in the database and missing from the export, add it to the export. Matching on names because the export was convenient is how the space wins.",
          "If no shared id exists, make one. A single column you maintain, product by product, is a better key than the display name. It is a small table. It is allowed to grow slowly. Next week's match uses it. The display name stays on the row so a person can check, and it stops being the key.",
          "Normalize before you match, and keep the original beside the normalized form. Trim, collapse repeated spaces, and pick one case. Do it in the sheet or in the query, in a column with a dull name (`name_key`). Match on `name_key`. When a row still fails, you can see the raw strings next to each other and decide whether they are the same product or a real difference. Do not overwrite the raw name. You will need it when the normalization was wrong.",
          "Separate the unmatched rows from the grand totals. The totals are the symptom. The unmatched list is the work. Save the steps so next Monday is a rerun: a query, a notebook, or a sheet that only needs the two new files. If the formulas live in someone's head, the match does not survive a holiday.",
          "Write down which system is authoritative for which fact, in a sentence. The shop count is what was sold. The warehouse count is what left the shelf. They are allowed to differ by theft, by a late scan, by an order that was sold and not yet picked. A difference is then a question with a place to look. It is no longer an emergency about which file \"the business\" believes.",
          "Fuzzy matching on names, the kind that decides \"Mint tea\" and \"Mint Tea\" are the same without an explicit rule, is a product feature you should not pretend you have. A trim and a case-fold are explicit. They are enough for the space and the capital letter. Anything fuzzier belongs in the alias table, where a person can see the pair."
        ]
      },
      {
        "id": "where-datatug-fits",
        "heading": "Where DataTug fits",
        "paragraphs": [
          "DataTug helps when both sources are ones it can open, by putting them in one project and letting you join them in a query or in AI chat. A shop database in PostgreSQL and a warehouse in MySQL is the shape. A SQLite extract and a REST API is another. The sources marked as working today are SQLite, PostgreSQL, MySQL, Oracle, SQL Server, BigQuery, inGitDB, and REST APIs. You run that from the web app, the CLI and terminal UI, or AI chat.",
          "The join still needs a key that matches. The homepage does not show fuzzy name matching, and this article does not claim it. Trim and case-fold in the query, or join on the id you added to both exports. DataTug removes the copy between two clients that cannot see each other. It does not decide that two pretty names are one product.",
          "Open both sources in one project on [datatug.app](https://datatug.app/home) when they are on that list. Personal and public projects are free. Keep the alias table even after the join is easy. The space in the name will be back next Monday if the key is still the label on the shelf.",
          "The SQL for missing rows and changed values is [compare data in two databases](/en/learn/sql/compare-data-in-two-databases/)."
        ]
      }
    ],
    "hub": [
      "Two systems export the same fact and the totals do not match. Someone lines the rows up by hand, and a name that differs by a space or a capital letter breaks the key. The match is finished late in the week, and the next week starts it again.",
      "DataTug helps by opening both sources in one project and joining them in a query or in AI chat. The key still has to match."
    ]
  },
  {
    "slug": "text-to-sql-you-cannot-trust",
    "title": "Text to SQL accuracy",
    "description": "Can you trust AI-generated SQL? Text to SQL accuracy is a checklist to verify AI generated SQL: schema, joins, row counts and a known total before you act.",
    "lede": "Text-to-SQL is turning a question in plain language into a SQL (Structured Query Language) query, usually with an LLM (large language model). Text to SQL accuracy means that query runs and returns the answer the question meant. Artificial intelligence (AI) is the field those models belong to. To verify AI generated SQL is to read the statement and the rows before anyone acts on the number. MCP (Model Context Protocol) is the open standard an agent uses to call tools. The CLI (command-line interface) is the datatug program in a terminal. A project may also open a REST (Representational State Transfer) API (application programming interface). BI (business intelligence) is a chart or dashboard built on a query someone already saved. A statement that runs can still be the wrong answer.",
    "opening": [
      "The question is ordinary: how many open invoices are older than 30 days? A text-to-SQL chat answers 0, in a sentence that reads like a result. Collections almost posts that the queue is clear.",
      "The SQL, when someone finally opens it, is one of three things. It filters on `status = 'Open'` and the column stores `'OPEN'`. It joins invoice lines and counts lines, then the chat paraphrases the count as invoices, and a later filter happens to leave none. Or the role cannot read the table, the database returns an error, and the chat renders that as \"no records found.\" Zero looks like good news. It was never a measurement.",
      "A query written from a sentence is only safe if someone checked it against the real tables, columns, and relationships before anyone acted on it. An access denial that looks like an empty result is worse than a wrong number, because the reader treats silence as a true zero."
    ],
    "sections": [
      {
        "id": "what-checked-has-to-include",
        "heading": "What \"checked\" has to include",
        "paragraphs": [
          "Checking is not a vibe that the sentence looks right. It is four looks at the statement.",
          "The tables. Are they the ones that hold this fact, or a staging copy, a view with a hidden filter, a table of the same name in another schema?",
          "The columns and the values. Does `status` contain the word the model guessed, or a code? Is the date the invoice date, the due date, or the created date of the row? A column that is the wrong kind of customer is a different pain: [the model does not know what customer means](/en/pain-points/ai-without-business-context/).",
          "The relationships. A join from invoices to customers on a column that happens to be named `id` in both tables will run and mean nothing. A join through invoice lines multiplies rows. A count of that join is not a count of invoices. The [JOIN and subquery](/en/learn/sql/joins-vs-subqueries/) lesson is the vocabulary for that multiplication.",
          "The empty set. Zero rows is a result, and it is also what you see when the predicate matches nothing, when you queried the wrong schema, and when the role was denied and the tool swallowed the error. Those are different facts. A tool that collapses them has hidden the one you needed.",
          "None of this requires you to write the SQL yourself. It requires the SQL to be visible, and it requires a person who will look before the number is repeated in a channel where people act on it."
        ]
      },
      {
        "id": "how-generated-sql-goes-wrong",
        "heading": "How generated SQL goes wrong",
        "paragraphs": [
          "A generated query can run and still answer a different question. These text-to-sql issues are the usual LLM SQL errors. They are general, and you can see each one in the statement. No score is required to notice them. Text-to-SQL accuracy fails in these places even when the prose is confident.",
          "Wrong table or wrong column. The model picks a name that looks like the question. `orders` when the fact lives in `invoices`. `created_at` when the question meant `due_date`. `status = 'Open'` when the column stores `OPEN` or a code. A staging table, a view with a hidden filter, or the same table name in another schema will run and mean something else.",
          "Wrong join key or wrong join type. An inner join drops rows that have no match, so a customer with no invoice disappears from a report that was supposed to list customers. A join through line items, or on a column that happens to be named `id` on both sides, multiplies rows. A count of that join is not a count of the parent. The [JOIN and subquery](/en/learn/sql/joins-vs-subqueries/) lesson shows that multiplication, including why DISTINCT can hide the missing condition.",
          "Missing filters. Soft-deleted rows stay in the table when the query forgets a predicate such as `deleted_at is null`. A tenant or company id left off the predicate mixes another customer's rows into the total. A date range left off, or applied to the wrong date column, answers a different period. The question named a slice. The SQL returned a wider set. [WHERE versus HAVING](/en/learn/sql/where-vs-having/) is the difference between a filter on rows and a filter on a total.",
          "Wrong aggregation grain. The question asked for invoices and the query counted invoice lines, or it summed an amount after a join had repeated each invoice once per line. One result row has to mean the thing the question named. [GROUP BY and HAVING](/en/learn/sql/group-by-and-having/#grain) is the lesson on that grain, and on how a join can repeat an amount before the sum.",
          "NULL handling. A comparison with NULL is unknown in SQL, so a predicate such as `status <> 'closed'` drops rows whose status is NULL on engines that follow that rule. `count(column)` skips NULLs. `count(*)` does not. SUM skips NULL inputs and can return NULL when every input is NULL. [COUNT, NULLs and missing groups](/en/learn/sql/group-by-and-having/#nulls) is that part of the same lesson. A filter that looks strict can be a filter that threw the unknown rows away.",
          "Dialect differences. `limit` is not `top` and is not `fetch first`. Date functions, identifier quoting, boolean literals, and `||` versus a concat function are not one language. A statement that is valid on one engine can fail on another, or run with a different meaning. If the chat rewrites the error into a sentence, you have lost the dialect clue. The model is not required to notice that it guessed."
        ]
      },
      {
        "id": "why-the-usual-tools-make-the-check-harder-or-skip-it",
        "heading": "Why the usual tools make the check harder or skip it",
        "paragraphs": [
          "A SQL client shows the statement because you wrote it. You can still join on the wrong key. The advantage is that the text is the thing on screen, and a permission error arrives as an error. The client is a poor guard against a tired person, and it is a good guard against a paraphrase. You see the statement you are about to run.",
          "A BI chart hides the query behind a title. A filter set last quarter, or a measure that counts lines, can produce a confident zero. The check exists if the tool will show the SQL. Many readers never open that panel. A spreadsheet has no catalog at all. The number is a formula over whatever was pasted, and an empty paste looks like a real zero.",
          "Single-database text-to-SQL is where text to SQL accuracy usually fails. It is fluent, and it is willing to answer when the sentence and the catalog disagree. Some products show the SQL. Some show a grid. Some show a sentence and a number, and the statement is behind a disclosure, or gone. An error and an empty set can look similar once a layer has paraphrased both as \"I didn't find any records.\" The reader is no longer looking at the database. They are looking at a summary of a query they did not see.",
          "The failure is not that a model wrote SQL. People write bad SQL too. The failure is shipping the number without the statement, and teaching the reader that silence means zero."
        ]
      },
      {
        "id": "a-check-you-can-do-on-the-next-answer",
        "heading": "A check you can do on the next answer",
        "paragraphs": [
          "Is AI generated SQL correct? Use this checklist on the statement before you repeat the number. Not a sample of the time. The time you are about to send it to someone who will act. Look for the table names, the join keys, the filters, and the expression inside the count.",
          "Read the schema it used. List the tables, columns, and join keys in the SQL, then check those names against the catalog you trust, not against the model's explanation of the catalog. List the distinct values of `status` if the filter is a word the model guessed. A minute of `select distinct` is cheaper than a wrong all-clear. [Find the data you need](/en/features/find-your-data/) is one place to read tables, columns, and relationships for a source the project already opens, and schema browsing there is in preview. The check works in any client that will show the catalog.",
          "Check row counts before and after joins. Count the driving table with the filters applied, then count the joined result. A jump means duplicated rows. A drop on an inner join means missing rows. If the question was invoices and the count is over `invoice_line`, you are not done. Say which change you meant.",
          "Spot-check a few rows against the source. Pick two or three keys from the result and open those rows in the table the query names. The status, the date, and the amount on the row have to match the filter. A grid of plausible numbers is not that check.",
          "Compare against a known total. Use a month you already closed, a customer you can count by hand, or last week's figure under the same definition. If the generated query cannot reproduce a total you already trust, do not trust it on the one you do not know yet.",
          "Say the grain in the question so the model has less room. \"Count invoices, not invoice lines. Open means status in ('OPEN', 'OVERDUE'). Older than 30 days means due_date, not created_at.\" You can still be wrong. You will be wrong in a way you can see.",
          "Treat an empty result as a question, not as an answer. Run the count with the filter removed. If that is also empty, check that you are on the right database and that the role can read the table. A denial and a true zero need different responses. One is a permissions problem. The other is a business fact. If the chat will not tell you which one you got, go to the database's own message, or run the same statement with a role you know can read the table. Do not let a paraphrase settle it.",
          "Save the statement next to the number you sent. When the figure is challenged on Thursday, you can show the text. A number with no statement cannot be defended or corrected. It can only be replaced with another number. When two teams each bring a number, [the same metric with two definitions](/en/pain-points/two-definitions-two-numbers/) is the argument you are about to have.",
          "If you cannot see the statement, do not use the number. Confidence in the prose is not a substitute for the check."
        ]
      },
      {
        "id": "where-datatug-fits",
        "heading": "Where DataTug fits",
        "paragraphs": [
          "DataTug does not score text to SQL accuracy, and it does not claim that a generated statement was checked before it ran. What it puts on screen is schema context and a statement you can read. AI chat is available in the browser and in the terminal. The homepage says DataTug plans the query, runs it across sources, and shows the evidence behind the answer. The chat can propose a join along a foreign key the schema already declares. An assistant inside the query builder is planned, not built, so the builder does not write that SQL for you. Treat the chat's number as unchecked until the statement is visible.",
          "Schema context is the tables, columns, and relationships the project has scanned. The [SQL CLI tool](/en/features/cli/) writes schema metadata with `datatug scan` and prints schemas, tables, and columns with `datatug show`. The terminal UI on that page is a project picker, a schema tree, a query editor, a results pane, and history. That history is the terminal UI's record of what you ran there. It is not a judgment that the statement matched the question. [Find the data you need](/en/features/find-your-data/) is that browse in the web app, and schema browsing there is in preview.",
          "In the [query workspace](/en/features/query-workspace/), Compose shows the SQL in Preview before anything runs, next to the declared relationships under Sources and Related. That preview is the query you composed or saved. If a model wrote the statement, paste or save it there and read the preview before you run it. Preview does not rewrite the statement, and it does not tell you the model was right.",
          "An agent reaches saved SQL through the [database MCP server](/en/features/mcp-server/). The [setup documentation](https://datatug.io/en/docs/integrations/mcp/) asks the agent to inspect the selected query's SQL and declared parameters, describe the tables it uses, and ask for missing parameter values before running that saved query. `datatug_get_query` returns the saved SQL or TugQL. `datatug_describe_table` returns the columns, keys, and allowed relationships. `datatug_run_query` runs that saved query. Saved TugQL runs on SQLite. Parameter values are bound by the database driver. They are not pasted into the SQL text. Those tools do not include a text-to-SQL tool, and arbitrary SQL text is outside the set. A sentence the model just wrote is not a tool result until it is a saved query someone can open. [What is an MCP server](/en/learn/ai/what-is-an-mcp-server/) separates the model from those tools. The [Claude Code skills](https://datatug.ai/skills/) are the other agent door the site documents. They do not add a text-to-SQL tool to that server.",
          "Read-only access, as shipped, is two limits on database rows. The twelve MCP tools do not write database rows. The only project write is `datatug_propose_label`, which can only add a stricter sensitivity label, and the owner confirms or dismisses it. Native SQL stays off until the serving role has `opaqueQuery: true` and the daemon is started with `--allow-opaque-sql`, and that grant does not apply row or column filters. The database login should itself be unable to write. DataTug cannot shrink permissions the database already gave that login. That is the [read-only section](/en/features/mcp-server/#read-only) of the MCP page. [Safe AI agent database access](/en/pain-points/ungoverned-agent-database-access/) is which login those tools use.",
          "The sources marked as working today are SQLite, PostgreSQL, MySQL, Oracle, SQL Server, BigQuery, inGitDB, and REST APIs. The same project opens in the web app and in the terminal. Personal and public projects are free. The public [demo](https://datatug.app/demo/start) needs no account. [Ways to use DataTug](/en/ways-to-use/) is the map of the browser, the terminal, and the agent. The [supported databases](/en/supported-databases/) page is the list, including what is not on it yet. [SQL lessons](/en/learn/sql/) are the joins, the grain, and the filters this checklist asks you to read.",
          "A Chat2DB AI client is one of the tools people open when they want a sentence turned into SQL. [Chat2DB vs DataTug](/en/compare/chat2db/) is that named comparison, including when to pick which.",
          "Showing the statement is the help. An empty grid can still be a denial the chat did not name. If you cannot see the statement, do not use the number."
        ]
      }
    ],
    "hub": [
      "Text to SQL accuracy fails when a query written from a sentence runs and still answers a different question: the wrong table, a join that duplicates or drops rows, a missing filter, or a count at the wrong grain. An access denial that looks like an empty result is worse, because the reader treats silence as a true zero.",
      "DataTug helps you verify AI generated SQL by showing the schema and a saved or composed statement before it runs. The checklist, and the reading, are still yours."
    ]
  },
  {
    "slug": "two-definitions-two-numbers",
    "title": "The same metric, two definitions, two numbers",
    "description": "The same metric, two definitions, two numbers. Point at the query that was used before either figure becomes the one a team treats as the answer.",
    "opening": [
      "The Monday meeting has one line for net revenue last quarter. Growth's slide has one number. Finance's slide has another. Both numbers came from an assistant, and both assistants were asked the same sentence.",
      "Growth's query subtracts discounts and buckets the calendar quarter in UTC. Finance's query subtracts refunds and tax and uses the fiscal quarter in the company's timezone. Neither query is on the slide. The meeting spends its time choosing a number. It does not spend its time on what to do about the quarter.",
      "Until someone can point at the definition that was used, neither figure can be the one the business trusts. \"Net revenue last quarter\" is not one sentence in one place. It is a slogan two teams have filled in differently, and two assistants will fill in differently again the next time they are asked."
    ],
    "sections": [
      {
        "id": "a-metric-is-a-query-with-the-arguments-written-down",
        "heading": "A metric is a query with the arguments written down",
        "paragraphs": [
          "People talk about metrics as if they were facts waiting in the database. Revenue is rows. Net is a decision about which rows to subtract. Last quarter is a decision about which clock and which boundary. The grain is a decision about whether a refund in this quarter reduces this quarter or the quarter of the original invoice.",
          "Leave any of those out and you have two defensible numbers. Growth is not wrong that discounts change what you collected. Finance is not wrong that tax was never yours and that a refund reverses a sale. The database can return both. The business can use only one of them in the meeting, or it can use both and label them. It cannot use both under one unlabeled name.",
          "The same split shows up without any AI. Two dashboards, two analysts, two extracts. Assistants make it faster and more polite. Each one produces a clean answer and does not know the other session exists. The collision moves from a back-and-forth between analysts, which at least surfaces the formula, to a pair of slides that both look finished."
        ]
      },
      {
        "id": "why-the-usual-tools-allow-two-copies-of-one-name",
        "heading": "Why the usual tools allow two copies of one name",
        "paragraphs": [
          "A SQL client has no shared measure. The definition is the last query someone ran. If they save the file, the definition exists for them. The other team does not open that file. They open their own client and write a reasonable query. Both files can be named `net_revenue.sql`. Names do not reconcile.",
          "A BI tool can hold one measure called Net Revenue, and a disciplined team keeps it that way. The tool will also let a second author publish a second measure with the same words on the chart title. It does not notice the collision. When the assistants are pointed at the warehouse tables instead of at the published measure, they never see the measure. They invent a third.",
          "Excel holds a cell with a label. The formula is in another cell, or in a sheet that was not attached to the email. The label travels. The formula stays. By the time the slide is built, \"net revenue\" is text next to a pasted integer. There is nothing to diff.",
          "Two text-to-SQL sessions are two inventors. Each one will pick a plausible set of subtractions because the sentence \"net revenue\" is underspecified and the model has seen many versions of it in training. They will not agree with each other, and they will not warn you that they guessed. The guess is invisible if the statement stays behind the prose. [Text to SQL accuracy](/en/pain-points/text-to-sql-you-cannot-trust/) is that missing reading.",
          "The tools store queries, charts, and cells. They do not, by default, store the decision that this query is the one the company means by those words. That decision is a sentence someone has to write and a place other people have to look."
        ]
      },
      {
        "id": "one-definition-pointed-at-one-query",
        "heading": "One definition, pointed at one query",
        "paragraphs": [
          "Write the metric as a sentence that names the query. Include the clauses that caused the Monday collision:",
          "Net revenue for a quarter is invoice totals, minus discounts, minus refunds recorded against those invoices, excluding tax. The quarter is the company fiscal quarter, in the company timezone, by invoice date. The grain is one row per invoice, not per line.",
          "That sentence will be wrong for some other company. It has to be specific enough to be wrong, or it will not settle anything.",
          "Put the query next to the sentence. A query without the sentence is a formula nobody can audit in a meeting. A sentence without the query is a policy nobody can run. You want both, in a place both teams open. The repository that already holds the reporting SQL is a better place than a slide deck.",
          "[MeaningGraph](https://meaninggraph.io) is an open registry of shared definitions people keep in Git. A metric sentence can live there with a revision, so \"net revenue\" has a source someone can point at, and a change is a contribution rather than a quiet edit in a dashboard. The registry works whether or not you use DataTug. datatug.app marks DataTug's integration with MeaningGraph as planned. A definition on meaninggraph.io is not, today, a metric DataTug looks up for you. Link the sentence from the query, in the repo you already have.",
          "When two numbers appear, put both queries on the table before the debate about the business. The difference is usually a filter, a clock, or a subtraction. Find that line. Then decide which definition the business will use, and who is allowed to change it. A tool will not make that decision. A meeting can, once the two statements are visible.",
          "What you should not expect this week is a governed approval workflow: a queue, a sign-off, a lock that stops a second dashboard from using the words. That workflow is real work, and it is a step beyond writing the definition down. Write the definition first. The workflow has nothing to approve until the sentence exists."
        ]
      },
      {
        "id": "where-datatug-fits",
        "heading": "Where DataTug fits",
        "paragraphs": [
          "datatug.app includes \"save, share and reuse queries.\" DataTug helps by saving the query with the result, so two people can open the same question again in the web app, the CLI and terminal UI, or AI chat. If both assistants are pointed at that saved query, the second one does not have to invent a second formula. If they are not pointed at it, they will invent one, in DataTug or anywhere else.",
          "Saving a query is not an approval workflow, and this article does not claim one. There is no committee inside the product that declares a metric official. There is a query two people can open, with the rows it produced, and a sentence you keep beside it. That is the part that stops the unlabeled collision.",
          "The sources you can open in that project, as the site marks them working today, are SQLite, PostgreSQL, MySQL, Oracle, SQL Server, BigQuery, inGitDB, and REST APIs. Personal and public projects are free. Put the fiscal-quarter query there, with the sentence in the name or the notes, and send the link to the Monday meeting instead of a pasted integer. The [demo](https://datatug.app/demo/start) is a place to see a saved question opened again, if you would rather watch that on public data first."
        ]
      }
    ],
    "hub": [
      "Two teams, or two assistants, answer one business question with two numbers because the metric is defined twice. \"Net revenue last quarter\" is not one sentence in one place. Until someone can point at the definition that was used, neither figure can be the one the business trusts.",
      "DataTug helps by saving the query with the result, so two people can open the same question again."
    ]
  },
  {
    "slug": "scattered-departmental-data",
    "title": "The central database that never stays built",
    "description": "The same facts live in departmental systems and arrive late in a central database that never stays finished. Read them where they are, and record the path.",
    "opening": [
      "Orders live in PostgreSQL. Support tickets live behind a REST API. Inventory lives in SQL Server, which the warehouse team runs and nobody else is eager to touch. The same customer shows up in all three, late, and under slightly different ids. A director asks for one picture: which open tickets belong to orders that have not shipped?",
      "The standing proposal is a central database. It was started last year. The first three tables landed. Then the ticket API changed its pagination, the person who owned the pipeline moved teams, and the warehouse sat at \"we'll backfill the rest next quarter.\" Next quarter became the quarter after. The question on the table cannot wait for the backfill.",
      "Scattered departmental data is not a lack of databases. It is the same facts, arriving late, in systems that belong to different teams. The central store is the usual answer, and building it is the project that does not stay finished, because every source keeps moving and the team that would maintain the copy has a day job."
    ],
    "sections": [
      {
        "id": "what-the-central-store-is-for-and-what-this-question-is-for",
        "heading": "What the central store is for, and what this question is for",
        "paragraphs": [
          "A warehouse is a fair answer when many people need the same history, in the same shape, every day, and someone is paid to keep the pipes. Conformed customers, a stable notion of \"shipped,\" a place an auditor can rerun last March: those are warehouse jobs. They are not free, and they are not a prerequisite for one join you need this week.",
          "The failure mode is using the warehouse as a gate. No cross-system question is allowed until the platform is done, and the platform is never done, so the question is answered with three exports and a meeting. The practical question is narrower: read across the systems you already have, on the ids they already share, and write down how fresh each one is. That is smaller than a customer-360 program."
        ]
      },
      {
        "id": "why-the-usual-tools-assume-the-data-has-already-been-gathered",
        "heading": "Why the usual tools assume the data has already been gathered",
        "paragraphs": [
          "A SQL client sees one engine. The orders client can list unshipped orders. It cannot see the ticket API. The person copies ids into the API console, or into a sheet, and does the join with their eyes. That works for ten tickets. It does not work for the queue.",
          "A BI tool wants the data loaded, or at least modeled, before it will draw the picture. If the load is the stalled project, the BI tool is waiting on the same unfinished work. It is not a way around it.",
          "Excel will take three exports and a lookup. You are then maintaining a shadow warehouse in a workbook. The file feels like progress because it has all the columns. It expires tonight, and the next person will make their own.",
          "A text-to-SQL chat on the orders database is fluent about orders and silent about tickets. Paste a sample of the API into the prompt and you can get a plausible story about those few rows. You cannot get the queue. The chat's world is the connection it was given, plus whatever text you added. Departmental reality is three connections and a freshness lag.",
          "Each tool is built for data that has been put in one place. The pain is that putting it in one place is the project that stalled. A tool that can only start after that project finishes cannot answer the director this week."
        ]
      },
      {
        "id": "read-across-the-systems-for-the-question-you-have",
        "heading": "Read across the systems for the question you have",
        "paragraphs": [
          "Name the fact, then name the system that owns it. Order status, including shipped or not: the orders database. Ticket state, including open or not: the API. On-hand quantity: inventory. Write that down in three lines. The central database, if you build it later, copies those systems. It does not become the authority by existing. When the copy and the source disagree, the source wins, and the copy is stale. Say so now, or the copy will quietly become the number people trust because it was easier to query.",
          "Join on a stable id. If the ticket payload has `order_id`, that is the key, and the question is answerable where the data sits. If the ticket has only a customer name, you do not have a join. You have the reconciliation problem, and a warehouse will not solve it until someone builds the alias table. Build the alias table first. It is smaller than a platform.",
          "Accept lateness as a property of the source. If the shop batches orders overnight, a query at 16:00 will not invent the missing rows. Put the freshness next to the number: \"tickets as of the last API response, orders as of now, inventory as of the 06:00 snapshot.\" A late number with a clock is usable. A number that pretends to be live is how the next argument starts.",
          "Move data when you have a repeated consumer and a person who will keep the pipe. One question, asked once, does not justify a new store. The same question every morning, asked by six people, might. The test is whether someone owns the failure when the API changes. If nobody does, leave the data where it is and pay the cost of a cross-source query. That cost is visible. A pipeline with no owner fails in the dark and still looks like a system of record.",
          "Do not widen the project to every department because one director asked one question. Orders, tickets, and inventory answer this question. Finance can wait until finance has a question. A central database that tries to absorb every system on day one is the one that stalls at three tables."
        ]
      },
      {
        "id": "where-datatug-fits",
        "heading": "Where DataTug fits",
        "paragraphs": [
          "DataTug helps by leaving each system where it is and opening it in one project, then joining or asking across those sources in the web app, the CLI and terminal UI, or AI chat. For this story that is PostgreSQL, a REST API, and SQL Server, which are on the list the site marks as working today: SQLite, PostgreSQL, MySQL, Oracle, SQL Server, BigQuery, inGitDB, and REST APIs. An agent can use the same project through the Claude Code skills plugin or the MCP server.",
          "That is a way to answer \"which open tickets belong to orders that have not shipped?\" without finishing the warehouse. It is not a warehouse. It does not keep history the sources themselves do not keep, and it does not conform a customer record you have not defined. The sentence about which system owns which fact is still yours. So is the alias table, if the ids do not match.",
          "Personal and public projects are free. If you want to see two sources in one project before you connect the departmental ones, start with the [demo](https://datatug.app/demo/start), which needs no account, or open [datatug.app](https://datatug.app/home) and add the sources you are allowed to read. Leave the central-database ticket open if you still want it. Do not make this week's answer wait on it."
        ]
      }
    ],
    "hub": [
      "The same facts live in different departmental systems, and they arrive late. A central database is the usual proposal, and building it is the project that does not stay finished. The practical question is how to read across the systems without moving them into one new store.",
      "DataTug helps by leaving each system where it is and opening it in one project, then joining or asking across those sources."
    ]
  },
  {
    "slug": "one-client-per-database",
    "title": "A different client for every database",
    "description": "A different client for every database means a new login and new shortcuts. One project can inspect the engines DataTug opens. It is not every admin tool.",
    "opening": [
      "The morning is a tour of \"what is this table?\" A fixture lives in SQLite on the laptop. The application lives in PostgreSQL. Finance has a replica in SQL Server. The reporting set is in BigQuery. Each question is small: which columns, which key, a sample of rows, the name you were told in Slack and cannot find.",
      "Each question opens a different client. The login is different. The shortcut to describe a table is different. The filter you typed in the last window is not in this one, and the tab you meant to come back to has been closed by a laptop sleep. Half the time the work is not the schema. It is finding the right window and remembering which environment it was pointed at.",
      "The captured workaround is to build yet another viewer, so the switching stops. Building the viewer becomes the project. The viewer speaks two of the four engines, and the other two clients stay open beside it. There are now five places to look."
    ],
    "sections": [
      {
        "id": "the-cost-is-the-switch-not-the-query",
        "heading": "The cost is the switch, not the query",
        "paragraphs": [
          "Listing columns is a small query. The expensive part is everything around it. Which host, which database, which environment, whose login, which tool remembers that login, which tool is allowed to be installed on this machine. People who do this every day build a personal map in their head. The map walks out the door when they do. The next person repeats the archaeology.",
          "Engine-specific clients are good at engine-specific work. A Postgres explain of a bad plan, a SQL Server trace, an Oracle session view: those belong in the vendor tool, and a generic viewer that tries to hide them will do that work badly. The pain here is narrower. Inspection — tables, columns, a preview of rows, the same glance you do in every engine — does not deserve a new interface each time. Teams feel that, and they respond by starting an internal product. The internal product is how the switching cost gets paid twice."
        ]
      },
      {
        "id": "why-the-usual-tools-keep-the-switch-in-place",
        "heading": "Why the usual tools keep the switch in place",
        "paragraphs": [
          "The vendor client is loyal to one engine. That is a fair trade when you are a database administrator for that engine. It is a poor trade when the morning is four engines and the task is \"show me the columns.\" You pay the loyalty four times before lunch, and you learn four dialects of the same gesture.",
          "A BI tool hides the schema behind a model. You came to inspect the table the application writes. The tool offers you the measure someone published, which may be the table, a subset, or a join you did not want yet. Getting back to the raw columns is possible in some tools and discouraged in others. You wanted a catalog. You got a semantic layer, and the layer does not include the SQLite fixture on the laptop.",
          "Excel is another copy. Export the columns, lose the types, lose the keys, and now the sheet is a rumor of the schema. It will not update when someone adds a column this afternoon. It is useful as a note you paste into a ticket. It is a bad place to inspect from.",
          "A text-to-SQL product tied to one connection answers questions on that connection. The other three engines are still the other three clients. If the product is willing to open several connections, you have left \"single database text-to-SQL\" and started the thing this article is about: one place that can see more than one engine. Many of the chats people try first are still one connection string and one dialect. They help on Tuesday's Postgres question and send you back to the SQL Server client on Wednesday.",
          "So the switching continues, and someone who is tired of it starts a viewer. A viewer that covers the engines you actually have is a reasonable product. A viewer that covers two of four, built in a spare quarter, is a fifth window. Write the list of engines before you write the viewer."
        ]
      },
      {
        "id": "keep-one-inspection-habit-and-leave-admin-in-the-vendor-tool",
        "heading": "Keep one inspection habit, and leave admin in the vendor tool",
        "paragraphs": [
          "List the engines you inspect in a normal week. Be specific and short. If the list is SQLite, PostgreSQL, SQL Server, and BigQuery, that is the list a single inspection tool has to speak before it removes a window. MySQL and Oracle count if they are actually on the tour. An engine you might have next year does not.",
          "Pick one tool that can open that list, and use it for the glance: tables, columns, keys, a few rows. Use the vendor client when the task is engine-specific administration. The split keeps you from throwing away a good explain plan in the name of consistency, and it keeps you from opening four clients to read four column lists.",
          "Write the connections down once. Host, database name, environment, who owns the login, and which tool you open it with. The switching cost is half login archaeology. A page in the repo, boring and current, beats a viewer that has the passwords in a config only one person understands.",
          "Keep a short note of the tables you keep reopening. That note is the start of a map. It is cheaper than an internal product, and it tells you whether a viewer would even pay off. If three tables account for the morning, a saved query against those three is the whole tool you needed.",
          "Before anyone builds a viewer, ask which engine it will not speak on day one. That engine remains a separate client. If the answer is \"we'll add it later,\" you still have the switch, plus a codebase. Later is allowed. It should be a named engine and a named gap, not a hope that one UI will absorb every database that exists."
        ]
      },
      {
        "id": "where-datatug-fits",
        "heading": "Where DataTug fits",
        "paragraphs": [
          "DataTug inspects schemas from one CLI and terminal UI and one web app. The engines and sources the site marks as working today, and the ones this fits, are SQLite, PostgreSQL, MySQL, Oracle, SQL Server, and BigQuery, plus inGitDB and REST APIs. AI chat can sit on the same project. An agent can use the Claude Code skills plugin or the MCP server.",
          "That is one place for the morning tour, for those sources. It is not a client for every database that exists. Firestore, Snowflake, Databricks, Airtable, and Google Sheets are on the homepage under \"Not supported yet,\" and they are left out here on purpose. The vendor consoles stay the right tool for engine-specific administration. DataTug does not replace an explain plan, a trace, or a session browser.",
          "If your actual list is inside the working set, open it in [datatug.app](https://datatug.app/home) or install the [CLI](https://datatug.io/install/) and point both at the same project. Personal and public projects are free. If your list includes an engine the site does not mark as working, keep that engine's client, and do not start a fifth viewer to cover the gap until you have written down which gap you mean."
        ]
      }
    ],
    "hub": [
      "Looking at a schema means opening a different client for each engine. The login, the shortcuts, and the place you left off all change with the window. The captured workaround is to build yet another viewer so the switching stops.",
      "DataTug helps by inspecting those schemas from one CLI and terminal UI and one web app, for the engines it lists as working today."
    ]
  }
];

/** Inline markdown from the drafts: absolute or root-relative links, and code spans. No other marks appear in the copy. */
export function renderInline(source: string): string {
  const escaped = source.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  return escaped
    .replace(/\[([^\]]+)\]\((https?:\/\/[^)\s]+|\/[^)\s]+)\)/g, '<a href="$2">$1</a>')
    .replace(/`([^`]+)`/g, '<code>$1</code>');
}
