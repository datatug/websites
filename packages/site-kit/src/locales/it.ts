import type { KitStrings } from '../strings';

type Deep<T> = { [K in keyof T]?: T[K] extends object ? Deep<T[K]> : T[K] };

export const it: Deep<KitStrings> = {
  "chrome": {
    "skipToContent": "Salta al contenuto",
    "primaryNav": "Navigazione principale",
    "menuOpen": "Apri menu",
    "menuClose": "Chiudi menu",
    "themeToDark": "Passa al tema scuro",
    "themeToLight": "Passa al tema chiaro",
    "language": "Cambia lingua",
    "doors": {
      "io": "Piattaforma",
      "ai": "IA",
      "app": "App",
      "docs": "Documentazione",
      "pricing": "Prezzi"
    },
    "skills": "Skill",
    "perimeter": "Perimeter",
    "getStarted": "Inizia"
  },
  "github": {
    "star": "Stella su GitHub",
    "stars": "stelle",
    "dismiss": "Ignora"
  },
  "footer": {
    "tagline": "Dati complessi. Interfaccia serena.",
    "product": "DataTug",
    "ecosystem": "Ecosistema",
    "resources": "Risorse",
    "legal": "Note legali",
    "install": "Installa la CLI",
    "docs": "Documentazione",
    "skills": "Plugin di skill",
    "github": "GitHub",
    "privacy": "Privacy",
    "terms": "Termini",
    "note": "Creato con cura.",
    "languages": "Lingue"
  },
  "analytics": {
    "label": "Scelte di analytics",
    "text": "Vorremmo utilizzare Google Analytics per contare le visite e scoprire quali pagine sono utili. I cookie vengono impostati solo se accetti.",
    "accept": "Accetta analytics",
    "reject": "Rifiuta",
    "privacy": "Informativa sulla privacy",
    "choices": "Preferenze analytics"
  },
  "status": {
    "available": "Disponibile",
    "preview": "Anteprima",
    "in-development": "In sviluppo",
    "planned": "Pianificato",
    "exploring": "In valutazione",
    "concept": "Concetto"
  },
  "statusTitle": "Stato",
  "platform": {
    "id": "platform",
    "title": "Una sola piattaforma,",
    "accent": "tre modalità di accesso.",
    "lede": "Esplora e chatta nel browser, lavora da terminale o connetti un agente di IA. Lo stato di ciascuna funzionalità è mostrato qui.",
    "label": "I componenti di DataTug",
    "statusLabel": "Stato",
    "mcpGuide": "Configura MCP e l’explorer →",
    "whole": {
      "label": "Tutta la piattaforma:",
      "link": "datatug.io"
    },
    "parts": {
      "app": {
        "name": "DataTug.app",
        "line": "Esplora, interroga e chatta sui tuoi dati direttamente nel browser.",
        "chips": [
          "Web app",
          "Chat IA",
          "IA gestita"
        ]
      },
      "terminal": {
        "name": "UI da terminale e CLI",
        "line": "Esplora progetti, esegui TugQL, usa la chat IA o automatizza flussi ripetibili.",
        "chips": [
          "App da terminale",
          "Chat IA",
          "IA gestita"
        ]
      },
      "agent": {
        "name": "Integrato nel tuo agente IA",
        "line": "Usa le skill in Claude Code, connetti strumenti MCP o esplora risultati SQLite nell’explorer MCP Apps.",
        "chips": [
          "Plugin di skill",
          "Server MCP",
          "Explorer MCP Apps"
        ]
      }
    }
  },
  "provenance": {
    "schema": {
      "name": "Definito dallo schema",
      "blurb": "Dichiarato direttamente dal database: tipi, chiavi, vincoli."
    },
    "declared": {
      "name": "Dichiarato",
      "blurb": "Scritto da uno sviluppatore o descritto da un’API."
    },
    "confirmed": {
      "name": "Confermato da una persona",
      "blurb": "Verificato e approvato da un membro del team."
    },
    "verified": {
      "name": "Verificato",
      "blurb": "Controllato in modo deterministico sui dati effettivi."
    },
    "observed": {
      "name": "Osservato",
      "blurb": "Rilevato più volte nelle query e nella navigazione."
    },
    "inferred": {
      "name": "Inferito dai dati",
      "blurb": "Desunto da schemi ricorrenti nei valori."
    },
    "ai": {
      "name": "Suggerito dall’IA",
      "blurb": "Proposto da un modello. Richiede verifica."
    },
    "hypothesis": {
      "name": "Ipotesi",
      "blurb": "Un’ipotesi da testare, mai riutilizzata alla cieca."
    }
  },
  "tiers": {
    "authoritative": {
      "name": "Autorevole",
      "blurb": "Riutilizzato senza chiedere."
    },
    "corroborated": {
      "name": "Corroborato",
      "blurb": "Riutilizzato con le prove visibili."
    },
    "suggested": {
      "name": "Suggerito",
      "blurb": "Mostrato, mai accettato implicitamente."
    }
  },
  "ecosystem": {
    "datatug": {
      "job": "Indagare e apprendere",
      "blurb": "L’ambiente in cui tu e l’IA collaborate su dati connessi."
    },
    "meaninggraph": {
      "job": "Comprendere",
      "blurb": "Cosa significano campi, valori e relazioni, con relative prove."
    },
    "ovdb": {
      "job": "Accedere e condividere",
      "blurb": "Un modo uniforme per raggiungere e pubblicare dati tra fonti eterogenee."
    },
    "ingitdb": {
      "job": "Persistere e versionare dati",
      "blurb": "Dati di riferimento e snapshot come file leggibili in Git."
    },
    "uibubbles": {
      "job": "Interagire ed estendere",
      "blurb": "Tabelle, grafici e ispettori direttamente integrati in una risposta."
    },
    "incidentius": {
      "job": "Preservare la memoria degli incidenti",
      "blurb": "Contesto e risoluzione degli incidenti per conservare l’esperienza nel tempo."
    }
  },
  "ask": {
    "label": "Fai una domanda sul catalogo Chinook",
    "placeholder": "Fai una domanda su questi dati",
    "suggestions": "Oppure inizia con uno di questi esempi",
    "empty": "Inserisci prima una domanda.",
    "live": {
      "cta": "Chiedi a DataTug",
      "note": "Apre la demo in DataTug.app con la domanda già impostata. Nessun account richiesto.",
      "bar": "Demo live, nessun account"
    },
    "preview": {
      "cta": "Guarda come risponde DataTug",
      "note": "La demo in DataTug.app è in fase di sviluppo. Per ora visualizza un prototipo di indagine.",
      "bar": "Demo live in sviluppo"
    },
    "scenarios": {
      "countries-music-per-capita": {
        "label": "Vendite pro capite",
        "q": "Quali paesi acquistano più musica in rapporto alla popolazione?",
        "shows": "Unisce le vendite di Chinook con la popolazione della Banca Mondiale tramite una tabella di corrispondenza nomi."
      },
      "jazz-artists": {
        "label": "Ascoltatori di jazz",
        "q": "Quali artisti sono più popolari tra chi compra jazz?",
        "shows": "Individua le tabelle e i percorsi di join opportuni, chiedendo conferma nei casi dubbi."
      },
      "customer-artist-path": {
        "label": "Come sono connessi i dati",
        "q": "In quali modi un cliente è collegato a un artista in questi dati?",
        "shows": "Spiega il tragitto Customer, Invoice, InvoiceLine, Track, Album, Artist e il significato di ogni relazione."
      }
    },
    "answer": {
      "label": "Anteprima della risposta",
      "title": "Vendite per milione di abitanti",
      "unit": "USD per milione di persone",
      "realBadge": "Esecuzione reale della demo",
      "preparedBadge": "Illustrazione preparata",
      "insight": "Gli Stati Uniti acquistano di più in assoluto, ma si posizionano al numero {rank} per persona.",
      "jazzTitle": "Artisti più amati da chi ascolta jazz",
      "jazzUnit": "clienti",
      "pathTitle": "Dal cliente all’artista",
      "pathLinks": [
        "emette",
        "contiene",
        "è per",
        "appartiene a",
        "è di"
      ]
    }
  },
  "countries": {
    "IRL": "Irlanda",
    "CZE": "Cechia",
    "FIN": "Finlandia",
    "CAN": "Canada",
    "PRT": "Portogallo",
    "NOR": "Norvegia",
    "DNK": "Danimarca",
    "HUN": "Ungheria",
    "AUT": "Austria",
    "SWE": "Svezia",
    "BEL": "Belgio",
    "FRA": "Francia",
    "CHL": "Cile",
    "NLD": "Paesi Bassi",
    "DEU": "Germania",
    "GBR": "Regno Unito",
    "USA": "Stati Uniti",
    "AUS": "Australia",
    "POL": "Polonia",
    "BRA": "Brasile",
    "ARG": "Argentina",
    "ESP": "Spagna",
    "ITA": "Italia",
    "IND": "India"
  },
  "perimeter": {
    "id": "perimeter",
    "kicker": "DataTug Perimeter",
    "chip": "In rapida evoluzione",
    "title": "Chi può accedere ai tuoi dati,",
    "accent": "e perché?",
    "lede": {
      "app": "L'accesso ai tuoi dati è sparso tra permessi del database, gruppi e ruoli, e nessuno ha il quadro completo. Perimeter lo riunisce in un unico posto, accanto ai dati che esplori in DataTug.",
      "ai": "Prima che più persone e agenti IA interroghino i tuoi dati, devi sapere chi può accedervi. Perimeter mostra il quadro completo, così l'accesso viene deciso e verificato, non indovinato.",
      "io": "Perimeter è un'unica vista degli accessi a tutti i tuoi database: costruita da permessi diretti, gruppi e ruoli nativi del database, con la traccia di ogni accesso temporaneo e di ogni azione."
    },
    "pointsLabel": "A cosa serve Perimeter",
    "points": [
      "Vedere chi può accedere a quali dati e perché: permessi diretti, gruppi e ruoli nativi del database.",
      "Concedere accesso temporaneo, con approvazione.",
      "Verificare chi ha fatto cosa, e quando."
    ],
    "film": {
      "title": "Guarda il video di Perimeter",
      "play": "Riproduci il video di DataTug Perimeter",
      "player": "Video di DataTug Perimeter",
      "close": "Chiudi video"
    },
    "shortFilm": {
      "title": "Guarda la versione breve",
      "play": "Riproduci il video breve su DataTug Perimeter",
      "player": "DataTug Perimeter, il video breve"
    },
    "agentsFilm": {
      "title": "Guarda il video sugli agenti IA",
      "play": "Riproduci il video di DataTug sugli agenti IA e il tuo database",
      "player": "Video di DataTug sugli agenti IA"
    },
    "status": "Perimeter si evolve rapidamente. Le funzionalità complete arrivano presto.",
    "inEnglish": "Il video è in inglese.",
    "englishOnly": "(in inglese)",
    "videos": "Tutti i video di DataTug"
  },
  "reconcile": {
    "id": "multi-tenant",
    "kicker": "Riconciliazione multi-tenant",
    "title": "Un’applicazione, molti database.",
    "accent": "Sono ancora allineati?",
    "lede": "Molte aziende eseguono un’applicazione come tanti database: uno per stabilimento, regione o tenant, ciascuno con copie di produzione e di test. DataTug riconosce che condividono lo stesso modello di dati e riconcilia un insieme di dati su tutti in un solo passaggio, separando le differenze attese da quelle inattese.",
    "caption": "Cinque stabilimenti, database di produzione",
    "datasetHeader": "Dati",
    "instance": "Stabilimento {name}",
    "rows": [
      {
        "name": "Paesi",
        "rule": "Devono coincidere"
      },
      {
        "name": "Valute",
        "rule": "Devono coincidere"
      },
      {
        "name": "Prezzi locali",
        "rule": "Possono differire"
      }
    ],
    "cells": {
      "same": "Uguale",
      "unexpected": "Differenza inattesa",
      "expected": "Differenza attesa",
      "inconclusive": "Non conclusivo"
    },
    "finding": "Lo stabilimento C si distingue: il suo elenco dei paesi assegna alla Francia la valuta FRF, mentre A, B e D indicano EUR. Lo stabilimento E non è stato letto, quindi è non conclusivo, mai «uguale».",
    "pointsLabel": "Cosa fa la riconciliazione",
    "points": [
      "Le regole dicono cosa deve coincidere: dati di riferimento come paesi e valute ovunque, mentre un prezzo locale può differire di proposito. L’IA può suggerire una regola; si applica solo dopo che l’hai confermata.",
      "Vedi quale istanza è l’anomalia, poi scendi fino al record e al campo. Confronta con un’istanza che indichi come riferimento, oppure guarda come si dividono le istanze, senza dare per scontato che la maggioranza abbia ragione.",
      "Ogni database viene letto tramite DataTug Perimeter, con il tuo accesso. Un database che non puoi leggere risulta non conclusivo, mai «uguale».",
      "Solo lettura: DataTug trova e spiega le differenze e non modifica mai i tuoi dati. Salva la regola come un Check che viene eseguito secondo una pianificazione."
    ],
    "cliLabel": "Presto nella CLI"
  }
};
