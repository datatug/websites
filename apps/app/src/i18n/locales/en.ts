/**
 * English (default) dictionary of datatug.app's landing. Every string on the home page, the header, the footer and the
 * not-found page lives in a locale file like this one; `Dict` (the type of this object) is what every other locale must
 * satisfy. Components never contain copy. Copy shared with datatug.io and datatug.ai (the platform strip, status labels,
 * the "Ask DataTug" composer, the pricing summary, country names) lives in @datatug/site-kit strings.
 *
 * The checklist, the fine print under the buttons and the mock window's sidebar list were fixed by the founder on
 * 2026-10-02. The hero headline and the intro were retuned on 2026-10-28 so the page says, in order, that you can query
 * multiple databases at once. Do not reword the checklist or the fine print without the same kind of decision.
 *
 * Placeholders use {name}; counts that sit next to a noun carry their own plural forms ({n, plural, one {...} other {...}}).
 * Names of data (the Chinook tables and columns, the query's keywords), products and commands are language-neutral and live
 * in the components, not here.
 */
export const en = {
  meta: {
    title: 'Query multiple databases at once — DataTug',
    description: 'Query multiple databases at once and join data across databases. DataTug is a data exploration tool for SQL, files and APIs, in the browser or the terminal.',
    notFoundTitle: 'Page not found',
    notFoundHeading: 'This page is not here.',
    notFoundText: 'The link may be old, or the page may have moved. Everything starts on the home page.',
    notFoundHome: 'Back to the DataTug home page',
    notFoundApp: 'Open the app',
  },

  chrome: {
    homeLabel: 'DataTug home',
    tagline: 'Pull more from your data',
    nav: { features: 'Features', waysToUse: 'Ways to use', knowledgeGraph: 'Knowledge graph', pricing: 'Pricing', docs: 'Docs', github: 'GitHub ↗' },
    mainNav: 'Main navigation',
    mobileNav: 'Mobile navigation',
    openMenu: 'Open menu',
    signIn: 'Sign in',
    getStarted: 'Get started',
    language: 'Change language',
    // the mark on a link from the Russian page to a page that exists in English only (components/EnOnly.astro); the English pages never show it
    // on an inner page (English only) the switcher's Russian entry opens the Russian home page, and says so
    homeInRussian: 'Русский (главная)',
    englishOnly: '(in English)',
    englishOnlyCompact: 'EN',
    englishOnlyLabel: '(page in English)',
  },

  footer: {
    datatug: { title: 'DataTug', features: 'Features', waysToUse: 'Ways to use', knowledgeGraph: 'Knowledge graph', ai: 'AI and DataTug ↗', github: 'GitHub ↗' },
    resources: { title: 'Resources', docs: 'Docs', painPoints: 'Pain points', underTheHood: 'Under the hood', install: 'Install CLI', compare: 'Compare', pricing: 'Pricing' },
    ecosystem: { title: 'Ecosystem', builtWith: 'Built With', dalgo: 'DALgo ↗', app: 'Open app ↗', github: 'GitHub ↗' },
    legal: { title: 'Legal', privacy: 'Privacy', terms: 'Terms' },
    copyright: '© {year} DataTug. Built with care.',
    poweredBy: { prefix: 'Powered by', name: 'DALgo', label: 'Powered by DALgo, the database abstraction layer for Go' },
  },

  home: {
    hero: {
      title: ['Query multiple', 'databases', 'at once.'],
      intro: 'DataTug is a data exploration tool to query multiple databases at once and join data across databases. SQL (Structured Query Language), files and APIs stay in one project, in the browser or from a CLI (command-line interface).',
      benefits: ['Connect to anything', 'Join data in seconds', 'AI-powered insights', 'Cloud or self-host'],
      // the first button opens the public demo project (no account needed); the second opens the app's start page
      tryDemo: 'Explore the demo project',
      openApp: 'Open DataTug', openWebUi: 'Open DataTug Web UI', subtitle: 'Auto-join in 1 click — by meaning, no ON clause.', vision: 'Build up your meaning graph with AI.',
      // free is a usage tier, not a trial: say who it is free for rather than "free to start"
      fine: ['No sign-up for the demo', 'Free for personal and public projects'],
      installCli: 'or install the CLI',
      scribble: ['Any data.', 'Your journey. ↙'],
      illustrationNote: 'Product illustration',
      illustrationLink: 'Open the real demo project',
    },

    // The pictured product window in the hero: interface text is translated, data (Chinook's tables, columns and people) and code are not.
    window: {
      label: 'Illustration of DataTug with data sources, a query editor, results, AI assistant and chart',
      workspace: 'My Workspace',
      sources: {
        title: 'Data Sources',
        connect: 'Connect',
        search: 'Search sources...',
        local: 'Local',
        cloud: 'Cloud',
        apis: 'APIs',
        files: 'CSV / Files',
      },
      tabs: ['Query', 'Results', 'Chart', 'AI Chat', 'Schema'],
      run: 'Run',
      // the comment on the first line of the query: it says what the question was
      queryComment: 'Top customers by country with total spend',
      resultTabs: ['Table', 'Chart', 'Summary', 'Insights'],
      columns: ['#', 'Country', 'Invoices', 'Total Spend'],
      foot: '{n, plural, one {{n} row} other {{n} rows}} in {s}s',
      openTab: '↗ Open in new tab',
      ai: {
        title: '✦ AI Assistant',
        question: 'Show me the top customers by country with total spend',
        found: 'I found 10 countries. You can also:',
        actions: ['Break down by city', 'Show monthly trend', 'Create a chart'],
        followUp: 'Ask a follow-up...',
        chartTabs: ['Bar', 'Pie', 'Map'],
      },
    },

    sources: {
      title: 'Connect the data sources you already use',
      worksToday: 'Works today',
      comingSoon: 'Coming soon',
      details: 'See what each source supports',
      http: 'REST APIs',
    },

    // the accessible name of the two links under the pricing summary (the kit's PricingSummary words them in English only)
    pricingActions: 'Pricing actions',

    // the pricing summary's words, as the kit sets them in English (datatug.io, datatug.ai): the same here, so that the Russian dictionary can have its own;
    // a unit test pins that these are the kit's. `priceFormat` places the currency sign.
    pricing: {
      title: 'Explore for free. See cloud plans as your needs grow.',
      body: 'Start free with the local CLI. Compare cloud plans for individuals and teams. Bring your own AI provider or choose managed AI where available.',
      month: '/ month',
      priceFormat: '{currency}{amount}',
      // how the Business plan's price is put together (the kit's default, so the English page is unchanged); Russian orders it differently
      businessFormat: '{price} {base} {month} {usage}',
    },

    ask: {
      title: 'Ask it in plain words.',
      text: 'Pick a question about the Chinook music store, or write your own. DataTug plans the query, runs it across sources and shows the evidence behind the answer.',
      scribble: 'Pick a question ↝',
      // the sentence under the question while the question hand-off is off: the button opens the live demo, DataTug.app/demo/start (the kit's own note says the prototype is on the page)
      previewNote: 'The live demo is open in DataTug.app. The button opens the demo project, no account needed.',
    },

    explore: {
      title: 'Explore. Join. Discover.',
      text: 'Visual tools, smart suggestions and a powerful query language (TugQL) make it easy to find relationships, join data and uncover insights — even across different systems.',
      seeHow: 'See how it works',
      joinScribble: ['Drag to join', 'or let DataTug', 'suggest it ↝'],
      diagramLabel: 'Customer, Invoice and InvoiceLine data tables connected to Country, Track and Genre tables',
      rows: '{n, plural, one {{shown} row} other {{shown} rows}}',
      lift: {
        title: 'Let DataTug do the heavy lifting',
        items: ['Auto-suggest joins and lookups', 'Preview data and relationships', 'Switch between table, chart and details', 'Get AI-powered insights and next steps', 'Save, share and reuse queries'],
      },
      decisionScribble: ['From data', 'to decisions. ↶'],
    },

    features: [
      { title: 'Connect', body: 'Databases, files, APIs and cloud services.' },
      { title: 'Explore', body: 'Browse data, view schema and find relationships.' },
      { title: 'Query', body: 'Visual builder or TugQL. Filter, join and aggregate.' },
      { title: 'Analyse', body: 'Charts, summaries and outlier detection.' },
      { title: 'AI Chat', body: 'Ask questions, get insights and generate queries.' },
      { title: 'Share', body: 'Save, tag and collaborate with your team.' },
    ],
    featuresLink: 'Explore all features',
    painPoints: {
      title: "The usual tools leave the hard part with you",
      lead: "An export disagrees with the other export. A generated query was never checked. An agent holds a database password, or each engine opens in its own client. These are ordinary weeks, and the tool did the job it was built for.",
      cards: [
        "An agent that can query the database can also change a row, and the password often lives in the prompt.",
        "Ask for customers and the model picks a column. The definition never appears in the answer.",
        "A generated query that returns zero can be a true zero, or a denial the chat never names.",
        "Two files, one fact, and a weekly match that breaks on a space in the name."
      ],
      cta: "Read the eight pains",
    },

    builder: {
      label: 'Illustration of the DataTug visual query builder with a data explorer, joined Customer and Invoice tables, results and context bag',
      explorer: { title: 'Data explorer', search: 'Search tables...', tables: 'Tables' },
      builder: {
        title: 'Query builder',
        joinType: 'Join type',
        innerJoin: 'Inner join',
        on: 'On',
        addCondition: '＋ Add condition',
        scribble: 'Build queries visually... ↘',
        options: [
          { label: 'Columns', value: '4 selected' },
          { label: 'Filter', value: '0 conditions' },
          { label: 'Group by', value: '1 column' },
          { label: 'Sort', value: 'Total desc' },
        ],
        preview: 'Preview results',
        runQuery: 'Run query',
        save: 'Save',
      },
      output: { tabs: ['Results', 'Chart', 'Insights'], columns: ['#', 'Customer', 'Country', 'Total'], foot: '{n, plural, one {{n} row} other {{n} rows}} ({s}s)' },
      context: {
        title: 'Context bag',
        items: ['Chinook (SQLite)', 'Customer (filtered)', 'Last 30 days invoices', 'High value customers', 'Join suggestion: Country'],
        scribble: ['Keep what', 'matters ↶'],
      },
    },

    introVideo: {
      title: 'Watch the 1-minute intro',
      close: 'Close video',
      play: 'Play the DataTug intro video',
      player: 'DataTug introduction',
      all: 'All videos',
      /** the shorter film's link above the hero thumb (English only: the other languages mark it with EnOnly; Russian shows none until its cut) */
      short: 'Short on time? Watch it in 30 seconds',
    },
    exploreVideo: {
      title: 'Watch: where are we underselling?',
      play: 'Play the sales-per-capita explainer',
      player: 'Where are we underselling? — DataTug explainer',
    },
    sourcesVideo: {
      title: 'Watch: every stack, one harbour',
      play: 'Play the film: DataTug works with the databases you already use',
      player: 'Every stack, one harbour — DataTug film',
    },
    meaningGraph: {
      eyebrow: 'Meanings, with MeaningGraph.I/O',
      title: ['Your data,', 'with its meaning attached.'],
      text: "MeaningGraph.I/O is an open registry of shared meanings — Country, Order, Customer — that people, tools and AI agents can all read. DataTug works from the same idea: give a column its meaning once, and follow related records across your databases by what they mean, not by what their columns happen to be called. Connecting DataTug to the MeaningGraph registry is next.",
      points: [
        'Map a column to its meaning, right in the results grid',
        'Follow related records across sources, by meaning',
        'Next: look up and share meanings in the MeaningGraph registry, from DataTug',
      ],
      link: 'Explore MeaningGraph.I/O',
      film: {
        title: 'What a number means',
        play: 'Play the MeaningGraph.I/O intro film',
        player: 'MeaningGraph.I/O intro film',
      },
    },
    aiInvite: {
      eyebrow: 'AI and DataTug',
      title: ['AI that can work with your data.', 'DataTug that works with AI.'],
      text: 'Use available AI chat in DataTug, or give your coding agent DataTug through the Claude Code skills. Deeper shared-meaning integration is planned.',
      link: 'This work matters enough to have its own home. Explore',
      destination: 'DataTug.ai ↗',
      seeAi: 'See AI with DataTug',
      integrations: 'Agent integrations',
      art: ['PEOPLE + AI', '↗ one shared map'],
    },

    incidentius: {
      title: 'Incidents surface the truth. Preserve it.',
      text: 'Incidents are high-pressure moments when important truths about systems and data surface. DataTug helps you investigate while one is happening. Incidentius keeps the incident, its evidence and the resolution, so what you learned is still there for the next one.',
      visit: 'Visit Incidentius.com',
      status: 'Where it stands',
      rows: [
        { what: 'Incidentius landing page', state: 'Live' },
        { what: 'Incident workspace', state: 'In development' },
        { what: 'DataTug integration', state: 'Planned' },
      ],
    },

    proof: {
      sources: { label: 'Source types the CLI reads today' },
      tugql: { value: '1', label: 'Portable query language, TugQL' },
      licence: { value: 'Free CLI', label: 'For personal and business use, within free limits' },
      quote: 'Bring scattered data together and turn questions into a clearer next step.',
    },

    underTheHood: {
      eyebrow: 'How DataTug works',
      title: 'Under the hood',
      text: 'The tools, open standards, and engineering choices that make DataTug worth trusting.',
      all: 'Explore the engineering articles',
      read: 'Read the article',
      tools: {
        kicker: 'Developer process · Open source',
        title: 'The tools we built to build DataTug',
        text: 'From a feature idea to reviewed code: how we build on open source and share our tools with other developers.',
      },
      storage: {
        kicker: 'Storage · Architecture in progress',
        title: 'OVDB (OpenVaultDB) session storage',
        text: 'How DataTug is building working context with OVDB (OpenVaultDB): sessions, Context Bags, and run inputs, on local SQLite and hosted Firestore.',
      },
    },
    // The ETL use case (founder 2026-12-03): one section that leads to the ETL landing (/en/etl/, /ru/etl/; src/i18n/etl-page.ts). The status chip beside the
    // kicker is the registry's (`etl-pipelines`, available: DataTug CLI v0.162.0), so the text may say where it stands but never sets a status of its own;
    // it also says that the visual designer (`pipeline-designer`) is in development, because the chip is about the runner only.
    etl: {
      kicker: 'ETL pipelines',
      title: 'Build the pipeline. Run it on your own databases.',
      text: 'Customers in Postgres, orders in a CSV export: clean, join, total, and keep the result as a dataset, without glue code. Pipelines are built from open OpenFlange pipes. The DataTug CLI runs them today, since v0.162.0; the visual designer is in development.',
      steps: [
        { title: 'Extract', text: 'Your databases as sources' },
        { title: 'Transform', text: 'Pipes in SQL, R, Python or Starlark' },
        { title: 'Load', text: 'The result as a dataset in DuckDB' },
      ],
      link: 'See how ETL fits DataTug',
    },

    closing: {
      title: 'Ready to pull more from your data?',
      text: 'Join people who explore, analyse and build with DataTug.',
      getStarted: 'Get started free',
      docs: 'View documentation',
      local: 'Prefer local? Install the CLI →',
      search: { label: 'Find public DataTug projects', badge: 'Not available yet', placeholder: 'Search public projects', button: 'Search →' },
    },
  },
} as const;

type Widen<T> = T extends string ? string : T extends readonly (infer U)[] ? readonly Widen<U>[] : T extends object ? { -readonly [K in keyof T]: Widen<T[K]> } : T;

/** The shape every locale must satisfy. */
export type Dict = Widen<typeof en>;
