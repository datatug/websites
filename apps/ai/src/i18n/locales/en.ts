/**
 * English (default) dictionary. Every string on datatug.ai that is specific to
 * this site lives in a locale file like this one; `Dict` (the type of this
 * object) is what every other locale must satisfy. Components never contain
 * copy. Copy shared with datatug.io (chrome, status labels, feature names, the
 * "Ask DataTug" composer, country names) lives in @datatug/site-kit strings.
 *
 * Placeholders use {name}. Values in the mock modules are language-neutral.
 *
 * Honesty rule: a present-tense sentence must be true of the product today.
 * What is being built is written as such ("will", "is planned", "the idea").
 */
export const en = {
  meta: {
    title: 'DataTug.ai: Your data has meaning. Let AI understand it.',
    // The build has two modes (PUBLIC_DEMO_LIVE): what the page may claim depends on whether the live demo exists.
    description: {
      live: 'DataTug is an open-source workspace where you and AI investigate connected data. Answers across sources, with their evidence, work today. Shared meaning and memory are being built in the open.',
      preview: 'DataTug is an open-source workspace where you and AI investigate connected data. Answers across sources work today in the CLI. The evidence trail, shared meaning and memory are being built in the open.',
    },
    siteDescription: {
      live: 'DataTug.ai: investigate connected data with AI, with the evidence behind the answer.',
      preview: 'DataTug.ai: investigate connected data with AI. Answers across sources work today in the CLI.',
    },
    notFoundTitle: 'Page not found | DataTug.ai',
    notFoundHeading: 'This page is not here.',
    notFoundText: 'The link may be old, or the page may have moved. Everything starts on the home page.',
    notFoundCta: 'Back to DataTug.ai',
  },

  og: {
    lines: ['Your data has meaning.', 'Let AI understand it.'],
    // One static image serves both build modes, so it claims nothing that depends on the live demo.
    sub: 'Investigate connected data with AI, in the open. Shared meaning and memory are what we build next.',
    alt: 'DataTug.ai: a tugboat guiding a container ship, with the headline "Your data has meaning. Let AI understand it."',
  },

  hero: {
    title: 'Your data has meaning.',
    accent: 'Let AI understand it.',
    lede: {
      live: 'DataTug is an open-source workspace where you and AI investigate connected data. Answers across sources, with their evidence, work today. Shared meaning and memory are what we are building next.',
      preview: 'DataTug is an open-source workspace where you and AI investigate connected data. Answers across sources work today in the CLI. The evidence trail, shared meaning and memory are what we are building next.',
    },
    proof: { openSource: 'Open source', licenceFallback: 'Apache-2.0', version: 'CLI {v}' },
    noteAsk: 'Ask in plain words',
    // The hero painting is the one image with a text alternative; every other painting is decorative (alt="").
    artAlt: 'The DataTug tugboat towing a container ship.',
    statsLabel: 'The real demo run in numbers',
    // Each label sits next to its number, so it carries its own plural forms.
    stats: {
      countries: '{n, plural, one {country} other {countries}}',
      sources: '{n, plural, one {source joined} other {sources joined}}',
      tokens: '{n, plural, one {AI token} other {AI tokens}}',
      time: 'run time',
    },
    timeValue: '{s} s',
    statsCaption: 'From the real demo run: one saved query, no model.',
    flowLabel: 'One value, followed across three sources, into the answer',
    answerStop: { kind: 'Answer', value: '{value} per million' },
    views: {
      label: 'One answer, three views of it',
      note: 'one answer, three views',
      hint: 'Swipe for the other views',
      show: 'Show: {name}',
      chart: { name: 'Chart', next: 'Ask a follow-up' },
      grid: { name: 'Result grid', title: 'Result: sales per million people', next: 'Sort and filter it' },
      trace: { name: 'Investigation', title: 'Investigation', next: 'Inspect any step' },
      steps: {
        understand: 'Works out what the question needs',
        country: 'BillingCountry means a country',
        sources: 'Finds population data elsewhere',
        mapping: '{total, plural, one {{n} of {total} country name mapped} other {{n} of {total} country names mapped}}',
        join: 'Three sources joined, metric computed',
      },
      real: 'Real run',
    },
  },

  trace: {
    id: 'trace',
    title: 'How DataTug assembles an answer.',
    accent: 'Open any step.',
    lede: {
      live: 'Not a chain of thought: a record of actions, decisions and evidence. First, exactly what the real run did. Then the investigation as DataTug shows it, with the steps that still depend on features ahead marked.',
      preview: 'Not a chain of thought: a record of actions, decisions and evidence. First, exactly what the real run did. Then the investigation DataTug is being built to show.',
    },
    // Shown only in the fallback build, when a visitor asks something other than the prepared question.
    asked: 'You asked: "{q}". This prototype shows the investigation for the prepared question below. It does not run your question.',
    real: {
      title: 'What the real run did',
      badge: 'Real demo run',
      intro: 'The DataTug CLI executed one saved DTQL query. It joins three sources and calls no model.',
      // Labels beside the recorded counts: each agrees with its number.
      facts: {
        invoices: '{n, plural, one {Chinook invoice read} other {Chinook invoices read}}',
        aliases: '{n, plural, one {country name in the alias table} other {country names in the alias table}}',
        exact: '{n, plural, one {equals the ISO name} other {equal the ISO name}}',
        manual: '{n, plural, one {matched by hand} other {matched by hand}}',
        population: '{n, plural, one {World Bank population record in the snapshot} other {World Bank population records in the snapshot}}',
        rows: '{n, plural, one {result row, one per country} other {result rows, one per country}}',
        tokens: '{n, plural, one {AI token} other {AI tokens}}',
      },
      commandLabel: 'Command',
      logLabel: 'What it printed',
      reproduce: 'Reproduce it: {repo}, commit {commit}, DataTug CLI {version}.',
    },
    target: {
      title: { live: 'What the investigation shows', preview: 'What the product will show' },
      badge: { live: 'Real and planned steps', preview: 'Prototype' },
      intro: {
        live: 'The same question as an investigation in DataTug.app. Every step is marked: it either happened in the real run, or it depends on a feature still ahead, shown with its status.',
        preview: 'The same question as an investigation in DataTug.app. Every step is marked: it either happened in the real run, or it is behaviour we are building, with its status.',
      },
      frameTitle: 'Investigation: music sales relative to population',
      question: 'Which countries buy the most music relative to their population?',
      summary: 'Steps: {n}. In the real run: {real}. Target behaviour: {target}.',
      realTag: 'In the real run',
      targetTag: 'Target behaviour',
      expandAll: 'Expand all',
      collapseAll: 'Collapse all',
      openMeaning: 'Inspect this value',
      openResult: 'See the result',
      noModel: 'No model',
      stateAttention: 'Needs reconciling',
      legendLabel: 'Where knowledge comes from',
      note: {
        live: 'Steps marked "In the real run" happened. Steps marked "Target behaviour" depend on features that are still ahead, and each carries its status.',
        preview: 'The trace view is a prototype of how DataTug.app will present an investigation. It is not yet in the product.',
      },
    },
    facts: {
      table: 'Table',
      measure: 'Measure',
      dimension: 'Grouped by',
      field: 'Field',
      meaning: 'Meaning',
      values: 'Distinct values',
      source: 'Source',
      dataset: 'Dataset',
      chinook: 'Chinook says',
      isoKey: 'ISO country key',
      isoName: 'ISO name',
      mapping: 'Reference data',
      resolved: 'Resolved',
      exact: 'Equal to the ISO name',
      manual: 'Matched by hand',
      path: 'Join path',
      mechanism: 'How it is decided',
      rows: 'Rows',
      formula: 'Formula',
      tokens: 'AI tokens used',
    },
    sources: { worldBank: 'World Bank', chinookAndWorldBank: 'Chinook + World Bank' },
    mechanisms: {
      jev: 'Proposed by Jev, a decision model by TypeSafe AI, then checked against the schema',
      meaninggraph: 'Looked up in MeaningGraph',
      directory: 'Found through OVDB Directory',
      compare: 'A difference in the data the run read. The run itself compared nothing: the alias table bridges the names',
      reference: 'Looked up in reference data kept as files in the project',
      dtql: 'One deterministic DTQL query',
      arithmetic: 'Arithmetic inside the query, no model',
    },
    steps: {
      understand: {
        title: 'Works out what the question needs.',
        summary: 'Music sales grouped by country: the Invoice table, its Total and its BillingCountry. In the real run a person chose these when writing the query. In the product, Jev, a decision model by TypeSafe AI, will propose them and the schema will check them.',
      },
      country: {
        title: 'Recognises BillingCountry as a country.',
        summary: 'MeaningGraph will say this field means Geo.Country, so nobody has to guess from the column name.',
      },
      sources: {
        title: 'Finds population data outside Chinook.',
        summary: 'Chinook has no population. OVDB Directory will find a source that does. In the real run the World Bank snapshot was already in the project.',
      },
      mismatch: {
        title: 'The sources spell countries differently.',
        summary: 'Chinook stores names such as "USA". The population data is keyed by ISO country. They cannot be joined as they are.',
      },
      mapping: {
        title: 'A table of country names bridges them.',
        summary: '{total, plural, =1 {The Chinook name maps} other {All {total} Chinook names map}} to an ISO country. Equal to the ISO name: {exact}. Matched by hand: {manual}.',
      },
      join: {
        title: 'Joins the three sources.',
        summary: 'Invoices to aliases to population, in one DTQL query. No model is involved.',
        snippetLabel: 'From the saved query (DTQL)',
      },
      metric: {
        title: 'Computes sales per million people.',
        summary: 'One row per country, ready to sort, filter and chart. Zero AI tokens.',
      },
    },
  },

  result: {
    id: 'result',
    title: 'The answer is data',
    accent: 'you can keep working with.',
    lede: 'Sort it, filter it, resize it, select a bar to find the row. The grid and the chart are two views of the same result.',
    frameTitle: 'Result: sales per million people',
    badge: 'Real demo run',
    note: 'The answer is real data',
    columns: {
      country: 'Country',
      sales: 'Sales, USD',
      population: 'Population ({year})',
      perMillion: 'Sales per million people',
    },
    chart: {
      title: 'Sales per million people',
      empty: 'No rows match the filter.',
      axis: 'USD per million people',
      showing: '{total, plural, one {Showing the top {n} of {total} row in the current order} other {Showing the top {n} of {total} rows in the current order}}',
      selectRow: 'Select {name} in the grid',
    },
    follow: {
      label: 'A follow-up question',
      badge: 'Prototype',
      question: 'What can you say about this data?',
      intro: 'Three things stand out. Each one is computed from the rows it points at.',
      hint: 'Hover or select an observation to highlight its rows in the grid and the chart.',
      rows: 'Rows: {n}',
      items: {
        usa: 'The USA has the largest total (${sales}) but ranks number {rank} of {total} per person: {pm} per million.',
        leaders: '{first} and {second} lead per person at {a} and {b}, almost tied.',
        small: '{n, plural, one {{n} of the top ten has} other {{n} of the top ten have}} fewer than {limit} million people. {exception} is the exception, with {pop} million.',
      },
    },
    gridLabel: 'Sales and population by country',
    skipGrid: 'Skip the table',
    afterGrid: 'End of the table',
    loading: 'Loading the interactive grid…',
    hint: 'Try sorting by Sales: the USA buys the most, yet ranks number {rank} per person.',
    source: 'From the real demo run: Chinook sales joined to World Bank population (SP.POP.TOTL, {year}). A recorded result, not a live query.',
    rowCount: '{total, plural, one {{n} of {total} country} other {{n} of {total} countries}}',
    embedNote: {
      live: 'The grid uses the DataTug AG Grid theme from the site kit. The demo runs this cross-source query in the browser, and the CLI runs it too.',
      preview: 'The grid uses the DataTug AG Grid theme from the site kit. The CLI runs this cross-source query today; running the same query in the browser is in development.',
    },
  },

  meaning: {
    id: 'meaning',
    title: 'Give AI meaning,',
    accent: 'not just schema.',
    lede: 'A schema says BillingCountry is text. A meaning says it is a country, which other systems know as IE or IRL, and how sure we are of each fact. That is the job of MeaningGraph. Connecting it to DataTug is planned.',
    points: [
      { title: 'Knowledge has a source', text: 'Each fact says whether it came from the schema, a person, the data, or a model.' },
      { title: 'It goes both ways', text: 'DataTug will read MeaningGraph before it asks a model, and write back what you confirm.' },
      { title: 'Meaning crosses systems', text: 'The same country can be a name, an alias, an ISO code. Meaning is what connects them.' },
    ],
    frameTitle: 'One value, followed across three sources',
    badge: 'Real values, concept view',
    pickLabel: 'Follow this value',
    pickHelp: 'Choose a country as Chinook stores it.',
    graphLabel: 'How one value connects across sources',
    nodeHint: 'Select a node to see its evidence.',
    evidenceTitle: 'Evidence',
    conceptTag: 'Concept',
    note: 'one value, three sources',
    nodes: {
      source: { kind: 'Chinook value', sub: 'Invoice.BillingCountry' },
      meaning: { kind: 'Meaning', sub: 'what this value is' },
      alias: { kind: 'Alias row', sub: 'country_aliases' },
      iso: { kind: 'ISO 3166 codes', sub: 'countries' },
      worldbank: { kind: 'World Bank', sub: 'population_wb' },
    },
    edges: { means: 'means', resolvesVia: 'via', hasCodes: 'codes', joinsOn: 'joins on' },
    evidence: {
      storedAsText: 'Stored as text in Chinook: the value is the name "{name}", not a code.',
      distinct: 'Distinct billing countries in Chinook: {total}. Each has an alias row.',
      conceptMeaning: 'In MeaningGraph this field would be declared as Geo.Country. No such record exists yet: this node is a concept.',
      aliasExact: 'The alias "{name}" equals the ISO country name and maps to the key {key}. Aliases like this: {exact} of {total}.',
      aliasManual: 'The alias "{name}" was matched by hand to "{iso}" (key {key}), because the names differ. Aliases that needed this: {manual} of {total}.',
      isoStandard: 'Codes {iso2} and {iso3}, from the ISO 3166 record with the key {key}.',
      seriesDeclared: 'World Bank series SP.POP.TOTL, total population, {year}.',
      joinedOnKey: 'Joined on the country key {key}, which gives a population of {pop} million.',
    },
    populationLine: 'Population {pop} million',
    status: 'The values, the alias table and the population figures are from the real run. The Geo.Country meaning node is a concept: MeaningGraph integration is planned.',
  },

  learn: {
    id: 'learn',
    title: 'It learns while you work,',
    accent: 'and checks before it believes.',
    lede: 'Queries, joins and the way you navigate leave evidence. The idea: DataTug turns repeated evidence into knowledge you can confirm, then reuses it without asking a model again.',
    frameTitle: 'A relationship DataTug noticed',
    badge: 'Concept',
    evidence: [
      'Used as a country in every saved query that touches it',
      'Values checked against the reference list. Matches: {n} of {n}',
      'Not yet confirmed by anyone',
    ],
    confirm: 'Confirm for the team',
    reset: 'Undo',
    confirmedLine: 'Confirmed by you. The next investigation looks this up instead of asking a model.',
    cycleTitle: 'Infer once. Verify. Remember. Reuse.',
    cycle: [
      { name: 'Infer', text: 'A pattern or a model proposes what something means.' },
      { name: 'Verify', text: 'DataTug checks the proposal against the real data.' },
      { name: 'Remember', text: 'What holds is saved, with its evidence, in the project.' },
      { name: 'Reuse', text: 'The next investigation starts from what is known.' },
    ],
    compoundTitle: 'Every investigation makes the next one smarter.',
    compoundLede: 'The design target for a question asked again and again:',
    compound: [
      { when: 'First time', text: 'A model helps plan. A person confirms the mapping.', cost: 'Model calls: several' },
      { when: 'Second time', text: 'The mapping is looked up. No model for that step.', cost: 'Model calls: fewer' },
      { when: 'Known path', text: 'Every step is known. This is what the real demo run already is.', cost: 'Model calls: none' },
    ],
    status: 'Learning from your work is an idea we are testing. The loop is the design target, not shipped behaviour.',
  },

  decide: {
    id: 'decide',
    title: 'Not every step',
    accent: 'needs a large model.',
    lede: 'DataTug is designed to reach for the lightest dependable mechanism first, and to say which one it used: what is already known, then a small decision model, then a large model, then you.',
    rungs: [
      { name: 'Deterministic knowledge', when: 'when we know', text: 'Schema, confirmed meanings, reference data, saved queries. Free, instant, repeatable.' },
      { name: 'A lightweight decision model', when: 'when we can', text: 'Jev, a decision model by TypeSafe AI, ranks candidate tables, fields and join paths. The schema then checks the pick.' },
      { name: 'Generative AI', when: 'when we need it', text: 'New questions, plans nobody has seen, explanations in plain language.' },
      { name: 'A person', when: 'when confirmation matters', text: 'You confirm what will be trusted from then on.' },
    ],
    exampleTitle: 'Which tables are relevant to this question?',
    exampleBadge: 'Concept',
    exampleNote: 'Ranked by Jev, a decision model by TypeSafe AI. The chosen table is then validated against the schema.',
    exampleChosen: 'Chosen',
  },

  provenance: {
    id: 'provenance',
    title: 'Humans and AI',
    accent: 'build understanding together.',
    lede: 'Not all knowledge deserves the same trust. DataTug is designed to keep the difference visible on every claim, so you can tell what was declared from what was guessed.',
    legendLabel: 'Provenance classes',
    exampleBadge: 'Example',
    exampleLines: ['Seen in repeated queries', 'Values verified against data', 'Confirmed by the team'],
    exampleCaption: 'Reuse then needs no model call.',
  },

  investigate: {
    id: 'investigate',
    title: 'Investigate,',
    accent: "don't just generate SQL.",
    lede: 'A query is one move in an investigation. DataTug is built around the whole thing: the question, the path you took, the evidence, and what you learned along the way.',
    lanesLabel: 'Three ways to work with data',
    lanes: [
      { name: 'A database client', flow: ['You', 'SQL', 'Database'] },
      { name: 'An AI database client', flow: ['You or an agent', 'Generated SQL', 'Database'] },
      { name: 'DataTug', flow: ['You + AI', 'Investigation', 'Meaning', 'Connected data', 'Evidence', 'Reusable knowledge'] },
    ],
    waysTitle: 'Ways in',
    ways: ['Natural language', 'SQL', 'DTQL', 'Navigation', 'Grids', 'Charts', 'CLI', 'TUI', 'Agents'],
    waysText: 'They complement each other. Use whichever is quickest for the next step, whether or not you write SQL.',
    differsTitle: 'What is different',
    differs: {
      meaning: { title: 'The agent sees meaning', text: 'Not only table and column names, but what they stand for.' },
      sources: { title: 'It works across sources', text: 'Join a database with an outside dataset in one query.' },
      memory: { title: 'It remembers between sessions', text: 'What you confirmed is there next time, with its evidence.' },
      session: { title: 'One session, three interfaces', text: 'Web, terminal UI and CLI work on the same session.' },
    },
  },

  data: {
    id: 'data',
    title: "Don't make AI guess",
    accent: 'what it can look up.',
    lede: 'Chinook says "USA", the population data says "us", and ISO calls the same country USA and "United States". That is a fact to look up, not something for a model to work out again on every question. So keep it as a table: stored once, versioned, reviewed like code.',
    mapTitle: 'Reference data: country_aliases',
    mapBadge: 'Real demo data',
    mapColumns: ['alias', 'country', 'how it was matched'],
    matchExact: 'equals the ISO name',
    matchManual: 'matched by hand',
    mapCaption: 'The three names that needed a person, and one that did not. The mapping is first-class data, not something a model re-infers on every question.',
    fileTitle: 'The same row, as a file in Git',
    fileBadge: 'Real file',
    note: 'reviewable in a pull request',
    kindsTitle: 'Four kinds of durable investigation data',
    kinds: [
      { name: 'Reference data', text: 'Countries, currencies, internal ids and standards, status mappings, lookups.' },
      { name: 'Snapshots', text: 'Point-in-time copies for incidents, test failures, migration rehearsals and regression fixtures.' },
      { name: 'Cached data', text: 'Outside or expensive data kept so it is fetched once, not on every run.' },
      { name: 'Session data', text: 'Selected records, suspicious transactions, intermediate joins and temporary mappings.' },
    ],
    homesTitle: 'Where it lives',
    homes: {
      ingitdb: { text: 'Human-readable files in Git: branchable, reviewable in a pull request, reproducible in CI. The demo already reads its country data from an inGitDB directory. Managing project data this way from inside DataTug is planned.' },
      ovdb: { text: 'One way to reach very different sources. In the demo, OVDB serves the same two databases to the web app. Discovering sources through its Directory is planned.' },
    },
  },

  interfaces: {
    id: 'interfaces',
    title: 'One intelligence,',
    accent: 'many interfaces.',
    lede: 'The session belongs to DataTug, not to the interface. Start in the terminal, open the grid in the browser, and come back with the same context. Or the other way round.',
    termTitle: 'Terminal',
    webTitle: 'DataTug.app',
    illustrative: 'Illustrative',
    term: {
      session: 'Session',
      synced: 'synced',
      done: 'Joined Chinook with World Bank population.',
      open: 'o  open grid in browser',
    },
    web: {
      session: 'Session',
      resumed: 'Continued from your terminal',
      back: 'Return to the terminal anytime; it is the same session.',
    },
    note: 'same session, both places',
    channelsTitle: 'Every way in, one product',
    channels: {
      web: { name: 'Web', text: 'Chat, grids and charts in DataTug.app.' },
      tui: { name: 'Terminal UI', text: 'A full-screen workspace: run datatug.' },
      cli: { name: 'CLI', text: 'One-shot commands for pipelines and scripts, with managed AI built in.' },
      embeds: { name: 'Embeds', text: 'Put a live grid or chart on any page.' },
      agents: { name: 'Coding agents', text: 'Let Claude Code or Codex run DataTug as a tool.' },
      mcp: { name: 'MCP', text: 'Connect any MCP-aware agent.' },
    },
    modelsTitle: 'Your model, or ours.',
    modelsText: 'DataTug AI is not tied to one provider.',
    models: {
      byok: { name: 'Bring your own key', text: 'Use your own API key with the provider you already trust, in the browser or the CLI.' },
      managed: { name: 'Managed AI', text: 'DataTug-managed AI with no key to set up: in the CLI today, in the web app next. Your prompts, the schema and the query text go to the cloud. Row values do not.' },
    },
  },

  bubbles: {
    id: 'bubbles',
    title: 'When an answer needs more than text,',
    accent: 'pop a Bubble.',
    lede: 'A Bubble is a small interactive surface, such as a grid, a chart or an inspector, that appears inside the conversation and composes with others into richer tools. UIBubbles is the open standard for them.',
    frameTitle: 'Chat with Bubbles',
    badge: 'Concept',
    user1: 'Show the top countries as a grid.',
    user2: 'Chart that.',
    user3: 'Why does {name} map to {iso3}?',
    ai1: 'Here are the countries, sorted by sales per million people.',
    ai2: 'Charted, and linked to the grid.',
    ai3: 'Here is the evidence for that mapping.',
    pop: 'Pop a Bubble',
    bubbleNames: { grid: 'Grid', chart: 'Chart', inspector: 'Inspector' },
    gridHead: ['Country', 'Per million'],
    inspectorLines: ['Mapped from "{name}" through project reference data', 'Names checked: {n}. Resolved: {n}.'],
    note: 'This is a hand-built concept of the experience. The Bubble runtime is planned.',
    link: 'About UIBubbles',
  },

  lifecycle: {
    id: 'lifecycle',
    title: 'Knowledge should not reset',
    accent: 'at every stage of development.',
    lede: 'What one stage learns about the data should be there for the next. The aim of DataTug and MeaningGraph is to carry it from first idea to day-to-day support.',
    stagesLabel: 'Software development stages',
    stages: [
      { name: 'Envision', text: 'Explore the data and domain knowledge that already exist.' },
      { name: 'Design', text: 'Define entities, meanings, identifiers, relationships and mappings.' },
      { name: 'Develop', text: 'Developers and agents use what is known, and feed discoveries back.' },
      { name: 'Test', text: 'Investigate failures, compare environments, keep the edge cases you find.' },
      { name: 'Operate', text: 'Support and agents investigate real behaviour with everything learned so far.' },
    ],
    incidentTitle: 'Incident is a state, not a sixth stage.',
    incidentText: 'It can happen while you develop, in test, in staging or in production. An early incident is a gift: it shows a problem before customers do, while it is still cheap to fix.',
    incidentMark: 'Incident possible',
    incidentFlow: 'Each one starts a focused investigation, and what it teaches flows back into the work ahead.',
    saying: 'The best production incident is the one already caught in test.',
  },

  incidentius: {
    id: 'incidentius',
    title: 'Pressure reveals truth.',
    accent: 'Keep it.',
    quote: 'Incidents are high-pressure moments when important truths about systems and data surface. Preserve those truths instead of losing them when the incident ends.',
    roles: [
      { name: 'DataTug', text: 'Helps you investigate while it is happening.' },
      { name: 'MeaningGraph', text: 'Preserves what was established: meanings, relationships and diagnostic knowledge.' },
      { name: 'Incidentius', text: 'Holds the incident itself: the event, the context and the response.' },
    ],
    reuse: 'The idea: discoveries keep their link back to the incident that taught them, and come back in future incidents, in development, in regression tests and in prevention.',
    cta: 'Visit Incidentius.com',
  },

  safety: {
    id: 'safety',
    title: 'Control',
    accent: 'comes first.',
    lede: 'Pointing AI at production data should be safe by design. This is exactly what holds today and what is still ahead, claim by claim.',
    listLabel: 'Safety capabilities and their status',
    items: {
      'local-execution': 'Run DataTug on your own machine, next to your data: queries run locally. With managed AI, your prompts, the schema and the query text go to the cloud. Row values do not.',
      'access-policies': 'Scope what a role may read through policy-enforced saved queries, on SQLite and inGitDB sources today. With no policy set, access is unrestricted, and the terminal database viewer does not apply policies yet.',
      'readonly-connections': 'Connect to a source as read-only, so an investigation cannot change it.',
      'approval-gates': 'Approve an investigation step before it runs, instead of trusting a whole plan at once.',
      'meaning-masking': 'Mask sensitive values on the server, driven by what a field means rather than by its name.',
      'model-data-controls': 'Decide what reaches an external model, down to field level.',
      'audit-trail': 'An audit trail that is the same record as provenance: who or what did this, from which evidence.',
    },
  },

  ecosystem: {
    id: 'ecosystem',
    title: 'How the pieces',
    accent: 'fit.',
    lede: 'You met them one at a time above. Each has one job, and none of them is required to start.',
    youAreHere: 'The workspace',
    visit: 'Visit {name}',
  },

  fit: {
    id: 'fit',
    title: 'Who it is for today,',
    accent: 'and who should wait.',
    lede: 'DataTug is early. Here is who it already serves well, and who should wait.',
    bestTitle: 'Best fit today',
    best: [
      'You investigate data that lives in more than one place.',
      'You switch between terminal and browser and want the same session in both.',
      'You want to bring your own model key, or use managed AI from the CLI.',
      'You like tools you can inspect, script and run yourself.',
      'You would rather shape meaning and provenance with us than wait for them.',
    ],
    // The second reason to wait depends on the build mode (PUBLIC_DEMO_LIVE).
    notDemo: {
      live: 'You need to keep and share an investigation in the app today. Keeping an investigation and cloning the demo project are planned.',
      preview: 'You need a step-by-step evidence trace in the app today. It is in development; this page shows the prototype.',
    },
    notTitle: 'Not the best fit yet',
    not: [
      'You need AI that already knows what your fields mean. MeaningGraph integration is planned.',
      'You need a dashboard builder for many teams. DataTug investigates; it is not a BI suite.',
      'You need managed AI in the browser today. It is in development; bring your own key, or use the CLI.',
      'You want one-click MCP for every agent. The MCP server is planned; the skills plugin and the CLI are available.',
      'You need server-side masking and approval gates for production data. Both are planned.',
    ],
  },

  status: {
    id: 'status',
    title: 'What works today,',
    accent: 'and what is still ahead.',
    lede: 'One list, kept in one place. Every status label on this page reads from it, so the page cannot disagree with itself.',
    legendTitle: 'What the labels mean',
    legend: {
      available: 'Shipped. You can use it today.',
      preview: 'Works from start to finish, but not everywhere yet.',
      'in-development': 'Being built now. Do not plan on it yet.',
      planned: 'Designed and scheduled, not started.',
      exploring: 'An idea we are testing. It may change or be dropped.',
    },
  },

  start: {
    id: 'start',
    title: 'See it first.',
    accent: 'Install when you are convinced.',
    // What the live copy may say is exactly what whoever launches confirms (apps/ai/README.md, deploy-ai.yml).
    live: {
      lede: 'The demo needs no account and no install. Ask a question, see the answer as a grid and a chart, and open the steps behind it.',
      ask: { name: 'Ask', text: 'Run a question in the live demo, with no sign-up.' },
    },
    preview: {
      lede: 'The live demo is in development. Today you can walk through the prototype on this page, or install the CLI and run the real query yourself.',
      ask: { name: 'Ask', text: 'Soon: run a question in the live demo, with no sign-up. Today: the prototype on this page.' },
    },
    install: 'Install the CLI',
    docs: 'Read the docs',
    journeyTitle: 'What happens next',
    journey: {
      inspect: { name: 'Inspect', text: 'Open any step of the investigation and see the result as a grid and a chart.' },
      keep: { name: 'Keep it', text: 'Keeping an investigation, cloning the demo project and connecting your own data are planned.' },
    },
    openSource: 'DataTug is open source under {licence}.',
  },
} as const;

type Widen<T> = T extends string ? string : T extends readonly (infer U)[] ? readonly Widen<U>[] : T extends object ? { -readonly [K in keyof T]: Widen<T[K]> } : T;

/** The shape every locale must satisfy. */
export type Dict = Widen<typeof en>;
