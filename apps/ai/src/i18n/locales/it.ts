import type { Dict } from './en.ts';

export const it: Dict = {
  "meta": {
    "title": "DataTug.ai: dai agenti AI l'accesso ai dati. Non poteri illimitati.",
    "description": {
      "live": "Dai agli agenti AI l'accesso ai tuoi dati senza poteri illimitati: DataTug Perimeter è in costruzione per accesso circoscritto, campi sensibili mascherati e modifiche approvate. Le risposte provenienti da più fonti, con le relative evidenze, funzionano già oggi.",
      "preview": "Dai agli agenti AI l'accesso ai tuoi dati senza poteri illimitati: DataTug Perimeter è in costruzione per accesso circoscritto, campi sensibili mascherati e modifiche approvate. Le risposte provenienti da più fonti funzionano oggi nella CLI."
    },
    "siteDescription": {
      "live": "DataTug.ai: indaga sui dati connessi con l'AI, con le evidenze alla base della risposta.",
      "preview": "DataTug.ai: indaga sui dati connessi con l'AI. Le risposte provenienti da più fonti funzionano oggi nella CLI."
    },
    "notFoundTitle": "Pagina non trovata | DataTug.ai",
    "notFoundHeading": "Questa pagina non è qui.",
    "notFoundText": "Il link potrebbe essere vecchio oppure la pagina potrebbe essersi spostata. Tutto inizia dalla home page.",
    "notFoundCta": "Torna a DataTug.ai"
  },
  "og": {
    "lines": [
      "Dai agli agenti AI l'accesso ai dati.",
      "Non poteri illimitati."
    ],
    "sub": "DataTug Perimeter è in fase di sviluppo per offrire accesso limitato, campi sensibili mascherati e modifiche che approvi tu.",
    "alt": "DataTug.ai: un rimorchiatore che guida una nave portacontainer, con il titolo \"Dai agli agenti AI l'accesso ai dati. Non poteri illimitati.\""
  },
  "hero": {
    "title": "Dai agli agenti AI l'accesso ai dati.",
    "accent": "Non poteri illimitati.",
    "sub": "Con DataTug Perimeter i tuoi agenti avranno un accesso circoscritto ai tuoi database, vedranno i campi sensibili solo mascherati e modificheranno i dati solo dopo la tua approvazione. Inizia già oggi con le skill di DataTug e le policy di accesso nella CLI.",
    "perimeterCta": "Imposta il perimetro per i tuoi agenti",
    "askLabel": "Interroga i tuoi dati con parole semplici",
    "lede": {
      "live": "DataTug è uno workspace in cui tu e l'AI investigate su dati connessi: nella web app, nel terminale o dentro il tuo agente di coding con le {skills}. Risposte provenienti da più fonti, con le relative evidenze, funzionano già oggi. Il significato e la memoria condivisi sono ciò che costruiremo dopo.",
      "preview": "DataTug è uno workspace in cui tu e l'AI investigate su dati connessi: nella web app, nel terminale o dentro il tuo agente di coding con le {skills}. Le risposte provenienti da più fonti funzionano oggi nella CLI. La traccia delle evidenze, il significato e la memoria condivisi sono ciò che costruiremo dopo."
    },
    "skillsLink": "Skill AI di DataTug",
    "proof": {
      "freeCli": "CLI gratuita",
      "freeCliScope": "uso personale e aziendale",
      "version": "CLI {v}"
    },
    "noteAsk": "Chiedi con parole semplici",
    "artAlt": "Un rimorchiatore che guida DATA, una nave portacontainer per data centre senza equipaggio, con i lati a rack di server visibili tra i container.",
    "statsLabel": "La vera demo eseguita, in numeri",
    "stats": {
      "countries": "{n, plural, one {paese} many {paesi} other {paesi}}",
      "sources": "{n, plural, one {fonte unita} many {fonti unite} other {fonti unite}}",
      "tokens": "{n, plural, one {token AI} many {token AI} other {token AI}}",
      "time": "tempo di esecuzione"
    },
    "timeValue": "{s} s",
    "statsCaption": "Dalla vera demo eseguita: una query salvata, nessun modello.",
    "flowLabel": "Un valore, seguito attraverso tre fonti, fino alla risposta",
    "answerStop": {
      "kind": "Risposta",
      "value": "{value} per milione"
    },
    "views": {
      "label": "Una risposta, tre viste",
      "note": "una risposta, tre viste",
      "hint": "Scorri per le altre viste",
      "show": "Mostra: {name}",
      "chart": {
        "name": "Grafico",
        "next": "Fai una domanda di approfondimento"
      },
      "grid": {
        "name": "Griglia dei risultati",
        "title": "Risultato: vendite per milione di persone",
        "next": "Ordinalo e filtralo"
      },
      "trace": {
        "name": "Indagine",
        "title": "Indagine",
        "next": "Ispeziona qualsiasi passaggio"
      },
      "steps": {
        "understand": "Determina di cosa necessita la domanda",
        "country": "BillingCountry indica un paese",
        "sources": "Trova i dati sulla popolazione altrove",
        "mapping": "{total, plural, one {{n} su {total} nome di paese mappato} many {{n} su {total} nomi di paesi mappati} other {{n} su {total} nomi di paesi mappati}}",
        "join": "Tre fonti unite, metrica calcolata"
      },
      "real": "Esecuzione reale"
    }
  },
  "trace": {
    "id": "trace",
    "title": "Come DataTug costruisce una risposta.",
    "accent": "Apri qualsiasi passaggio.",
    "lede": {
      "live": "Non una catena di pensieri: un registro di azioni, decisioni ed evidenze. Prima, esattamente ciò che ha fatto la vera esecuzione. Poi l'indagine come la mostra DataTug, con i passaggi che dipendono ancora da funzionalità future contrassegnati.",
      "preview": "Non una catena di pensieri: un registro di azioni, decisioni ed evidenze. Prima, esattamente ciò che ha fatto la vera esecuzione. Poi l'indagine che DataTug è pensato per mostrare."
    },
    "asked": "Hai chiesto: \"{q}\". Questo prototipo mostra l'indagine per la domanda preparata qui sotto. Non esegue la tua domanda.",
    "real": {
      "title": "Cosa ha fatto la vera esecuzione",
      "badge": "Esecuzione demo reale",
      "intro": "La CLI di DataTug ha eseguito una query TugQL salvata. Unisce tre fonti e non chiama alcun modello.",
      "facts": {
        "invoices": "{n, plural, one {fattura Chinook letta} many {fatture Chinook lette} other {fatture Chinook lette}}",
        "aliases": "{n, plural, one {nome di paese nella tabella degli alias} many {nomi di paese nella tabella degli alias} other {nomi di paese nella tabella degli alias}}",
        "exact": "{n, plural, one {è uguale al nome ISO} many {sono uguali al nome ISO} other {sono uguali al nome ISO}}",
        "manual": "{n, plural, one {abbinato a mano} many {abbinati a mano} other {abbinati a mano}}",
        "population": "{n, plural, one {record di popolazione della Banca Mondiale nello snapshot} many {record di popolazione della Banca Mondiale nello snapshot} other {record di popolazione della Banca Mondiale nello snapshot}}",
        "rows": "{n, plural, one {riga di risultato, una per paese} many {righe di risultato, una per paese} other {righe di risultato, una per paese}}",
        "tokens": "{n, plural, one {token AI} many {token AI} other {token AI}}"
      },
      "commandLabel": "Comando",
      "logLabel": "Cosa ha stampato",
      "reproduce": "Riproducilo: {repo}, commit {commit}, DataTug CLI {version}."
    },
    "target": {
      "title": {
        "live": "Cosa mostra l'indagine",
        "preview": "Cosa mostrerà il prodotto"
      },
      "badge": {
        "live": "Passaggi reali e pianificati",
        "preview": "Prototipo"
      },
      "intro": {
        "live": "La stessa domanda come indagine in DataTug.app. Ogni passaggio è contrassegnato: o è avvenuto nella vera esecuzione, oppure dipende da una funzionalità ancora futura, mostrata con il suo stato.",
        "preview": "La stessa domanda come indagine in DataTug.app. Ogni passaggio è contrassegnato: o è avvenuto nella vera esecuzione, oppure è un comportamento che stiamo costruendo, con il suo stato."
      },
      "frameTitle": "Indagine: vendite musicali rispetto alla popolazione",
      "question": "Quali paesi acquistano più musica rispetto alla loro popolazione?",
      "summary": "Passaggi: {n}. Nella vera esecuzione: {real}. Comportamento previsto: {target}.",
      "realTag": "Nella vera esecuzione",
      "targetTag": "Comportamento previsto",
      "expandAll": "Espandi tutto",
      "collapseAll": "Comprimi tutto",
      "openMeaning": "Ispeziona questo valore",
      "openResult": "Vedi il risultato",
      "noModel": "Nessun modello",
      "stateAttention": "Da riconciliare",
      "legendLabel": "Da dove proviene la conoscenza",
      "note": {
        "live": "I passaggi contrassegnati come \"Nella vera esecuzione\" sono avvenuti. I passaggi contrassegnati come \"Comportamento previsto\" dipendono da funzionalità ancora future, e ognuno riporta il proprio stato.",
        "preview": "La vista della traccia è un prototipo di come DataTug.app presenterà un'indagine. Non è ancora nel prodotto."
      }
    },
    "facts": {
      "table": "Tabella",
      "measure": "Misura",
      "dimension": "Raggruppato per",
      "field": "Campo",
      "meaning": "Significato",
      "values": "Valori distinti",
      "source": "Fonte",
      "dataset": "Dataset",
      "chinook": "Dice Chinook",
      "isoKey": "Chiave paese ISO",
      "isoName": "Nome ISO",
      "mapping": "Dati di riferimento",
      "resolved": "Risolto",
      "exact": "Uguale al nome ISO",
      "manual": "Abbinato a mano",
      "path": "Percorso di join",
      "mechanism": "Come viene deciso",
      "rows": "Righe",
      "formula": "Formula",
      "tokens": "Token AI usati"
    },
    "sources": {
      "worldBank": "Banca Mondiale",
      "chinookAndWorldBank": "Chinook + Banca Mondiale"
    },
    "mechanisms": {
      "jev": "Proposto da Jev, un modello decisionale di TypeSafe AI, poi verificato rispetto allo schema",
      "meaninggraph": "Cercato in MeaningGraph",
      "directory": "Trovato tramite OVDB Directory",
      "compare": "Una differenza nei dati che l'esecuzione ha letto. L'esecuzione stessa non ha confrontato nulla: è la tabella degli alias a collegare i nomi",
      "reference": "Cercato nei dati di riferimento conservati come file nel progetto",
      "tugql": "Una query TugQL deterministica",
      "arithmetic": "Aritmetica all'interno della query, nessun modello"
    },
    "steps": {
      "understand": {
        "title": "Determina di cosa ha bisogno la domanda.",
        "summary": "Vendite musicali raggruppate per paese: la tabella Invoice, il suo Total e il suo BillingCountry. Nella vera esecuzione una persona li ha scelti scrivendo la query. Nel prodotto, Jev, un modello decisionale di TypeSafe AI, li proporrà e lo schema li verificherà."
      },
      "country": {
        "title": "Riconosce BillingCountry come un paese.",
        "summary": "MeaningGraph dirà che questo campo significa Geo.Country, così nessuno deve indovinarlo dal nome della colonna."
      },
      "sources": {
        "title": "Trova dati di popolazione fuori da Chinook.",
        "summary": "Chinook non ha la popolazione. La scoperta automatica da parte di DataTug tramite l'OVDB Directory esistente è pianificata. Nella vera esecuzione lo snapshot della Banca Mondiale era già nel progetto."
      },
      "mismatch": {
        "title": "Le fonti scrivono i paesi in modo diverso.",
        "summary": "Chinook memorizza nomi come \"USA\". I dati di popolazione sono indicizzati per paese ISO. Non possono essere uniti così come sono."
      },
      "mapping": {
        "title": "Una tabella di nomi di paesi li collega.",
        "summary": "{total, plural, =1 {Il nome Chinook è mappato} one {{total} nome Chinook è mappato} many {{total} nomi Chinook sono mappati} other {{total} nomi Chinook sono mappati}} a un paese ISO. Uguali al nome ISO: {exact}. Abbinati a mano: {manual}."
      },
      "join": {
        "title": "Unisce le tre fonti.",
        "summary": "Fatture ad alias a popolazione, in un'unica query TugQL. Nessun modello coinvolto.",
        "snippetLabel": "Dalla query salvata (TugQL)"
      },
      "metric": {
        "title": "Calcola le vendite per milione di persone.",
        "summary": "Una riga per paese, pronta per essere ordinata, filtrata e rappresentata in un grafico. Zero token AI."
      }
    }
  },
  "result": {
    "id": "result",
    "title": "La risposta sono i dati",
    "accent": "con cui puoi continuare a lavorare.",
    "lede": "Ordina, filtra, ridimensiona, seleziona una barra per trovare la riga. La griglia e il grafico sono due viste dello stesso risultato.",
    "frameTitle": "Risultato: vendite per milione di abitanti",
    "badge": "Esecuzione demo reale",
    "note": "La risposta sono dati reali",
    "columns": {
      "country": "Paese",
      "sales": "Vendite, USD",
      "population": "Popolazione ({year})",
      "perMillion": "Vendite per milione di abitanti"
    },
    "chart": {
      "title": "Vendite per milione di abitanti",
      "empty": "Nessuna riga corrisponde al filtro.",
      "axis": "USD per milione di abitanti",
      "showing": "{total, plural, one {Visualizzazione della prima {n} di {total} riga nell'ordine corrente} many {Visualizzazione delle prime {n} di {total} righe nell'ordine corrente} other {Visualizzazione delle prime {n} di {total} righe nell'ordine corrente}}",
      "selectRow": "Seleziona {name} nella griglia"
    },
    "follow": {
      "label": "Una domanda di approfondimento",
      "badge": "Prototipo",
      "question": "Cosa puoi dire di questi dati?",
      "intro": "Tre cose emergono. Ognuna è calcolata dalle righe a cui fa riferimento.",
      "hint": "Passa sopra o seleziona un'osservazione per evidenziare le sue righe nella griglia e nel grafico.",
      "rows": "Righe: {n}",
      "items": {
        "usa": "Gli USA hanno il totale più alto (${sales}) ma si classificano al numero {rank} di {total} per persona: {pm} per milione.",
        "leaders": "{first} e {second} guidano per persona con {a} e {b}, quasi a pari merito.",
        "small": "{n, plural, one {{n} dei primi dieci ha} many {{n} dei primi dieci hanno} other {{n} dei primi dieci hanno}} meno di {limit} milioni di abitanti. {exception} è l'eccezione, con {pop} milioni."
      }
    },
    "gridLabel": "Vendite e popolazione per paese",
    "skipGrid": "Salta la tabella",
    "afterGrid": "Fine della tabella",
    "loading": "Caricamento della griglia interattiva…",
    "hint": "Prova a ordinare per Vendite: gli USA comprano di più, ma si classificano al numero {rank} per persona.",
    "source": "Dall'esecuzione demo reale: vendite Chinook unite alla popolazione della Banca Mondiale (SP.POP.TOTL, {year}). Un risultato registrato, non una query live.",
    "rowCount": "{total, plural, one {{n} di {total} paese} many {{n} di {total} paesi} other {{n} di {total} paesi}}",
    "embedNote": {
      "live": "La griglia usa il tema AG Grid di DataTug del site kit. La demo esegue questa query cross-source nel browser, e anche la CLI la esegue.",
      "preview": "La griglia usa il tema AG Grid di DataTug del site kit. La CLI esegue oggi questa query cross-source; l'esecuzione della stessa query nel browser è in sviluppo."
    }
  },
  "ways": {
    "id": "three-ways",
    "title": "Tre modi per lavorare con DataTug",
    "accent": "L'AI può aiutare in ognuno.",
    "lede": "Usa lo workspace nel browser, l'interfaccia terminale e la CLI, oppure integra DataTug in un agente AI. La chat AI fa parte dei primi due; gli stati rendono chiara ogni integrazione.",
    "label": "Tre modi",
    "illustrative": "Illustrativo",
    "concept": "Concetto",
    "startWith": "Inizia con",
    "untilThen": "Fino ad allora",
    "statusLabel": "Stato",
    "browser": {
      "title": "Nel tuo browser",
      "text": "Esplora i progetti, ispeziona gli schemi e chatta sui tuoi dati in DataTug.app. Usa una chiave del modello fornita da te e porta la stessa indagine nel terminale.",
      "surface": "DataTug.app · Chat AI",
      "session": "Sessione",
      "answer": "Ha unito le vendite Chinook con la popolazione della Banca Mondiale.",
      "both": "Continua questa indagine nel terminale",
      "more": "Apri DataTug.app"
    },
    "terminal": {
      "title": "Nel tuo terminale",
      "text": "Esplora con l'app da terminale guidata dalla tastiera, chatta con l'AI o esegui comandi ripetibili in script e pipeline.",
      "surface": "Interfaccia terminale",
      "command": "datatug chat",
      "question": "Quali paesi acquistano più musica pro capite?",
      "answer": "Ha unito le vendite Chinook con la popolazione della Banca Mondiale.",
      "result": "{countries, plural, one {{countries} paese} many {{countries} paesi} other {{countries} paesi}} · {sources, plural, one {{sources} fonte} many {{sources} fonti} other {{sources} fonti}}",
      "more": "Leggi la guida all'app da terminale"
    },
    "agent": {
      "title": "Integrato nel tuo agente AI",
      "text": "Le skill di Claude Code supportano la configurazione del progetto, la scoperta, le scansioni degli schemi e la validazione. Collega gli strumenti MCP per schemi e query salvate. L'anteprima per sviluppatori di MCP Apps explorer aggiunge viste tabella e record, ordinamento, paginazione e riesecuzione con parametri per le query SQLite salvate. Testato con l'host di riferimento per i contributori; segui la guida di configurazione MCP per l'ambito supportato.",
      "surface": "Il tuo agente",
      "installed": "Le skill per la CLI datatug sono installate.",
      "running": "In esecuzione",
      "done": "Fatto. Il risultato è tornato nella conversazione.",
      "more": "Scopri le skill e come installarle",
      "commands": "Comandi che un agente può eseguire"
    },
    "build": {
      "title": "Un assistente dove costruisci",
      "text": "Join suggeriti, una spiegazione semplice di una tabella e una query proposta, dentro il query builder e la scoperta degli schemi. È pianificato, non ancora realizzato; fino ad allora la chat può già proporre join lungo le chiavi esterne del tuo schema.",
      "surface": "Query builder",
      "from": "Da",
      "join": "Join",
      "suggested": "Join suggerito, per chiave esterna",
      "add": "Aggiungi",
      "explainTitle": "Informazioni su questa tabella",
      "explain": "Una riga per vendita, collegata a un cliente.",
      "propose": "Proponi una query",
      "askPlaceholder": "Chiedi informazioni su queste tabelle"
    }
  },
  "skills": {
    "id": "skills",
    "meta": {
      "title": "Plugin Skills per agenti di programmazione | DataTug.ai",
      "description": "Installa il plugin DataTug skills in Claude Code così il tuo agente può usare la CLI datatug. Cosa fa ogni skill e quali non sono ancora pronte."
    },
    "back": "I tre modi per usare DataTug con l'AI",
    "eyebrow": "Plugin Skills",
    "title": "Dai al tuo agente di programmazione",
    "accent": "le skill DataTug.",
    "lede": "Il plugin insegna a un agente di programmazione come usare la CLI datatug. Aggiungi il marketplace una volta, installa il plugin, poi chiedi con parole semplici.",
    "commandsLink": "Comandi che il tuo agente può eseguire senza una skill",
    "cli": {
      "id": "skills-cli",
      "title": "Prima, la CLI.",
      "accent": "Le skill la eseguono.",
      "lede": "Ogni skill chiama la CLI datatug, quindi deve essere installata e nel PATH prima che le skill possano fare qualsiasi cosa.",
      "link": "Come installare la CLI",
      "check": "Verifica che ci sia:"
    },
    "install": {
      "id": "skills-install",
      "title": "Installa il plugin",
      "accent": "in Claude Code.",
      "lede": "Esegui questi due comandi dentro Claude Code. Nient'altro da configurare.",
      "steps": {
        "marketplace": {
          "title": "Aggiungi il marketplace",
          "text": "Una volta per macchina. Indica a Claude Code dove si trova il plugin di DataTug."
        },
        "plugin": {
          "title": "Installa il plugin",
          "text": "Le skill DataTug sono quindi disponibili in qualsiasi sessione di Claude Code."
        },
        "verify": {
          "title": "Verifica che funzioni",
          "text": "Chiedi al tuo agente:",
          "prompt": "Elenca i miei progetti DataTug.",
          "expect": "Usa la skill projects per elencare i progetti DataTug registrati su questa macchina. Una lista vuota significa solo che non ne sono ancora registrati."
        }
      },
      "noCliBefore": "Non hai ancora la CLI? Esegui",
      "noCliAfter": "in Claude Code. Mostra come installare la CLI per il tuo sistema e non esegue mai l'installer stesso."
    },
    "agents": {
      "id": "skills-agents",
      "title": "Con quali agenti",
      "accent": "funziona.",
      "lede": "Oggi Claude Code e DeepSeek Harness. Gli altri non sono ancora pronti.",
      "linkLabel": "Guida all'installazione",
      "items": {
        "claude": {
          "name": "Claude Code",
          "text": "Installalo con i due comandi sopra."
        },
        "harness": { "name": "DeepSeek Harness", "text": "Installa il plugin DataTug in DeepSeek Harness: una scheda DataTug nella barra laterale destra e uno strumento `datatug` per l'agente." },
        "codex": {
          "name": "Codex",
          "text": "Elencato nel catalogo Codex del marketplace, ma non ancora testato in Codex. Il repository del plugin ha un manifest Codex."
        },
        "cursor": {
          "name": "Cursor",
          "text": "Non è ancora installabile da questo marketplace. Il repository del plugin ha un manifest che Cursor può leggere, che non è stato testato in Cursor."
        }
      }
    },
    "list": {
      "id": "skills-list",
      "title": "Cosa può fare il tuo agente",
      "accent": "con esso.",
      "lede": "Una skill per ogni parte della CLI coperta dal plugin. Ognuna indica se funziona oggi: le skill sono pronte solo quanto i comandi CLI che stanno dietro.",
      "label": "Skill nel plugin",
      "dependsOn": "Dipende da",
      "items": {
        "install": {
          "text": "Mostra come installare la CLI datatug quando manca. Non esegue mai l'installer."
        },
        "init": {
          "text": "Crea un nuovo progetto DataTug in una cartella che scegli."
        },
        "projects": {
          "text": "Elenca i progetti DataTug registrati su questa macchina e ne registra uno che hai già."
        },
        "scan": {
          "text": "Legge la struttura di un database (tabelle, colonne, chiavi) in un progetto, così lo schema può essere versionato."
        },
        "validate": {
          "text": "Verifica che un progetto sia ben formato, prima di fare commit o in CI."
        },
        "serve": {
          "text": "Avvia il server locale DataTug a cui si connette l'app web."
        },
        "datasets": {
          "text": "Elenca i dataset di un progetto, mostra la definizione di un dataset e ne stampa le righe.",
          "note": "I comandi CLI che stanno dietro non possono ancora ricevere quale progetto usare, quindi si fermano con un errore. Non fare affidamento su di esso."
        },
        "queries": {
          "text": "Elenca ed esegue le query salvate di un progetto.",
          "note": "`datatug queries` ora elenca le query salvate di un progetto, ma i passaggi della skill per eseguirne una indicano un sottocomando che non esiste. Le query salvate si eseguono oggi con `datatug query run`, che nessuna skill copre."
        },
        "builder": {
          "text": "Costruisce con te una query in sola lettura in conversazione, mentre la query si mostra live nell'app web DataTug.",
          "note": "Richiede schede del query builder e strumenti di editing interattivo. Il server MCP locale espone la scoperta dello schema e le query SQL salvate; non implementa questo contratto UI."
        }
      }
    },
    "source": {
      "id": "skills-source",
      "title": "Leggi il sorgente",
      "plugin": "Il plugin su GitHub",
      "marketplace": "Il marketplace su GitHub"
    }
  },
  "commands": {
    "id": "commands",
    "meta": {
      "title": "Comandi CLI che il tuo agente può eseguire | DataTug.ai",
      "description": "Confronta due database, esegui il backup e sposta tabelle senza colonne data (oggi), esegui una query e leggi uno schema: comandi CLI DataTug che un agente AI può eseguire oggi, con output JSON dove esiste e una nota onesta su quali hanno una skill."
    },
    "back": "I tre modi per usare DataTug con l'AI",
    "eyebrow": "Comandi CLI",
    "title": "Comandi che il tuo agente può eseguire",
    "accent": "con o senza una skill.",
    "lede": "Un agente di programmazione AI può eseguire qualsiasi comando datatug in una shell. Questi sono quelli che vale la pena conoscere: ognuno è stato eseguito su dati di esempio pubblici, e ognuno ha output reale su datatug.io.",
    "list": {
      "id": "commands-list",
      "title": "Quattro cose",
      "accent": "che gli agenti chiedono.",
      "lede": "Cosa fa ogni comando, come un agente legge il risultato e se il plugin ha una skill per esso oggi.",
      "label": "Comandi",
      "skillYes": "Ha una skill",
      "skillNo": "Ancora nessuna skill",
      "skillPart": "Scan ha una skill; show no",
      "read": "Leggi la pagina con output reale",
      "items": {
        "compare": {
          "title": "Confronta due database",
          "text": "Legge lo schema e ogni riga di due copie di un database e riporta cosa è stato aggiunto, rimosso o modificato.",
          "agent": "Aggiungi `--json`: un documento con un riepilogo, le modifiche allo schema e un record di ogni differenza. Il codice di uscita è 0 anche quando i database differiscono, quindi l'agente legge il riepilogo per decidere."
        },
        "copy": {
          "title": "Backup, ripristino e spostamento di tabelle senza colonne data",
          "text": "Copia tabelle tra database, o esporta un database in file di testo che appartengono a Git. Confronta il risultato con la sorgente per dimostrarlo.",
          "agent": "Questi stampano progressi ed errori su stderr e non hanno `--json` oggi. Termina con `datatug compare --json` per un verdetto che l'agente può leggere. Date e chiavi esterne hanno limiti noti, elencati nella pagina."
        },
        "queryRun": {
          "title": "Esegui una query, ottieni righe",
          "text": "Esegue una query su un URL di database e stampa le righe come JSON, JSONL, CSV o YAML su stdout. Le politiche di accesso si applicano a meno che non siano disattivate.",
          "agent": "Usa `--format json` e leggi stdout. Le politiche applicate sono riportate su stderr, così l'agente vede cosa è stato trattenuto."
        },
        "scanShow": {
          "title": "Leggi la struttura di un database",
          "text": "Scansiona un database in un progetto DataTug, poi stampa i suoi schemi, tabelle, colonne e chiavi primarie.",
          "agent": "`datatug show --format json` stampa lo stesso elenco come un documento JSON; la forma testuale è stabile, quindi due esecuzioni possono essere confrontate."
        }
      }
    },
    "json": {
      "id": "commands-json",
      "title": "Cosa legge un agente",
      "accent": "da compare.",
      "lede": "Il JSON dall'esecuzione di compare su datatug.io: due copie di Northwind, e nella copia di destra due prezzi sono cambiati, una categoria è stata aggiunta, uno spedizioniere è stato eliminato e una colonna è stata aggiunta. Uno spedizioniere è mostrato sotto.",
      "command": "Il comando",
      "output": "L'output"
    },
    "gap": {
      "id": "commands-gap",
      "title": "Dove il plugin si ferma.",
      "accent": "Per ora.",
      "lede": "Il plugin ha skill per install, init, projects, scan, validate e serve. Compare, copy ed export, query run e show non hanno una skill, quindi un agente li esegue in una shell. Una skill per ciascuno è un follow-up, non qualcosa su cui fare affidamento oggi.",
      "link": "Vedi ogni skill e il suo stato"
    },
    "checked": "Eseguito con datatug {version} il {date}, solo su dati di esempio pubblici. Affermazioni su altri database, velocità e scala non sono fatte qui."
  },
  "meaning": {
    "id": "meaning",
    "title": "Dai un significato all'AI,",
    "accent": "non solo lo schema.",
    "lede": "Uno schema dice che BillingCountry è testo. Un significato dice che è un paese, che altri sistemi conoscono come IE o IRL, e quanto siamo sicuri di ciascun fatto. Questo è il compito di MeaningGraph. Collegarlo a DataTug è pianificato.",
    "points": [
      {
        "title": "La conoscenza ha una fonte",
        "text": "Ogni fatto indica se proviene dallo schema, da una persona, dai dati o da un modello."
      },
      {
        "title": "Funziona in entrambe le direzioni",
        "text": "DataTug leggerà MeaningGraph prima di interrogare un modello e riscriverà ciò che confermi."
      },
      {
        "title": "Il significato attraversa i sistemi",
        "text": "Lo stesso paese può essere un nome, un alias, un codice ISO. Il significato è ciò che li collega."
      }
    ],
    "frameTitle": "Un valore, seguito attraverso tre fonti",
    "badge": "Valori reali, vista concettuale",
    "pickLabel": "Segui questo valore",
    "pickHelp": "Scegli un paese come lo memorizza Chinook.",
    "graphLabel": "Come un valore si collega tra le fonti",
    "nodeHint": "Seleziona un nodo per vedere la sua evidenza.",
    "evidenceTitle": "Evidenza",
    "conceptTag": "Concetto",
    "note": "un valore, tre fonti",
    "nodes": {
      "source": {
        "kind": "Valore Chinook",
        "sub": "Invoice.BillingCountry"
      },
      "meaning": {
        "kind": "Significato",
        "sub": "cos'è questo valore"
      },
      "alias": {
        "kind": "Riga alias",
        "sub": "country_aliases"
      },
      "iso": {
        "kind": "Codici ISO 3166",
        "sub": "countries"
      },
      "worldbank": {
        "kind": "Banca Mondiale",
        "sub": "population_wb"
      }
    },
    "edges": {
      "means": "significa",
      "resolvesVia": "tramite",
      "hasCodes": "codici",
      "joinsOn": "si unisce su"
    },
    "evidence": {
      "storedAsText": "Memorizzato come testo in Chinook: il valore è il nome \"{name}\", non un codice.",
      "distinct": "Paesi di fatturazione distinti in Chinook: {total}. Ognuno ha una riga alias.",
      "conceptMeaning": "In MeaningGraph questo campo sarebbe dichiarato come Geo.Country. Non esiste ancora un record del genere: questo nodo è un concetto.",
      "aliasExact": "L'alias \"{name}\" coincide con il nome del paese ISO e mappa sulla chiave {key}. Alias come questo: {exact} di {total}.",
      "aliasManual": "L'alias \"{name}\" è stato associato manualmente a \"{iso}\" (chiave {key}), perché i nomi differiscono. Alias che hanno richiesto questo: {manual} di {total}.",
      "isoStandard": "Codici {iso2} e {iso3}, dal record ISO 3166 con la chiave {key}.",
      "seriesDeclared": "Serie della Banca Mondiale SP.POP.TOTL, popolazione totale, {year}.",
      "joinedOnKey": "Unito sulla chiave del paese {key}, che fornisce una popolazione di {pop} milioni."
    },
    "populationLine": "Popolazione {pop} milioni",
    "status": "I valori, la tabella alias e i dati sulla popolazione provengono dall'esecuzione reale. Il nodo di significato Geo.Country è un concetto: l'integrazione con MeaningGraph è pianificata."
  },
  "learn": {
    "id": "learn",
    "title": "Impara mentre lavori,",
    "accent": "e verifica prima di credere.",
    "lede": "Query, join e il modo in cui navighi lasciano evidenze. L'idea: DataTug trasforma le evidenze ripetute in conoscenza che puoi confermare, poi la riutilizza senza interrogare di nuovo un modello.",
    "frameTitle": "Una relazione che DataTug ha notato",
    "badge": "Concetto",
    "evidence": [
      "Usato come paese in ogni query salvata che lo tocca",
      "Valori verificati rispetto all'elenco di riferimento. Corrispondenze: {n} di {n}",
      "Non ancora confermato da nessuno"
    ],
    "confirm": "Conferma per il team",
    "reset": "Annulla",
    "confirmedLine": "Confermato da te. La prossima indagine lo cercherà invece di interrogare un modello.",
    "cycleTitle": "Inferisci una volta. Verifica. Ricorda. Riutilizza.",
    "cycle": [
      {
        "name": "Inferisci",
        "text": "Un pattern o un modello propone cosa significa qualcosa."
      },
      {
        "name": "Verifica",
        "text": "DataTug verifica la proposta rispetto ai dati reali."
      },
      {
        "name": "Ricorda",
        "text": "Ciò che regge viene salvato, con la sua evidenza, nel progetto."
      },
      {
        "name": "Riutilizza",
        "text": "La prossima indagine parte da ciò che è noto."
      }
    ],
    "compoundTitle": "Ogni indagine rende la successiva più intelligente.",
    "compoundLede": "L'obiettivo di progettazione per una domanda posta ancora e ancora:",
    "compound": [
      {
        "when": "Prima volta",
        "text": "Un modello aiuta a pianificare. Una persona conferma la mappatura.",
        "cost": "Chiamate al modello: diverse"
      },
      {
        "when": "Seconda volta",
        "text": "La mappatura viene cercata. Nessun modello per quel passaggio.",
        "cost": "Chiamate al modello: meno"
      },
      {
        "when": "Percorso noto",
        "text": "Ogni passaggio è noto. Questo è ciò che già è la vera esecuzione demo.",
        "cost": "Chiamate al modello: nessuna"
      }
    ],
    "status": "Imparare dal tuo lavoro è un'idea che stiamo testando. Il ciclo è l'obiettivo di progettazione, non un comportamento già rilasciato."
  },
  "decide": {
    "id": "decide",
    "title": "Non ogni passo",
    "accent": "richiede un modello di grandi dimensioni.",
    "lede": "DataTug è progettato per rivolgersi prima al meccanismo affidabile più leggero e per dire quale ha usato: ciò che è già noto, poi un piccolo modello decisionale, poi un modello di grandi dimensioni, poi te.",
    "rungs": [
      {
        "name": "Conoscenza deterministica",
        "when": "quando sappiamo",
        "text": "Schema, significati confermati, dati di riferimento, query salvate. Gratuito, istantaneo, ripetibile."
      },
      {
        "name": "Un modello decisionale leggero",
        "when": "quando possiamo",
        "text": "Jev, un modello decisionale di TypeSafe AI, classifica le tabelle, i campi e i percorsi di join candidati. Lo schema poi verifica la scelta."
      },
      {
        "name": "IA generativa",
        "when": "quando ne abbiamo bisogno",
        "text": "Nuove domande, piani che nessuno ha mai visto, spiegazioni in linguaggio naturale."
      },
      {
        "name": "Una persona",
        "when": "quando la conferma conta",
        "text": "Confermi ciò di cui ci si fiderà da quel momento in poi."
      }
    ],
    "exampleTitle": "Quali tabelle sono rilevanti per questa domanda?",
    "exampleBadge": "Concetto",
    "exampleNote": "Classificate da Jev, un modello decisionale di TypeSafe AI. La tabella scelta viene poi validata rispetto allo schema.",
    "exampleChosen": "Scelta"
  },
  "provenance": {
    "id": "provenance",
    "title": "Umani e IA",
    "accent": "costruiscono la comprensione insieme.",
    "lede": "Non tutta la conoscenza merita la stessa fiducia. DataTug è progettato per mantenere visibile la differenza su ogni affermazione, così puoi distinguere ciò che è stato dichiarato da ciò che è stato ipotizzato.",
    "legendLabel": "Classi di provenienza",
    "exampleBadge": "Esempio",
    "exampleLines": [
      "Visto in query ripetute",
      "Valori verificati rispetto ai dati",
      "Confermato dal team"
    ],
    "exampleCaption": "Il riutilizzo quindi non richiede chiamate al modello."
  },
  "investigate": {
    "id": "investigate",
    "title": "Indaga,",
    "accent": "non generare solo SQL.",
    "lede": "Una query è una mossa in un'indagine. DataTug è costruito attorno a tutto il resto: la domanda, il percorso che hai seguito, le prove e ciò che hai imparato lungo il cammino.",
    "lanesLabel": "Tre modi di lavorare con i dati",
    "lanes": [
      {
        "name": "Un client di database",
        "flow": [
          "Tu",
          "SQL",
          "Database"
        ]
      },
      {
        "name": "Un client di database con AI",
        "flow": [
          "Tu o un agente",
          "SQL generato",
          "Database"
        ]
      },
      {
        "name": "DataTug",
        "flow": [
          "Tu + AI",
          "Indagine",
          "Significato",
          "Dati connessi",
          "Prove",
          "Conoscenza riutilizzabile"
        ]
      }
    ],
    "waysTitle": "Vie d'accesso",
    "ways": [
      "Linguaggio naturale",
      "SQL",
      "TugQL",
      "Navigazione",
      "Griglie",
      "Grafici",
      "CLI",
      "TUI",
      "Agenti"
    ],
    "waysText": "Si completano a vicenda. Usa quello più rapido per il passo successivo, che tu scriva SQL o meno.",
    "differsTitle": "Cosa è diverso",
    "differs": {
      "meaning": {
        "title": "L'agente vede il significato",
        "text": "Non solo i nomi di tabelle e colonne, ma ciò che rappresentano."
      },
      "sources": {
        "title": "Funziona tra le fonti",
        "text": "Unisci un database con un dataset esterno in un'unica query."
      },
      "memory": {
        "title": "Ricorda tra le sessioni",
        "text": "Ciò che hai confermato è lì la volta successiva, con le sue prove."
      },
      "session": {
        "title": "Una sessione, tre interfacce",
        "text": "Web, terminal UI e CLI lavorano sulla stessa sessione."
      }
    }
  },
  "data": {
    "id": "data",
    "title": "Non far indovinare all'AI",
    "accent": "ciò che può cercare.",
    "lede": "Chinook dice \"USA\", i dati sulla popolazione dicono \"us\", e ISO chiama lo stesso paese USA e \"United States\". Questo è un fatto da cercare, non qualcosa che un modello debba ricalcolare a ogni domanda. Quindi tienilo come tabella: memorizzato una volta, versionato, revisionato come il codice.",
    "mapTitle": "Dati di riferimento: country_aliases",
    "mapBadge": "Dati demo reali",
    "mapColumns": [
      "alias",
      "paese",
      "come è stato associato"
    ],
    "matchExact": "corrisponde al nome ISO",
    "matchManual": "associato manualmente",
    "mapCaption": "I tre nomi che hanno richiesto una persona, e uno che non l'ha richiesta. La mappatura è un dato di prima classe, non qualcosa che un modello re-inferisce a ogni domanda.",
    "fileTitle": "La stessa riga, come file in Git",
    "fileBadge": "File reale",
    "note": "revisionabile in una pull request",
    "kindsTitle": "Quattro tipi di dati d'indagine durevoli",
    "kinds": [
      {
        "name": "Dati di riferimento",
        "text": "Paesi, valute, id interni e standard, mappature di stato, lookup."
      },
      {
        "name": "Snapshot",
        "text": "Copie puntuali per incidenti, test falliti, prove di migrazione e fixture di regressione."
      },
      {
        "name": "Dati in cache",
        "text": "Dati esterni o costosi conservati così da essere recuperati una volta, non a ogni esecuzione."
      },
      {
        "name": "Dati di sessione",
        "text": "Record selezionati, transazioni sospette, join intermedi e mappature temporanee."
      }
    ],
    "homesTitle": "Dove risiede",
    "homes": {
      "ingitdb": {
        "text": "inGitDB è attivo oggi: file leggibili dall'uomo in Git che si possono ramificare, revisionare in una pull request e riprodurre in CI. La gestione dei dati di progetto in questo modo dall'interno di DataTug è prevista."
      },
      "ovdb": {
        "text": "OVDB e la sua Directory pubblica sono attivi oggi, offrendo un modo comune per scoprire e descrivere fonti di database molto diverse. La scoperta automatica delle fonti all'interno di DataTug tramite la Directory è prevista."
      }
    }
  },
  "interfaces": {
    "id": "interfaces",
    "title": "Una sola intelligenza,",
    "accent": "molte interfacce.",
    "lede": "La sessione appartiene a DataTug, non all'interfaccia. Inizia nel terminale, apri la griglia nel browser e torna con lo stesso contesto. O il contrario.",
    "termTitle": "Terminale",
    "webTitle": "DataTug.app",
    "illustrative": "Illustrativo",
    "term": {
      "session": "Sessione",
      "synced": "sincronizzato",
      "done": "Chinook unito con la popolazione della Banca Mondiale.",
      "open": "o  apri la griglia nel browser"
    },
    "web": {
      "session": "Sessione",
      "resumed": "Ripresa dal tuo terminale",
      "back": "Torna al terminale quando vuoi; è la stessa sessione."
    },
    "note": "stessa sessione, entrambi i posti",
    "channelsTitle": "Script e viste incorporate",
    "channels": {
      "cli": {
        "name": "CLI",
        "text": "Comandi one-shot per pipeline e script, con AI gestita integrata."
      },
      "embeds": {
        "name": "Embed",
        "text": "Inserisci una griglia o un grafico live su qualsiasi pagina."
      }
    },
    "modelsTitle": "Il tuo modello, o il nostro.",
    "modelsText": "DataTug AI non è legato a un unico provider.",
    "models": {
      "byok": {
        "name": "Porta la tua chiave",
        "text": "Usa la tua chiave API con il provider di cui ti fidi già, nel browser o nella CLI."
      },
      "managed": {
        "name": "AI gestita",
        "text": "AI gestita da DataTug senza chiavi da configurare: nella CLI e nell'app web. I tuoi prompt, lo schema e il testo della query vanno nel cloud. I valori delle righe no."
      }
    }
  },
  "bubbles": {
    "id": "bubbles",
    "title": "Quando una risposta ha bisogno di più del testo,",
    "accent": "fai apparire una Bubble.",
    "lede": "Una Bubble è una piccola superficie interattiva, come una griglia, un grafico o un ispettore, che appare all'interno della conversazione e si compone con le altre per creare strumenti più ricchi. UIBubbles è lo standard aperto per le Bubble.",
    "frameTitle": "Chatta con le Bubble",
    "badge": "Concetto",
    "user1": "Mostrami i paesi principali come griglia.",
    "user2": "Trasformalo in un grafico.",
    "user3": "Perché {name} corrisponde a {iso3}?",
    "ai1": "Ecco i paesi, ordinati per vendite per milione di persone.",
    "ai2": "Grafico creato e collegato alla griglia.",
    "ai3": "Ecco le prove per quella corrispondenza.",
    "pop": "Fai apparire una Bubble",
    "bubbleNames": {
      "grid": "Griglia",
      "chart": "Grafico",
      "inspector": "Ispettore"
    },
    "gridHead": [
      "Paese",
      "Per milione"
    ],
    "inspectorLines": [
      "Mappato da \"{name}\" tramite i dati di riferimento del progetto",
      "Nomi verificati: {n}. Risolti: {n}."
    ],
    "note": "Questo è un concetto creato a mano dell'esperienza. Il runtime delle Bubble è in programma.",
    "link": "Informazioni su UIBubbles"
  },
  "lifecycle": {
    "id": "lifecycle",
    "title": "La conoscenza non dovrebbe azzerarsi",
    "accent": "in ogni fase dello sviluppo.",
    "lede": "Ciò che una fase apprende sui dati dovrebbe essere disponibile per la successiva. L'obiettivo di DataTug e MeaningGraph è trasportarlo dall'idea iniziale al supporto quotidiano.",
    "stagesLabel": "Fasi dello sviluppo software",
    "stages": [
      {
        "name": "Immagina",
        "text": "Esplora i dati e la conoscenza del dominio già esistenti."
      },
      {
        "name": "Progetta",
        "text": "Definisci entità, significati, identificatori, relazioni e mappature."
      },
      {
        "name": "Sviluppa",
        "text": "Sviluppatori e agenti usano ciò che è noto e alimentano le scoperte."
      },
      {
        "name": "Testa",
        "text": "Investiga i fallimenti, confronta gli ambienti, conserva i casi limite che trovi."
      },
      {
        "name": "Opera",
        "text": "Supporto e agenti indagano il comportamento reale con tutto ciò che è stato appreso finora."
      }
    ],
    "incidentTitle": "L'incidente è uno stato, non una sesta fase.",
    "incidentText": "Può verificarsi durante lo sviluppo, nei test, nello staging o in produzione. Un incidente precoce è un dono: mostra un problema prima dei clienti, quando è ancora economico da risolvere.",
    "incidentMark": "Incidente possibile",
    "incidentFlow": "Ognuno avvia un'indagine mirata, e ciò che insegna confluisce nel lavoro successivo.",
    "saying": "Il miglior incidente in produzione è quello già intercettato nei test."
  },
  "incidentius": {
    "id": "incidentius",
    "title": "La pressione rivela la verità.",
    "accent": "Conservala.",
    "quote": "Gli incidenti sono momenti ad alta pressione in cui emergono verità importanti su sistemi e dati. Conserva quelle verità invece di perderle quando l'incidente finisce.",
    "roles": [
      {
        "name": "DataTug",
        "text": "Ti aiuta a indagare mentre l'incidente è in corso."
      },
      {
        "name": "MeaningGraph",
        "text": "Conserva ciò che è stato stabilito: significati, relazioni e conoscenza diagnostica."
      },
      {
        "name": "Incidentius",
        "text": "Custodisce l'incidente stesso: l'evento, il contesto e la risposta."
      }
    ],
    "reuse": "L'idea: le scoperte mantengono il legame con l'incidente che le ha insegnate, e ritornano negli incidenti futuri, nello sviluppo, nei test di regressione e nella prevenzione.",
    "cta": "Visita Incidentius.com"
  },
  "safety": {
    "id": "safety",
    "title": "Il controllo",
    "accent": "viene prima.",
    "lede": "Puntare l'IA sui dati di produzione dovrebbe essere sicuro fin dalla progettazione. Questo è esattamente ciò che vale oggi e ciò che è ancora in arrivo, affermazione per affermazione.",
    "listLabel": "Funzionalità di sicurezza e il loro stato",
    "items": {
      "local-execution": "Esegui DataTug sulla tua macchina, accanto ai tuoi dati: le query vengono eseguite localmente. Con l'IA gestita, i tuoi prompt, lo schema e il testo delle query vanno nel cloud. I valori delle righe no.",
      "access-policies": "Limita ciò che un ruolo può leggere tramite query salvate soggette a policy, oggi sulle sorgenti SQLite e inGitDB. Senza policy impostate, l'accesso è illimitato, e il visualizzatore di database da terminale non applica ancora le policy.",
      "readonly-connections": "Connettiti a una sorgente in sola lettura, così un'indagine non può modificarla.",
      "approval-gates": "Approva un passaggio dell'indagine prima che venga eseguito, invece di fidarti di un intero piano in una volta.",
      "meaning-masking": "Mascherа i valori sensibili sul server, guidato da ciò che un campo significa anziché dal suo nome.",
      "model-data-controls": "Decidi cosa raggiunge un modello esterno, fino al livello del campo.",
      "audit-trail": "Una traccia di audit che è lo stesso registro della provenienza: chi o cosa ha fatto questo, da quali prove."
    }
  },
  "ecosystem": {
    "id": "ecosystem",
    "title": "Come si incastrano",
    "accent": "i pezzi.",
    "lede": "Li hai incontrati uno per uno qui sopra. Ognuno ha un compito, e nessuno è obbligatorio per iniziare.",
    "youAreHere": "Il workspace",
    "visit": "Visita {name}"
  },
  "fit": {
    "id": "fit",
    "title": "A chi serve oggi,",
    "accent": "e chi dovrebbe aspettare.",
    "lede": "DataTug è agli inizi. Ecco a chi già serve bene, e chi dovrebbe aspettare.",
    "bestTitle": "Ideale oggi",
    "best": [
      "Indaghi su dati che risiedono in più di un posto.",
      "Passi tra terminale e browser e vuoi la stessa sessione in entrambi.",
      "Vuoi usare la tua chiave del modello, oppure usare l'AI gestita nella CLI o nel browser.",
      "Ti piacciono gli strumenti che puoi ispezionare, scriptare ed eseguire da solo.",
      "Preferisci modellare significato e provenienza con noi invece di aspettarli."
    ],
    "notDemo": {
      "live": "Oggi hai bisogno di conservare e condividere un'indagine nell'app. Conservare un'indagine e clonare il progetto demo sono in programma.",
      "preview": "Oggi hai bisogno di una traccia delle evidenze passo passo nell'app. È in sviluppo; questa pagina mostra il prototipo."
    },
    "notTitle": "Non ancora ideale",
    "not": [
      "Ti serve un'AI che sappia già cosa significano i tuoi campi. L'integrazione con MeaningGraph è in programma.",
      "Ti serve un costruttore di dashboard per molti team. DataTug indaga; non è una suite BI.",
      "Vuoi un setup con un clic per ogni agente. Il server MCP locale richiede un daemon DataTug in esecuzione e una configurazione client stdio.",
      "Ti servono mascheramento lato server e gate di approvazione per i dati di produzione. Entrambi sono in programma."
    ]
  },
  "status": {
    "id": "status",
    "title": "Cosa funziona oggi,",
    "accent": "e cosa è ancora in arrivo.",
    "lede": "Questa lista tiene traccia dello stato delle funzionalità di DataTug. La disponibilità dei progetti dell'ecosistema è descritta separatamente.",
    "legendTitle": "Cosa significano le etichette",
    "legend": {
      "available": "Rilasciato. Puoi usarlo oggi.",
      "preview": "Funziona dall'inizio alla fine, ma non ancora ovunque.",
      "in-development": "In costruzione ora. Non farci affidamento per ora.",
      "planned": "Progettato e pianificato, non iniziato.",
      "exploring": "Un'idea che stiamo testando. Potrebbe cambiare o essere scartata."
    }
  },
  "install": {
    "copy": "Copia le istruzioni di installazione",
    "copiedButton": "Copiato",
    "copied": "Copiato. Incollalo nel tuo agente AI.",
    "failed": "Il browser non ha consentito la copia. La frase qui sotto è selezionata: copiala con Ctrl+C o Cmd+C.",
    "fallback": "Incolla questo nel tuo agente AI:",
    "copiesHint": "Copia le istruzioni per il tuo agente AI.",
    "prompt": {
      "skills": "Leggi {url} e seguila per configurare DataTug al posto mio. Chiedimi prima di installare qualsiasi cosa o di modificare le impostazioni.",
      "perimeter": "Leggi {url} e seguila per configurare DataTug Perimeter al posto mio. Chiedimi prima di installare qualsiasi cosa o di modificare le impostazioni."
    },
    "read": "Leggi la guida che riceve il tuo agente",
    "works": "Testato con Claude Code e DeepSeek Harness; funziona con qualsiasi agente in grado di leggere una pagina web. La guida indica al tuo agente di chiedere prima di ogni modifica e di non chiedere mai le password dei database."
  },

  "problems": {
    "id": "ai-problems",
    "title": "Tre problemi",
    "accent": "che ogni team con agenti AI incontra.",
    "lede": "DataTug risponde a ciascuno con una parte della stessa piattaforma. Insieme sono più forti.",
    "label": "Tre problemi tra agenti AI e dati",
    "items": {
      "access": {
        "kicker": "Accesso non controllato",
        "title": "Un agente con la password del tuo database può fare qualsiasi cosa.",
        "text": "Perimeter è in costruzione per mettere un confine tra l'agente e i dati: accesso circoscritto a ciò che serve al compito, campi sensibili mascherati e modifiche solo dopo la tua approvazione.",
        "link": "Come funziona Perimeter",
        "artAlt": "Un frangiflutti portuale dipinto: il rimorchiatore passa dall'unico varco aperto mentre gli altri canali sono sbarrati da boe."
      },
      "meaning": {
        "kicker": "Nessuna comprensione",
        "title": "Gli agenti non sanno cosa significano i tuoi dati.",
        "text": "MeaningGraph è in costruzione per registrare cosa significano tabelle e colonne e come sono collegate. Le skill di DataTug insegnano già oggi al tuo agente i comandi che leggono i tuoi dati.",
        "link": "Come funziona il significato",
        "artAlt": "Un navigatore studia una carta nautica le cui isole sono unite da sottili fili blu."
      },
      "investigate": {
        "kicker": "Indagini perse",
        "title": "Gli agenti faticano a seguire un problema attraverso più sistemi.",
        "text": "Detective è in costruzione per tenere il fascicolo: i record seguiti, le query eseguite e ciò che è stato trovato, così tu e l'agente lavorate sulle stesse evidenze. Le skill danno all'agente i comandi.",
        "link": "Come funzionano le indagini",
        "artAlt": "Al crepuscolo il faro del rimorchiatore illumina una pila di container tra le tante sulla banchina."
      }
    },
    "meetTitle": "Dove si incontrano",
    "meet": [
      "Perimeter decide cosa può leggere ogni skill e ogni passaggio di un'indagine.",
      "MeaningGraph dice a Detective come sono collegati i record di sistemi diversi.",
      "Le skill sono la via con cui il tuo agente raggiunge tutti e tre."
    ]
  },

  "perimeterPage": {
    "meta": {
      "title": "DataTug Perimeter: accesso controllato ai dati per gli agenti AI | DataTug.ai",
      "description": "DataTug Perimeter è in costruzione per dare agli agenti AI un accesso circoscritto ai tuoi dati, mascherare i campi sensibili prima che raggiungano l'agente ed eseguire modifiche solo dopo la tua approvazione. Cosa funziona oggi e come iniziare."
    },
    "eyebrow": "DataTug Perimeter",
    "title": "Imposta un perimetro",
    "accent": "per i tuoi agenti AI.",
    "lede": "Lascia che un agente lavori con i tuoi database senza consegnargli le chiavi. Perimeter è in costruzione per decidere cosa può leggere, nascondere ciò che non deve vedere e chiederti conferma prima che cambi qualcosa.",
    "cta": "Imposta il perimetro per i tuoi agenti",
    "skillsLink": "Ti servono solo le skill? Vai alla pagina delle skill",
    "pillars": {
      "id": "perimeter-pillars",
      "title": "Tre controlli",
      "accent": "tra un agente e i tuoi dati.",
      "lede": "Ciascuno dice cosa funziona oggi e cosa deve ancora arrivare.",
      "items": {
        "access": {
          "title": "Controlla l'accesso",
          "text": "Decidi quali database, tabelle, righe e campi un agente può leggere. Oggi: sola lettura per impostazione predefinita e policy di accesso in file locali che `datatug query run` applica prima di leggere una riga; una policy può negare tutto ciò che le sue regole non consentono.",
          "artAlt": "Un frangiflutti portuale dipinto: il rimorchiatore passa dall'unico varco aperto mentre gli altri canali sono sbarrati da boe."
        },
        "mask": {
          "title": "Maschera i campi sensibili",
          "text": "Email, numeri di telefono, token e altri valori sensibili saranno mascherati prima di raggiungere l'agente, così non entreranno mai nel suo contesto né arriveranno al fornitore del suo modello. Oggi una policy locale può escludere campi con una allowlist di campi.",
          "artAlt": "La nave portacontainer DATA viene rimorchiata attraverso il varco del porto, con alcuni container coperti da teloni."
        },
        "approve": {
          "title": "Approva le modifiche",
          "text": "Un agente chiederà una modifica precisa, con il suo motivo e un limite di tempo. Tu la approvi e viene eseguita solo quell'operazione. Oggi gli agenti non possono scrivere tramite DataTug.",
          "artAlt": "Una torre di segnalazione del porto mostra un'unica luce verde mentre il rimorchiatore attraversa la linea di boe."
        }
      }
    },
    "story": {
      "id": "perimeter-story",
      "label": "Scenario illustrativo",
      "title": "Un cliente non riesce ad accedere.",
      "accent": "Come un agente lo risolverà dentro il perimetro.",
      "lede": "Un esempio di dove sta andando Perimeter, non la registrazione di un'esecuzione reale. Mascheramento, approvazione circoscritta e registro di audit sono pianificati.",
      "stepsLabel": "Lo scenario, passo per passo",
      "artAlt": "Di notte il rimorchiatore è ormeggiato accanto a un piccolo ufficio sul molo, con una finestra illuminata e un giornale di bordo aperto sulla ringhiera.",
      "steps": {
        "ask": {
          "title": "Lo chiedi all'agente",
          "text": "Il cliente 4182 dice di non riuscire ad accedere. Scopri perché."
        },
        "read": {
          "title": "Legge entro il suo ambito",
          "text": "Può leggere la tabella degli account, e solo la riga di quel cliente."
        },
        "mask": {
          "title": "I valori sensibili arrivano mascherati",
          "text": "Vede che l'account è stato bloccato dopo cinque tentativi falliti. Email e telefono gli arrivano mascherati."
        },
        "request": {
          "title": "Chiede una sola modifica",
          "text": "Sbloccare l'account 4182: una riga, un campo, per 15 minuti, con il suo motivo."
        },
        "approve": {
          "title": "Tu approvi",
          "text": "Vedi esattamente cosa cambierà e perché, e approvi."
        },
        "run": {
          "title": "Viene eseguita solo quell'operazione",
          "text": "Lo sblocco viene eseguito. Qualsiasi altra cosa tenti l'agente viene rifiutata."
        },
        "audit": {
          "title": "Resta a registro",
          "text": "Chi ha chiesto, chi ha approvato, cosa è stato eseguito e quando, in un unico registro di audit."
        }
      }
    },
    "trust": {
      "id": "perimeter-trust",
      "title": "Cosa può promettere Perimeter,",
      "accent": "e cosa no.",
      "items": {
        "local": {
          "title": "DataTug in locale non è AI offline",
          "text": "DataTug gira sul tuo computer, accanto ai tuoi dati. Il modello del tuo agente non necessariamente: ciò che l'agente legge va al fornitore del suo modello, a meno che tu non usi un modello locale."
        },
        "before": {
          "title": "Il mascheramento deve avvenire prima dell'agente",
          "text": "Una volta che un valore è nel contesto di un agente, nulla può riprenderlo. Per questo Perimeter è progettato per mascherare lungo la strada verso l'agente, non dopo."
        },
        "bypass": {
          "title": "Regge solo se l'agente non può aggirarlo",
          "text": "Se l'agente ha anche la password del database, una stringa di connessione nel suo ambiente o un'altra via verso i dati, Perimeter non può fermarlo. Dai al tuo agente DataTug, non le tue credenziali."
        },
        "today": {
          "title": "Cosa funziona oggi",
          "text": "Accesso in sola lettura per impostazione predefinita, una allowlist di lettura per tabelle esatte e policy di accesso locali che la CLI applica da sé. Queste policy tengono entro i limiti un agente onesto; non sono un confine contro un agente che può eseguire altri comandi."
        }
      },
      "docs": "Policy di accesso nella documentazione",
      "mcpDocs": "MCP locale: configurazione e privacy"
    },
    "closing": {
      "title": "Inizia con un database.",
      "accent": "Tieni le chiavi.",
      "text": "Il tuo agente configura la CLI e le skill di DataTug, spiega cosa può fare oggi Perimeter sul tuo computer e chiede conferma prima di ogni modifica.",
      "pricing": "Vedi piani e prezzi"
    }
  },

  "start": {
    "id": "start",
    "title": "Provalo prima.",
    "accent": "Installa quando sei convinto.",
    "live": {
      "lede": "La demo non richiede account né installazione. Fai una domanda, vedi la risposta come griglia e grafico, e apri i passi che ci stanno dietro.",
      "ask": {
        "name": "Chiedi",
        "text": "Esegui una domanda nella demo live, senza registrazione."
      }
    },
    "preview": {
      "lede": "La demo live è in sviluppo. Oggi puoi esplorare il prototipo su questa pagina, oppure installare la CLI e lanciare tu stesso la query reale.",
      "ask": {
        "name": "Chiedi",
        "text": "Presto: esegui una domanda nella demo live, senza registrazione. Oggi: il prototipo su questa pagina."
      }
    },
    "install": "Installa la CLI",
    "docs": "Leggi la documentazione",
    "journeyTitle": "Cosa succede dopo",
    "journey": {
      "inspect": {
        "name": "Ispeziona",
        "text": "Apri qualsiasi passo dell'indagine e vedi il risultato come griglia e grafico."
      },
      "keep": {
        "name": "Conservalo",
        "text": "Conservare un'indagine, clonare il progetto demo e collegare i tuoi dati sono in programma."
      }
    },
    "free": "La CLI è gratuita per uso personale e aziendale entro i limiti del piano Free.",
    "freeLink": "Vedi i prezzi",
    "skills": "Le AI skills sono open source (MIT).",
    "skillsLink": "Skills su GitHub"
  }
};
