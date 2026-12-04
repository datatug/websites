import type { Dict } from './en';

export const it: Dict = {
  "meta": {
    "title": "Più database in una sola query — DataTug",
    "description": "Interroga più database insieme e unisci i dati tra database. DataTug è uno strumento di esplorazione dati per SQL, file e API, nel browser o da terminale.",
    "notFoundTitle": "Pagina non trovata",
    "notFoundHeading": "Questa pagina non è qui.",
    "notFoundText": "Il link potrebbe essere obsoleto o la pagina è stata spostata. Tutto inizia dalla home page.",
    "notFoundHome": "Torna alla home page di DataTug",
    "notFoundApp": "Apri l’app"
  },
  "chrome": {
    "homeLabel": "Home page di DataTug",
    "tagline": "Ottieni di più dai tuoi dati",
    "nav": {
      "features": "Funzionalità",
      "waysToUse": "Modi d’uso",
      "knowledgeGraph": "Grafo di conoscenza",
      "pricing": "Prezzi",
      "docs": "Documentazione",
      "github": "GitHub ↗"
    },
    "mainNav": "Navigazione principale",
    "mobileNav": "Navigazione mobile",
    "openMenu": "Apri menu",
    "signIn": "Accedi",
    "getStarted": "Inizia",
    "language": "Cambia lingua",
    "homeInRussian": "Russo (home)",
    "englishOnly": "(in inglese)",
    "englishOnlyCompact": "EN",
    "englishOnlyLabel": "(pagina in inglese)"
  },
  "footer": {
    "datatug": {
      "title": "DataTug",
      "features": "Funzionalità",
      "waysToUse": "Modi d’uso",
      "knowledgeGraph": "Grafo di conoscenza",
      "ai": "IA e DataTug ↗",
      "github": "GitHub ↗"
    },
    "resources": {
      "title": "Risorse",
      "docs": "Documentazione",
      "painPoints": "Punti dolenti",
      "underTheHood": "Dietro le quinte",
      "install": "Installa la CLI",
      "compare": "Confronta",
      "pricing": "Prezzi"
    },
    "ecosystem": {
      "title": "Ecosistema",
      "builtWith": "Costruito con",
      "dalgo": "DALgo ↗",
      "app": "Apri app ↗",
      "github": "GitHub ↗"
    },
    "legal": {
      "title": "Note legali",
      "privacy": "Privacy",
      "terms": "Termini"
    },
    "copyright": "© {year} DataTug. Creato con cura.",
    "poweredBy": {
      "prefix": "Basato su",
      "name": "DALgo",
      "label": "Basato su DALgo, il livello di astrazione per database in Go"
    }
  },
  "home": {
    "hero": {
      "title": [
        "Più database",
        "insieme,",
        "in una query."
      ],
      "intro": "DataTug è uno strumento di esplorazione dati: interroga più database insieme e unisci i dati tra database. SQL, file e API restano in un progetto, nel browser o dal terminale.",
      "benefits": [
        "Connettiti a qualsiasi fonte",
        "Unisci dati in pochi secondi",
        "Approfondimenti guidati da IA",
        "Cloud o self-hosted"
      ],
      "tryDemo": "Esplora il progetto demo",
      "openApp": "Apri DataTug", "openWebUi": "Apri DataTug Web UI", "subtitle": "Join automatico con 1 clic: per significato, senza clausola ON.", "vision": "Costruisci il tuo grafo dei significati con l’IA.",
      "fine": [
        "Nessuna registrazione per la demo",
        "Gratuito per progetti personali e pubblici"
      ],
      "installCli": "oppure installa la CLI",
      "scribble": [
        "Qualsiasi dato.",
        "Il tuo percorso. ↙"
      ],
      "illustrationNote": "Illustrazione del prodotto",
      "illustrationLink": "Apri il progetto demo reale"
    },
    "window": {
      "label": "Illustrazione di DataTug con origini dati, editor di query, risultati, assistente IA e grafico",
      "workspace": "Il mio spazio di lavoro",
      "sources": {
        "title": "Origini dati",
        "connect": "Connetti",
        "search": "Cerca origini...",
        "local": "Locali",
        "cloud": "Cloud",
        "apis": "API",
        "files": "CSV / File"
      },
      "tabs": [
        "Query",
        "Risultati",
        "Grafico",
        "Chat IA",
        "Schema"
      ],
      "run": "Esegui",
      "queryComment": "Migliori clienti per paese con spesa totale",
      "resultTabs": [
        "Tabella",
        "Grafico",
        "Riepilogo",
        "Approfondimenti"
      ],
      "columns": [
        "#",
        "Paese",
        "Fatture",
        "Spesa totale"
      ],
      "foot": "{n, plural, one {{n} riga} many {{n} righe} other {{n} righe}} in {s} s",
      "openTab": "↗ Apri in una nuova scheda",
      "ai": {
        "title": "✦ Assistente IA",
        "question": "Mostrami i migliori clienti per paese con spesa totale",
        "found": "Ho trovato 10 paesi. Puoi anche:",
        "actions": [
          "Dettagliare per città",
          "Mostrare il trend mensile",
          "Creare un grafico"
        ],
        "followUp": "Fai una domanda di approfondimento...",
        "chartTabs": [
          "Barre",
          "Torta",
          "Mappa"
        ]
      }
    },
    "sources": {
      "title": "Collega le fonti di dati che usi già",
      "worksToday": "Funziona oggi",
      "comingSoon": "In arrivo",
      "details": "Cosa supporta ogni fonte",
      "http": "API REST"
    },
    "pricingActions": "Opzioni prezzi",
    "pricing": {
      "title": "Esplora gratis. Scegli piani cloud con il crescere delle tue esigenze.",
      "body": "Inizia gratis con la CLI locale. Confronta i piani cloud per privati e team. Usa il tuo provider IA o scegli l’IA gestita.",
      "month": "/ mese",
      "priceFormat": "{currency}{amount}",
      "businessFormat": "{price}{month} {usage}"
    },
    "ask": {
      "title": "Chiedi in parole semplici.",
      "text": "Scegli una domanda sul negozio di musica Chinook o scrivine una tua. DataTug pianifica la query, la esegue su più sorgenti e mostra le evidenze alla base della risposta.",
      "scribble": "Scegli una domanda ↝",
      "previewNote": "La demo live è disponibile in DataTug.app. Il pulsante apre il progetto demo senza registrazione."
    },
    "explore": {
      "title": "Esplora. Unisci. Scopri.",
      "text": "Strumenti visuali, suggerimenti intelligenti e un potente linguaggio di query (TugQL) facilitano la ricerca di relazioni, l’unione di dati e la scoperta di nuovi punti di vista, anche tra sistemi diversi.",
      "seeHow": "Scopri come funziona",
      "joinScribble": [
        "Trascina per unire",
        "o lascia che DataTug",
        "lo suggerisca ↝"
      ],
      "diagramLabel": "Tabelle dati Customer, Invoice e InvoiceLine collegate a tabelle Country, Track e Genre",
      "rows": "{n, plural, one {{shown} riga} many {{shown} righe} other {{shown} righe}}",
      "lift": {
        "title": "Lascia che DataTug faccia il lavoro pesante",
        "items": [
          "Suggerimenti automatici di join e lookup",
          "Anteprima di dati e relazioni",
          "Passa rapidamente tra tabella, grafico e dettagli",
          "Ottieni approfondimenti e prossimi passi dall’IA",
          "Salva, condividi e riutilizza le query"
        ]
      },
      "decisionScribble": [
        "Dai dati",
        "alle decisioni. ↶"
      ]
    },
    "features": [
      {
        "title": "Connetti",
        "body": "Database, file, API e servizi cloud."
      },
      {
        "title": "Esplora",
        "body": "Naviga nei dati, visualizza schemi e trova relazioni."
      },
      {
        "title": "Interroga",
        "body": "Query builder visuale o TugQL. Filtra, unisci e aggrega."
      },
      {
        "title": "Analizza",
        "body": "Grafici, riassunti e rilevamento anomalie."
      },
      {
        "title": "Chat IA",
        "body": "Fai domande, ottieni approfondimenti e genera query."
      },
      {
        "title": "Condividi",
        "body": "Salva, applica tag e collabora con il tuo team."
      }
    ],
    "featuresLink": "Esplora tutte le funzionalità",
    "painPoints": {
      "title": "The usual tools leave the hard part with you",
      "lead": "An export disagrees with the other export. A generated query was never checked. An agent holds a database password, or each engine opens in its own client. These are ordinary weeks, and the tool did the job it was built for.",
      "cards": [
        "An agent that can query the database can also change a row, and the password often lives in the prompt.",
        "Ask for customers and the model picks a column. The definition never appears in the answer.",
        "A generated query that returns zero can be a true zero, or a denial the chat never names.",
        "Two files, one fact, and a weekly match that breaks on a space in the name."
      ],
      "cta": "Read the eight pains"
    },
    "builder": {
      "label": "Illustrazione del query builder visuale di DataTug con esploratore dati, tabelle Customer e Invoice unite, risultati e Context Bag",
      "explorer": {
        "title": "Esploratore dati",
        "search": "Cerca tabelle...",
        "tables": "Tabelle"
      },
      "builder": {
        "title": "Query builder",
        "joinType": "Tipo di join",
        "innerJoin": "Inner join",
        "on": "Su",
        "addCondition": "＋ Aggiungi condizione",
        "scribble": "Costruisci query visivamente... ↘",
        "options": [
          {
            "label": "Colonne",
            "value": "4 selezionate"
          },
          {
            "label": "Filtro",
            "value": "0 condizioni"
          },
          {
            "label": "Raggruppa per",
            "value": "1 colonna"
          },
          {
            "label": "Ordina",
            "value": "Totale disc."
          }
        ],
        "preview": "Anteprima risultati",
        "runQuery": "Esegui query",
        "save": "Salva"
      },
      "output": {
        "tabs": [
          "Risultati",
          "Grafico",
          "Approfondimenti"
        ],
        "columns": [
          "#",
          "Cliente",
          "Paese",
          "Totale"
        ],
        "foot": "{n, plural, one {{n} riga} many {{n} righe} other {{n} righe}} ({s} s)"
      },
      "context": {
        "title": "Context Bag",
        "items": [
          "Chinook (SQLite)",
          "Customer (filtrato)",
          "Fatture ultimi 30 giorni",
          "Clienti a maggior valore",
          "Suggerimento join: Country"
        ],
        "scribble": [
          "Conserva ciò",
          "che conta ↶"
        ]
      }
    },
    "introVideo": {
      "title": "Guarda l’intro di 1 minuto",
      "close": "Chiudi video",
      "play": "Riproduci il video introduttivo di DataTug",
      "player": "Introduzione a DataTug",
      "all": "Tutti i video",
      "short": "Poco tempo? Guardalo in 30 secondi"
    },
    "exploreVideo": {
      "title": "Guarda: dove vendiamo troppo poco?",
      "play": "Riproduci il video esplicativo sulle vendite pro capite",
      "player": "Dove vendiamo troppo poco? — video esplicativo di DataTug"
    },
    "sourcesVideo": {
      "title": "Guarda: ogni stack, un solo porto",
      "play": "Riproduci il video: DataTug funziona con i database che usi già",
      "player": "Ogni stack, un solo porto — video di DataTug"
    },
    "meaningGraph": {
      "eyebrow": "Significati, con MeaningGraph.I/O",
      "title": [
        "I tuoi dati,",
        "con il loro significato."
      ],
      "text": "MeaningGraph.I/O è un registro aperto di significati condivisi — Country, Order, Customer — che persone, strumenti e agenti IA possono leggere allo stesso modo. DataTug parte dalla stessa idea: dai a una colonna il suo significato una sola volta e segui i record collegati tra i tuoi database in base a ciò che significano, non a come si chiamano le loro colonne. Collegare DataTug al registro MeaningGraph è il prossimo passo.",
      "points": [
        "Associa una colonna al suo significato, direttamente nella griglia dei risultati",
        "Segui i record collegati tra le fonti, in base al significato",
        "Il prossimo passo: cercare e condividere significati nel registro MeaningGraph, da DataTug"
      ],
      "link": "Scopri MeaningGraph.I/O",
      "film": {
        "title": "Cosa significa un numero",
        "play": "Riproduci il film introduttivo di MeaningGraph.I/O",
        "player": "Film introduttivo di MeaningGraph.I/O"
      }
    },
    "aiInvite": {
      "eyebrow": "IA e DataTug",
      "title": [
        "L’IA che sa lavorare con i tuoi dati.",
        "DataTug che funziona in sinergia con l’IA."
      ],
      "text": "Usa la chat IA disponibile in DataTug o potenzia il tuo agente di sviluppo con DataTug tramite le skill di Claude Code. Un’integrazione semantica più profonda è in arrivo.",
      "link": "Questo approccio merita uno spazio dedicato. Esplora",
      "destination": "DataTug.ai ↗",
      "seeAi": "Scopri l’IA con DataTug",
      "integrations": "Integrazioni per agenti",
      "art": [
        "PERSONE + IA",
        "↗ una mappa condivisa"
      ]
    },
    "incidentius": {
      "title": "Gli incidenti fanno emergere la verità. Preservala.",
      "text": "Gli incidenti sono momenti critici in cui emergono verità importanti su sistemi e dati. DataTug ti aiuta a indagare durante l’evento. Incidentius conserva contesto, evidenze e soluzioni affinché l’apprendimento rimanga per il futuro.",
      "visit": "Visita Incidentius.com",
      "status": "A che punto siamo",
      "rows": [
        {
          "what": "Home page di Incidentius",
          "state": "Disponibile"
        },
        {
          "what": "Spazio di lavoro incidenti",
          "state": "In sviluppo"
        },
        {
          "what": "Integrazione con DataTug",
          "state": "Pianificata"
        }
      ]
    },
    "proof": {
      "sources": {
        "label": "Tipi di fonti che la CLI legge oggi"
      },
      "tugql": {
        "value": "1",
        "label": "Linguaggio query portabile TugQL"
      },
      "licence": {
        "value": "CLI gratuita",
        "label": "Per uso personale e lavorativo, entro i limiti gratuiti"
      },
      "quote": "Unisci dati frammentati e trasforma le domande in un chiaro passo successivo."
    },
    "underTheHood": {
      "eyebrow": "Come funziona DataTug",
      "title": "Dietro le quinte",
      "text": "Gli strumenti, gli standard aperti e le scelte ingegneristiche che rendono DataTug affidabile.",
      "all": "Esplora gli articoli tecnici",
      "read": "Leggi l’articolo",
      "tools": {
        "kicker": "Processo di sviluppo · Open source",
        "title": "Gli strumenti che abbiamo creato per costruire DataTug",
        "text": "Dall’idea di una funzionalità al codice verificato: come sfruttiamo l’open source e condividiamo i nostri tool."
      },
      "storage": {
        "kicker": "Archiviazione · Architettura in corso",
        "title": "Perché DataTug usa OVDB per il contesto di lavoro",
        "text": "Come conserviamo sessioni, Context Bag e input con SQLite locale e profili Firestore gestiti."
      }
    },
    "etl": {
      "kicker": "Pipeline ETL",
      "title": "Costruisci la pipeline. Eseguila sui tuoi database.",
      "text": "Clienti in PostgreSQL, ordini in un export CSV: pulisci, unisci, calcola i totali e conserva il risultato come dataset, senza codice di collegamento. Le pipeline sono costruite con blocchi aperti OpenFlange. La CLI di DataTug le esegue già, dalla v0.162.0; il designer visuale è in sviluppo.",
      "steps": [
        {
          "title": "Estrai",
          "text": "I tuoi database come sorgenti"
        },
        {
          "title": "Trasforma",
          "text": "Blocchi in SQL, R, Python o Starlark"
        },
        {
          "title": "Carica",
          "text": "Il risultato come dataset in DuckDB"
        }
      ],
      "link": "Come l’ETL si inserisce in DataTug"
    },
    "closing": {
      "title": "Pronto a ottenere di più dai tuoi dati?",
      "text": "Unisciti a chi esplora, analizza e costruisce con DataTug.",
      "getStarted": "Inizia gratis",
      "docs": "Leggi la documentazione",
      "local": "Preferisci lavorare in locale? Installa la CLI →",
      "search": {
        "label": "Trova progetti DataTug pubblici",
        "badge": "Non ancora disponibile",
        "placeholder": "Cerca progetti pubblici",
        "button": "Cerca →"
      }
    }
  }
};
