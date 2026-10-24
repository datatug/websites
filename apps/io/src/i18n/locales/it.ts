import type { PowerfulCopy, CommandPageCopy } from "../cli-commands.ts";

export const cliPageCopy = {
  "title": "CLI",
  "description": "L'applicazione da riga di comando di DataTug — TUI per le persone, CLI per pipeline e agenti AI.",
  "eyebrow": "App / CLI",
  "headline": "Un solo binario. Due modalità.",
  "lede": "datatug viene distribuito come un singolo binario con una TUI a schermo intero per le persone e comandi CLI one-shot per pipeline shell e agenti AI.",
  "tuiTitle": "Modalità 1 — TUI (interattiva)",
  "tui": "Interfaccia testuale a schermo intero per le persone. Selettore di progetto, albero dello schema, editor di query, pannello dei risultati, cronologia. Ideale per l'esplorazione ad-hoc su una workstation di sviluppo.",
  "tty": "Richiede un TTY. Terminali supportati: iTerm2, Alacritty, kitty, Terminal.app, Windows Terminal.",
  "cliTitle": "Modalità 2 — CLI con parametri (stdin / stdout)",
  "cli": "Comandi one-shot. Legge i parametri dai flag e (ove applicabile) da stdin. Scrive i risultati su stdout e la diagnostica su stderr; comandi come `query run` scelgono il formato con `--format` (griglia per impostazione predefinita, oppure json, jsonl, csv, yaml) e `compare` dispone di `--json`. Pensata per pipeline shell, job CI, Makefile e agenti AI.",
  "query": "Esegui una query su un URL di database o su una query salvata di un progetto, come JSON, CSV o griglia.",
  "snapshot": "Crea, elenca e ripristina snapshot di progetto / database.",
  "diff": "Confronta due copie di un database: modifiche allo schema, poi ogni riga.",
  "schema": "Stampa schemi, tabelle e colonne di un progetto scansionato come testo o JSON.",
  "reference": "Ogni comando e flag: `datatug -h` e `datatug <command> -h`, e il riferimento CLI nella documentazione."
};

export const aiCopy = {
  "title": "AI",
  "description": "DataTug per agenti AI e assistenti AI alla codifica — esecuzione deterministica sotto intento intelligente.",
  "eyebrow": "AI",
  "headline": "Lascia che l'AI lavori con i tuoi dati, in sicurezza.",
  "lede": "L'AI decide l'intento; DataTug esegue in modo deterministico. Progettato per agenti autonomi e assistenti AI alla codifica, con contratti stabili su cui il modello può fare affidamento.",
  "whyTitle": "Perché una superficie AI, nello specifico?",
  "why": "I LLM sono eccellenti nello scegliere cosa dovrebbe accadere. Non sono affidabili nel produrre SQL libero che venga eseguito in sicurezza su dati di produzione. DataTug colma questo divario con un livello di comandi strutturati che il modello chiama.",
  "waysTitle": "Tre modi per lavorare con DataTug e l'AI",
  "waysAria": "Tre modi per lavorare con DataTug e l'AI",
  "statusesLabel": "Stato delle funzionalità",
  "ways": [
    {
      "title": "Nel tuo browser",
      "text": "Esplora progetti, ispeziona dati, crea query e chatta con l'AI nell'app DataTug ospitata. La chat nel browser può usare la tua chiave del provider o l'AI gestita, a seconda del percorso configurato.",
      "first": "Open DataTug.app",
      "label": "Inizia con"
    },
    {
      "title": "Nel tuo terminale",
      "text": "Usa la TUI interattiva, chatta sui tuoi dati in parole semplici o esegui comandi ripetibili in script e pipeline. I percorsi di chat del browser e del terminale possono passare una sessione tra superfici.",
      "first": "datatug chat",
      "label": "Inizia con"
    },
    {
      "title": "Integrato nel tuo agente AI",
      "text": "Le skill di Claude Code supportano la configurazione del progetto, l'individuazione, le scansioni dello schema e la validazione. Il server MCP locale espone l'individuazione dei progetti, gli schemi e le query SQL salvate. Esplora i risultati SQLite salvati come tabelle e record, ordina e pagina le righe e riesegui query con parametri nell'anteprima per sviluppatori di MCP Apps explorer. Testato con l'host di riferimento per i contributori; consulta la guida MCP per l'ambito supportato.",
      "first": "/plugin marketplace add sneat-co/ai-marketplace",
      "label": "Inizia con"
    }
  ],
  "openApp": "Apri DataTug.app ↗",
  "terminalGuide": "Leggi la guida dell'app da terminale →",
  "skillsGuide": "Guida all'integrazione con Claude Code →",
  "mcpGuide": "Guida alla configurazione MCP →",
  "seeAi": "Scopri i tre modi in azione su DataTug.ai →",
  "installSkills": "Installa il plugin delle skill",
  "integrations": "Integrazioni",
  "featuresTitle": "Funzionalità AI all'interno di questi percorsi",
  "features": "La chat di DataTug è disponibile nel browser e nel terminale. Il query builder e l'individuazione dello schema possono estendersi per includere join suggeriti dall'AI, spiegazioni delle tabelle e query proposte; queste funzionalità sono pianificate.",
  "plannedLabel": "Stato delle funzionalità AI pianificate",
  "sessionHandoff": "Trasferisci una sessione di chat AI tra browser e terminale",
  "compareTitle": "vs assistenti SQL e strumenti di chat DB AI",
  "comparisons": [
    "Nessuna esecuzione SQL libera. Comandi strutturati con parametri tipizzati.",
    "Deterministico: stessa chiamata, stesso risultato. Nessuna temperatura del modello nel percorso di esecuzione.",
    "Sicuro per costruzione: snapshot, dry-run e diff tra DB come primitive.",
    "Osservabile: output interpretabile dalla macchina, codici di uscita stabili, errori espliciti."
  ],
  "compare": "Confronto completo →"
};

export const platformHomeCopy = {
  "title": "DataTug Platform",
  "description": "Una piattaforma aperta per esplorare e comprendere i dati in un browser, da un terminale o con un agente AI.",
  "brand": "THE DATATUG PLATFORM",
  "lighthouseAlt": "Un faro che illumina il porto",
  "headline": "Una piattaforma.",
  "headlineAccent": "Di più dai tuoi dati.",
  "lede": "Esplora, connetti e automatizza i dati con strumenti aperti che funzionano come te. Porta una domanda in un browser, nel terminale o a un agente AI, poi tieni il contesto utile a portata di mano.",
  "choose": "Scegli il tuo modo di entrare",
  "docs": "Leggi la documentazione",
  "proof": [
    "Formati aperti",
    "Workflow locali e ospitati",
    "Costruito per persone e AI"
  ],
  "heroAlt": "Illustrazione di rimorchiatori che collaborano per guidare le navi attraverso un porto nell'ora blu",
  "heroCaption": "Il porto di DataTug · Illustrazione",
  "jumpLabel": "Esplora la piattaforma",
  "jump": [
    "Tre modi per entrare",
    "Formati aperti",
    "Costruito su DataTug",
    "Ecosistema"
  ],
  "waysKicker": "TRE MODI PER ENTRARE NEI TUOI DATI",
  "waysTitle": "Una piattaforma. Scegli il tuo workspace.",
  "waysLede": "La chat AI fa parte sia del workspace browser che dell'app terminale. Le competenze degli agenti, MCP e le viste in-chat sono funzionalità del percorso agente AI, con lo stato mostrato per ciascuna.",
  "showcase": {
    "kicker": "ESPLORA IL WORKSPACE BROWSER",
    "title": "Una dashboard che puoi completare da solo.",
    "body": "Inizia con una dashboard Northwind completa, oppure segui un percorso guidato che aggiunge le sue card una per una. Entrambi i percorsi portano alla stessa board salvata; le modifiche del tutorial restano nella sessione del browser.",
    "link": "Esplora la vetrina della dashboard",
    "pending": "In preparazione"
  },
  "preview": {
    "browserCaption": "Anteprima UI browser",
    "terminalCaption": "Anteprima UI terminale",
    "agentCaption": "Anteprima UI agente",
    "browser": "Anteprima workspace browser",
    "terminal": "Anteprima workspace terminale",
    "agent": "Anteprima strumento agente AI",
    "workspace": "Workspace",
    "source": "Chinook · SQLite",
    "tables": "Tabelle",
    "customer": "Cliente",
    "invoice": "Fattura",
    "queryName": "Spesa totale per paese",
    "question": "Quali paesi hanno la spesa totale più alta?",
    "run": "Esegui",
    "results": "Risultati",
    "country": "Paese",
    "invoices": "Fatture",
    "totalSpend": "Totale",
    "aiChat": "Chat AI",
    "assistant": "DataTug",
    "answer": "Ecco i paesi con la spesa totale più alta.",
    "command": "datatug",
    "agentTitle": "Agente di coding",
    "toolCall": "POST /datatug/exec/run_query",
    "completed": "Risultato illustrativo",
    "toolSummary": "Chinook · Totali fatture · 3 paesi",
    "askFollowUp": "Fai una domanda di follow-up…",
    "countries": [
      "USA",
      "Canada",
      "Francia"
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
      "title": "Nel tuo browser",
      "eyebrow": "DataTug.app",
      "alt": "Illustrazione dell'esplorazione di uno schema dati connesso",
      "body": "Esplora progetti, ispeziona schemi, usa il query builder visuale per trascinare e unire relazioni, visualizza grafici interattivi, collabora con un team e chatta con l'AI. Scegli l'app ospitata o esplora le opzioni self-hosted.",
      "links": [
        "Apri DataTug.app ↗",
        "Modi per usare DataTug"
      ]
    },
    {
      "title": "Nel tuo terminale",
      "eyebrow": "Terminal UI & CLI",
      "alt": "Illustrazione di un flusso di query e terminale",
      "body": "Usa il binario Go standalone per una TUI guidata da tastiera, chat AI, query TugQL, esplorazione e validazione dello schema, oppure comandi scriptabili e dbcopy in workflow ripetibili.",
      "links": [
        "Guida all'app terminale →",
        "Riferimento CLI →"
      ]
    },
    {
      "title": "Integrato nel tuo agente AI",
      "eyebrow": "Skills, MCP & esploratore risultati",
      "alt": "Illustrazione delle integrazioni con agenti AI",
      "body": "Usa le competenze di Claude Code per setup, discovery, scansioni dello schema e validazione. Connetti il server MCP locale per progetti, schemi e query SQL salvate. L'anteprima sviluppatore dell'esploratore MCP Apps aggiunge viste tabella e record, ordinamento, paginazione e riesecuzione con parametri per le query SQLite salvate. Testato con l'host di riferimento per contributori; consulta la guida di setup per l'ambito supportato.",
      "links": [
        "Esplora le competenze su DataTug.ai ↗",
        "Guida all'integrazione con Claude Code →",
        "Guida al setup MCP →",
        "Riferimento API agente →"
      ]
    }
  ],
  "statusesLabel": "Stato delle funzionalità",
  "foundationKicker": "UNA BASE COMUNE",
  "foundationTitle": "Dalla fonte al contesto condiviso.",
  "foundationLede": "DataTug porta il lavoro sui dati in un progetto a cui persone e strumenti possono tornare. Ogni livello si collega al successivo; il supporto esatto per fonti e funzionalità dipende dal percorso di prodotto attuale.",
  "foundationLink": "Scopri come si integra la piattaforma",
  "layers": [
    {
      "title": "Le tue fonti dati",
      "text": "Database, API, file e servizi cloud. L'insieme supportato dipende dal driver e dal flusso di lavoro."
    },
    {
      "title": "Contesto di progetto riutilizzabile",
      "text": "Progetti, schemi, query TugQL e significato di dominio offrono a persone e strumenti un luogo condiviso in cui lavorare."
    },
    {
      "title": "Tre modi per lavorare",
      "text": "Usa l'area di lavoro nel browser, la UI da terminale e la CLI, oppure integra DataTug in un agente AI."
    }
  ],
  "formatsKicker": "FORMATI APERTI",
  "formatsTitle": "Mantieni comprensibile il tuo lavoro sui dati.",
  "formatsIntro": "Le tue definizioni dati, query e metadati semantici appartengono a te. DataTug usa formati leggibili e versionati con Git che i team possono ispezionare, revisionare e riutilizzare.",
  "formats": [
    {
      "title": "Progetti nativi Git",
      "code": ".datatug/",
      "body": "Le definizioni di progetto, gli ambienti e le query salvate possono essere conservati come JSON o YAML leggibili nel tuo repository Git. Crea branch, rivedi le modifiche nelle pull request e ispeziona la cronologia con strumenti familiari.",
      "link": "Scopri i progetti nativi Git"
    },
    {
      "title": "Linguaggio di query TugQL",
      "code": "Tug Query Language · ex DTQL",
      "body": "Un linguaggio portabile per definire query su fonti SQL, NoSQL e file. Supporta parametri, policy di accesso e composizione di query; il supporto alle fonti e i percorsi di esecuzione variano in base alla release.",
      "link": "Scopri il linguaggio di query TugQL"
    },
    {
      "title": "Registro MeaningGraph",
      "code": "Struttura, significato o entrambi",
      "body": "MeaningGraph è un registro aperto per modelli dati e definizioni semantiche. Pubblica un DataModel, un significato o entrambi. ModelSpec resta il formato di modello logico supportato; i collegamenti semantici sono opzionali. L'integrazione con DataTug è pianificata.",
      "link": "Esplora il registro MeaningGraph"
    }
  ],
  "incident": {
    "kicker": "UN PRODOTTO DELLA PIATTAFORMA DATATUG",
    "title": "Gli incidenti portano alla luce la verità. Incidentius la preserva.",
    "body": "Incidentius è un prodotto in arrivo nella piattaforma DataTug, pensato come luogo per preservare un incidente, le sue evidenze e la sua risoluzione, così che le intuizioni operative faticosamente acquisite possano informare ciò che verrà. Si baserà sulle fondamenta investigative di DataTug.app per aiutare gli ingegneri a preservare il contesto mentre gli incidenti si evolvono.",
    "alt": "Illustrazione di un registro aperto per annotare ciò che un incidente insegna",
    "caption": "Apprendimento dagli incidenti · illustrazione",
    "statusTitle": "A che punto è Incidentius",
    "status": [
      "Pagina di atterraggio di Incidentius",
      "Area di lavoro per gli incidenti",
      "Integrazione con il motore DataTug"
    ],
    "state": [
      "Attivo",
      "In sviluppo",
      "Pianificato"
    ],
    "explore": "Esplora Incidentius",
    "docs": "Esplora la documentazione di DataTug"
  },
  "ecosystemKicker": "L'ECOSISTEMA DATATUG",
  "ecosystemTitle": "Progetti connessi, ruoli distinti.",
  "ecosystemIntro": "Questi progetti formano un ecosistema più ampio attorno a DataTug. Ognuno ha il proprio ambito, rilascio e livello di integrazione.",
  "ecosystem": [
    {
      "name": "inGitDB",
      "badge": "Ecosistema DataTug",
      "role": "Un database versionato che memorizza dati strutturati in file di testo sotto Git, progettato per supportare progetti DataTug basati su Git e flussi di lavoro pull-request o CI.",
      "link": "Visita inGitDB"
    },
    {
      "name": "DALgo",
      "badge": "Ecosistema DataTug",
      "role": "Un livello di astrazione del database per Go. DataTug usa DALgo per lavorare con database eterogenei attraverso un'interfaccia condivisa; il comportamento di accesso dipende dalla fonte e dalla policy configurate.",
      "link": "Visita DALgo"
    },
    {
      "name": "SpecScore",
      "badge": "Ecosistema DataTug",
      "role": "Una metodologia di specifica e linting usata nell'ecosistema ingegneristico più ampio per rendere tracciabili requisiti e implementazione.",
      "link": "Visita SpecScore"
    }
  ],
  "ecosystemAlt": "Illustrazione di percorsi dati connessi attraverso un porto",
  "ecosystemCaption": "Percorsi dati connessi · Illustrazione",
  "dependencies": "Visualizza l'elenco delle dipendenze open source",
  "wider": "Anche nell'ecosistema più ampio: MeaningGraph (incluso il formato ModelSpec), OpenVaultDB, UIBubbles e Incidentius.",
  "ctaKicker": "INIZIA DA DOVE SEI",
  "ctaTitle": "Porta una domanda sui dati.",
  "ctaLede": "Installa la CLI, esplora la documentazione o apri l'area di lavoro nel browser. Scegli un percorso e osserva lo stato attuale delle funzionalità mentre procedi.",
  "openApp": "Apri DataTug.app",
  "exploreDocs": "Esplora la documentazione",
  "cliOptions": "Opzioni di installazione della CLI",
  "quickInstall": "INSTALLAZIONE RAPIDA · macOS e Linux",
  "copy": "Copia",
  "copyLabel": "Copia il comando di installazione della CLI per macOS e Linux",
  "windows": "Windows PowerShell:",
  "copied": "Copiato",
  "copyFeedback": "Comando di installazione copiato.",
  "copyFailed": "Copia non riuscita",
  "clipboardFailed": "L'accesso agli appunti è stato bloccato. Seleziona e copia il comando sopra."
};

export const powerfulCopy: PowerfulCopy = {
  "eyebrow": "Comandi potenti",
  "title": "Cinque comandi che vale la pena conoscere",
  "lede": "Questi sono già presenti nel binario oggi. Ognuno di quelli elencati di seguito è stato eseguito su dati di esempio pubblici, e l'output mostrato è quello stampato dal comando.",
  "more": "Leggi la pagina",
  "cards": {
    "compare": {
      "title": "datatug compare",
      "text": "Confronta due copie di un database: prima le modifiche allo schema, poi ogni riga, tabella per tabella. Stampa i conteggi e i campi esatti che differiscono, oppure gli stessi dati in JSON."
    },
    "copy": {
      "title": "datatug db copy / db export",
      "text": "Copia tabelle tra database, oppure esporta un database in file di testo che puoi fare commit su Git. Oggi eseguono il backup, il ripristino e lo spostamento di tabelle senza colonne di date, e la pagina elenca cos'altro sapere prima."
    },
    "queryRun": {
      "title": "datatug query run",
      "text": "Esegui una query su un URL di database e ottieni le righe come JSON, JSONL, CSV o YAML su stdout. Le policy di accesso si applicano a meno che tu non le disattivi."
    },
    "scanShow": {
      "title": "datatug scan e show",
      "text": "Scansiona un database in un progetto DataTug, poi stampa i suoi schemi, tabelle e colonne come testo stabile o JSON che un agente può leggere."
    },
    "skills": {
      "title": "Skill per agenti",
      "text": "Il plugin DataTug fornisce a un agente di coding AI delle skill per la CLI. Sei funzionano oggi (install, init, projects, scan, validate, serve); datasets, queries e il query builder sono nel plugin ma non ancora utilizzabili. Compare, copy, export, query run e show non hanno una skill.",
      "link": "Vedi le skill"
    }
  },
  "queryRunLabel": "Esempio: le righe di una tabella come JSON (il campo $key è un id di record interno che il comando stampa su ogni riga)",
  "checked": "Verificato con datatug {version} il {date}."
};

export const comparePageCopy: CommandPageCopy = {
  "title": "datatug compare",
  "description": "Confronta due database a livello di schema e riga per riga con datatug compare: conteggi, i campi esatti che differiscono e JSON per gli agenti. Output reale su dati di esempio.",
  "eyebrow": "App / CLI / compare",
  "headline": "Scopri esattamente cosa differisce tra due database.",
  "lede": "datatug compare legge lo schema e ogni riga di due copie di un database e ti dice cosa è stato aggiunto, rimosso o modificato. Le persone leggono il testo. Gli agenti e gli script leggono il JSON.",
  "problemTitle": "Il problema che risolve",
  "problem": [
    "Hai ripristinato un backup, eseguito una migrazione o copiato dati tra ambienti, e ti serve la prova che la copia corrisponda, non un conteggio delle righe.",
    "Un database di test o staging si è discostato dal riferimento, e devi sapere quali tabelle e quali campi, non solo che qualcosa è diverso.",
    "Vuoi che un agente risponda a \"cosa è cambiato?\" a partire dai fatti. Il confronto legge ogni riga di ogni tabella e riporta prima le modifiche allo schema, così la risposta non dipende da un campione."
  ],
  "exampleTitle": "Un'esecuzione reale",
  "exampleIntro": "Due copie SQLite del database di esempio pubblico Northwind. La copia di destra ha quattro differenze preimpostate: due prezzi modificati, una categoria aggiunta, uno spedizioniere eliminato e una colonna aggiunta a Regions.",
  "steps": {
    "setup": {
      "label": "1. Crea due copie e inserisci le differenze",
      "text": "Richiede git, curl, sqlite3 e la CLI datatug. Il progetto demo fornisce l'ambiente e il nome del database necessari al comando."
    },
    "run": {
      "label": "2. Confrontale",
      "text": "L'ambiente è dev su entrambi i lati; --left-source e --right-source associano ciascun lato a un URL di database conservato in una variabile d'ambiente, così nessuna stringa di connessione compare nella riga di comando.",
      "outputLabel": "Output, completo"
    }
  },
  "agentsTitle": "Per agenti e script",
  "agentsText": "Aggiungi --json e lo stesso confronto viene restituito come un unico documento JSON: un riepilogo, le modifiche allo schema e una voce per tabella con i relativi conteggi e, con --details, i record che differiscono.",
  "agentSteps": {
    "json": {
      "label": "Richiedi JSON e leggi ciò che ti serve",
      "outputLabel": "Output, completo"
    }
  },
  "agentNotes": [
    "Il codice di uscita è 0 indipendentemente dal fatto che i database differiscano (verificato con questa esecuzione e con una coppia identica). Per bloccare una pipeline, leggi summary dal JSON e fallisci tu stesso quando added, removed o changed non sono zero.",
    "--details limita solo quanti record di esempio vengono stampati o restituiti (--limit, predefinito 100). Ogni riga viene comunque confrontata.",
    "Non esiste ancora una skill DataTug per compare, quindi un agente di coding AI esegue il comando in una shell. Una skill è un seguito."
  ],
  "limitsTitle": "Cosa non dichiara questa pagina",
  "limitsIntro": "L'esempio è SQLite contro SQLite, e questo è tutto ciò che è stato eseguito in questa pagina.",
  "limits": [
    "Il comando legge due database che un progetto DataTug dichiara per i suoi ambienti, e associ ciascun lato con --left-source e --right-source. Non accetta due URL di database nudi.",
    "Le date sono rigorose. Northwind memorizza date come 1968-12-08 (Employees.BirthDate), e compare le legge. Il campione Chinook memorizza 1962-02-18 00:00:00 nelle sue colonne DATETIME, e compare si interrompe con \"unsupported temporal value string\" su Employee.BirthDate (datatug 0.78.0).",
    "Una verifica separata di copie SQLite contro PostgreSQL dei database demo (datatug 0.78.0, DATATUG_PREVIEW_POSTGRES=1, --right-schema) non fa parte di questa pagina e ha rilevato, come limitazioni attuali: compare ha rifiutato le copie Chinook, Northwind e AdventureWorks così come distribuite con \"shared columns have incompatible DALgo types\" (date o datetime contro text, DECIMAL_TEXT contro numeric); ha riportato \"foreign keys differ\" su tabelle le cui chiavi corrispondono (da quella verifica separata; confrontando copie Chinook identiche PostgreSQL contro PostgreSQL non sono emerse differenze di chiavi esterne); è uscito con 0 in presenza di differenze; e, sulle copie PostgreSQL ospitate, ha impiegato circa 9-20 secondi sui database piccoli e circa 65-96 secondi su AdventureWorks.",
    "L'help elenca anche sorgenti BigQuery, mappature di tabelle e chiavi per tabelle rinominate e tabelle senza chiave. Nulla di tutto ciò è stato eseguito per questa pagina, quindi nulla di ciò è promesso qui.",
    "Quei tempi sono misurati su copie PostgreSQL ospitate, quindi sono per lo più tempo di rete, non velocità di compare (un rifiuto richiede circa 0,1 s in locale). Non si dichiara nulla su velocità o scala.",
    "Una colonna presente solo su un lato viene riportata una volta come modifica allo schema e poi anche come valore modificato su ogni riga, come mostrano le righe di Regions sopra (da null a null)."
  ],
  "startTitle": "Provalo",
  "startText": "Installa la CLI, poi esegui i comandi sopra. Per ogni flag esegui datatug compare -h; il riferimento della CLI ha lo stesso elenco.",
  "docsLabel": "Riferimento CLI: datatug compare",
  "back": "Torna alla pagina della CLI",
  "skillsNote": "Usi un agente di coding AI? La pagina delle skill elenca cosa copre il plugin DataTug.",
  "skillsLink": "Skills",
  "checked": "Eseguito con datatug {version} il {date}, solo su dati di esempio pubblici.",
  "pathNote": "I percorsi nell'output registrato sono mostrati come /work, la cartella in cui è stata eseguita l'esecuzione. Nient'altro è stato modificato.",
  "helpHint": "datatug compare -h"
};

export const backupPageCopy: CommandPageCopy = {
  "title": "Copiare ed esportare database",
  "description": "Copia tabelle tra database con datatug db copy, esporta un database in file compatibili con Git con datatug db export e verifica la copia con datatug compare. Funziona oggi per tabelle senza colonne data. Output reale su dati di esempio.",
  "eyebrow": "App / CLI / db copy e db export",
  "headline": "Esegui il backup, ripristina e sposta tabelle senza colonne data, poi verifica la copia.",
  "lede": "datatug db copy copia tabelle da un database a un altro. datatug db export scrive un database come file di testo che puoi mantenere in Git. Esegui datatug compare successivamente e il controllo non dipende dalla fiducia. Oggi questo è affidabile per tabelle senza colonne data; i limiti sono elencati sotto l'esempio.",
  "problemTitle": "Il problema che risolvono",
  "problem": [
    "Backup e ripristino: mantieni una copia di un database come file leggibili in Git e ricaricala in un database quando ti serve.",
    "Migrazione o deployment: sposta tabelle da un ambiente a un altro, tutte o una parte scelta, senza scrivere uno script per ogni tabella.",
    "Fiducia: dopo ogni copia, confronta il risultato con la sorgente riga per riga invece di contare le righe."
  ],
  "exampleTitle": "Un round trip reale",
  "exampleIntro": "Parti dal database di esempio pubblico Northwind, copialo in un secondo file SQLite, esportalo in file inGitDB, ripristina da quei file in un terzo file e confronta ogni risultato con la sorgente.",
  "steps": {
    "setup": {
      "label": "1. Una copia di lavoro dell'esempio",
      "text": "Questo elimina le viste e le quattro tabelle che hanno colonne data o che vi fanno riferimento. Le date sono il primo limite elencato sotto."
    },
    "backup": {
      "label": "2. Copiala in un altro database",
      "text": "Il file SQLite di destinazione deve esistere prima che db copy venga eseguito; un file vuoto creato da sqlite3 è sufficiente.",
      "outputLabel": "Output"
    },
    "verify": {
      "label": "3. Controlla la copia con compare",
      "text": "Ogni riga corrisponde. Le tre righe dello schema sono reali: la copia non porta le chiavi esterne e compare segnala esattamente questo.",
      "outputLabel": "Output, completo"
    },
    "export": {
      "label": "4. Esporta in file che puoi committare",
      "text": "Un file records per tabella, in una cartella che non esiste ancora; la cartella appare solo dopo che ogni tabella è stata scritta.",
      "outputLabel": "Output (le {n} righe di log con timestamp che l'esportazione stampa all'inizio sono omesse)"
    },
    "restore": {
      "label": "5. Ripristina da quei file e confronta di nuovo",
      "text": "Il file ripristinato si confronta allo stesso modo della copia nel passaggio 3: 267 invariati, nulla aggiunto, rimosso o modificato.",
      "outputLabel": "Output, completo"
    },
    "partial": {
      "label": "6. Copia parte di un database",
      "text": "Scegli le tabelle con --include o --exclude e le righe con --where. La prima esecuzione riesce.",
      "outputLabel": "Output"
    },
    "again": {
      "label": "7. Esegui di nuovo la stessa copia",
      "text": "La tabella di destinazione contiene già quelle righe, quindi il comando rifiuta ed esce con 1 a meno che tu non passi --overwrite=recreate o --overwrite=reload.",
      "outputLabel": "Output (stato di uscita 1)"
    }
  },
  "agentsTitle": "Per agenti e script",
  "agentsText": "Entrambi i comandi accettano flag semplici e stampano progressi ed errori su stderr; oggi non hanno --json. Per un verdetto leggibile da macchina, termina con datatug compare --json e leggi il suo summary, come mostrato nella pagina di compare.",
  "agentSteps": {},
  "agentNotes": [
    "Gli errori escono con codice diverso da zero: 1 nel rifiuto sopra, e 4 nei casi di date e file mancante elencati sotto i limiti; una copia riuscita esce con 0.",
    "--progress stampa una riga per tabella su stderr durante la copia.",
    "Non esiste ancora una skill DataTug per db copy o db export."
  ],
  "limitsTitle": "Conosci prima questi limiti",
  "limitsIntro": "Verificato con datatug 0.78.0. Questi sono risultati reali delle esecuzioni su questa pagina, non supposizioni.",
  "limits": [
    "Solo tabelle. Le viste non vengono copiate e le chiavi esterne non vengono trasferite alla copia (compare le segnala come differenze di schema).",
    "Le date non sono ancora sicure. Copiare SQLite in SQLite ha riscritto il testo della data come 1968-12-08 in \"1968-12-08 00:00:00 +0000 UTC\" ed è uscito con 0, e compare poi ha rifiutato di leggere la copia (\"unsupported temporal value string\"). Ecco perché l'esempio elimina Employees e Orders.",
    "Il file SQLite di destinazione deve già esistere. Se non esiste, l'errore dice \"source file does not exist\" e suggerisce di eseguire datatug demo, che non è la soluzione; crea un file vuoto, come fa il passaggio 2.",
    "db export controlla le chiavi esterne e si ferma, senza scrivere nulla, quando manca una tabella a cui puntano.",
    "L'esempio sposta dati SQLite e inGitDB. L'help elenca target PostgreSQL e BigQuery; nessuno è stato eseguito per questa pagina, quindi nessuno è promesso.",
    "Non vengono fornite cifre di velocità o dimensione; nessuna è stata misurata per la pubblicazione."
  ],
  "startTitle": "Provalo",
  "startText": "Installa la CLI, quindi esegui i comandi sopra in una cartella vuota. Per ogni flag esegui datatug db copy -h e datatug db export -h.",
  "docsLabel": "Riferimento CLI: datatug db",
  "back": "Torna alla pagina CLI",
  "skillsNote": "Usi un agente di coding AI? La pagina delle skill elenca cosa copre il plugin DataTug.",
  "skillsLink": "Skill",
  "checked": "Eseguito con datatug {version} il {date}, solo su dati di esempio pubblici.",
  "pathNote": "I percorsi nell'output registrato sono mostrati come /work, la cartella in cui è stata fatta l'esecuzione. L'unica altra modifica è quella indicata al passaggio 4.",
  "helpHint": "datatug db copy -h"
};
