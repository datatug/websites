import type { KitStrings } from '../strings';

type Deep<T> = { [K in keyof T]?: T[K] extends object ? Deep<T[K]> : T[K] };

export const de: Deep<KitStrings> = {
  "chrome": {
    "skipToContent": "Zum Inhalt springen",
    "primaryNav": "Hauptnavigation",
    "menuOpen": "Menü öffnen",
    "menuClose": "Menü schließen",
    "themeToDark": "Zu dunklem Design wechseln",
    "themeToLight": "Zu hellem Design wechseln",
    "language": "Sprache ändern",
    "doors": {
      "io": "Plattform",
      "ai": "KI",
      "app": "App",
      "docs": "Dokumentation",
      "pricing": "Preise"
    },
    "skills": "Skills",
    "perimeter": "Perimeter",
    "getStarted": "Loslegen"
  },
  "github": {
    "star": "Stern auf GitHub vergeben",
    "stars": "Sterne",
    "dismiss": "Schließen"
  },
  "footer": {
    "tagline": "Komplexe Daten. Ruhige Oberfläche.",
    "product": "DataTug",
    "ecosystem": "Ökosystem",
    "resources": "Ressourcen",
    "legal": "Rechtliches",
    "install": "CLI installieren",
    "docs": "Dokumentation",
    "skills": "Skills-Plugin",
    "github": "GitHub",
    "privacy": "Datenschutz",
    "terms": "Nutzungsbedingungen",
    "note": "Mit Sorgfalt entwickelt.",
    "languages": "Sprachen"
  },
  "analytics": {
    "label": "Analytics-Auswahl",
    "text": "Wir möchten Google Analytics nutzen, um Besuche zu zählen und zu sehen, welche Seiten helfen. Cookies werden nur nach Zustimmung gesetzt.",
    "accept": "Analytics akzeptieren",
    "reject": "Ablehnen",
    "privacy": "Datenschutzhinweis",
    "choices": "Analytics-Einstellungen"
  },
  "status": {
    "available": "Verfügbar",
    "preview": "Vorschau",
    "in-development": "In Entwicklung",
    "planned": "Geplant",
    "exploring": "Wird evaluiert",
    "concept": "Konzept"
  },
  "statusTitle": "Status",
  "platform": {
    "id": "platform",
    "title": "Eine Plattform,",
    "accent": "drei Einstiege.",
    "lede": "Im Browser erkunden und chatten, im Terminal arbeiten oder einen KI-Agenten verbinden. Der Status jeder Funktion wird hier angezeigt.",
    "label": "Die Bestandteile von DataTug",
    "statusLabel": "Status",
    "mcpGuide": "MCP & Explorer einrichten →",
    "whole": {
      "label": "Die gesamte Plattform:",
      "link": "datatug.io"
    },
    "parts": {
      "app": {
        "name": "DataTug.app",
        "line": "Daten im Browser erkunden, abfragen und per KI befragen.",
        "chips": [
          "Web-App",
          "KI-Chat",
          "Managed KI"
        ]
      },
      "terminal": {
        "name": "Terminal-UI & CLI",
        "line": "Projekte erkunden, TugQL ausführen, KI-Chat nutzen oder Skripte ausführen.",
        "chips": [
          "Terminal-App",
          "KI-Chat",
          "Managed KI"
        ]
      },
      "agent": {
        "name": "In Ihren KI-Agenten integriert",
        "line": "Skills in Claude Code nutzen, MCP-Tools verbinden oder SQLite-Ergebnisse im MCP Apps Explorer untersuchen.",
        "chips": [
          "Skills-Plugin",
          "MCP-Server",
          "MCP Apps Explorer"
        ]
      }
    }
  },
  "provenance": {
    "schema": {
      "name": "Aus Schema bekannt",
      "blurb": "Direkt von der Datenbank deklariert: Typen, Schlüssel, Constraints."
    },
    "declared": {
      "name": "Deklariert",
      "blurb": "Von einem Entwickler oder einer API-Beschreibung definiert."
    },
    "confirmed": {
      "name": "Vom Menschen bestätigt",
      "blurb": "Von jemandem im Team geprüft und bestätigt."
    },
    "verified": {
      "name": "Verifiziert",
      "blurb": "Deterministisch gegen reale Daten geprüft."
    },
    "observed": {
      "name": "Beobachtet",
      "blurb": "Wiederholt in Abfragen und Navigation gesehen."
    },
    "inferred": {
      "name": "Aus Daten abgeleitet",
      "blurb": "Muster in den Werten deuten darauf hin."
    },
    "ai": {
      "name": "KI-Vorschlag",
      "blurb": "Von einem Modell vorgeschlagen. Erfordert Prüfung."
    },
    "hypothesis": {
      "name": "Hypothese",
      "blurb": "Eine überprüfenswerte Vermutung, nie stillschweigend übernommen."
    }
  },
  "tiers": {
    "authoritative": {
      "name": "Maßgeblich",
      "blurb": "Wird ohne Nachfrage verwendet."
    },
    "corroborated": {
      "name": "Bestätigt",
      "blurb": "Wird verwendet, Belege sind sichtbar."
    },
    "suggested": {
      "name": "Vorgeschlagen",
      "blurb": "Wird angezeigt, nie stillschweigend übernommen."
    }
  },
  "ecosystem": {
    "datatug": {
      "job": "Erkunden und lernen",
      "blurb": "Der Arbeitsbereich, in dem Sie und die KI verbundene Daten analysieren."
    },
    "meaninggraph": {
      "job": "Verstehen",
      "blurb": "Bedeutung von Feldern, Werten und Beziehungen mit Belegen."
    },
    "ovdb": {
      "job": "Zugreifen und teilen",
      "blurb": "Ein einheitlicher Weg, Daten aus unterschiedlichen Quellen zu erreichen und bereitzustellen."
    },
    "ingitdb": {
      "job": "Daten persistieren und versionieren",
      "blurb": "Referenzdaten und Snapshots als lesbare Dateien in Git."
    },
    "uibubbles": {
      "job": "Interagieren und erweitern",
      "blurb": "Tabellen, Diagramme und Inspektoren direkt in einer Antwort."
    },
    "incidentius": {
      "job": "Erkenntnisse aus Vorfällen bewahren",
      "blurb": "Vorfallkontext und Reaktionsdaten, damit Erkenntnisse den Vorfall überdauern."
    }
  },
  "ask": {
    "label": "Fragen zum Chinook-Musikladen stellen",
    "placeholder": "Stellen Sie eine Frage zu diesen Daten",
    "suggestions": "Oder wählen Sie eine dieser Fragen",
    "empty": "Bitte geben Sie zuerst eine Frage ein.",
    "live": {
      "cta": "DataTug fragen",
      "note": "Öffnet die Live-Demo in DataTug.app mit Ihrer vorausgefüllten Frage. Kein Konto erforderlich.",
      "bar": "Live-Demo, kein Konto nötig"
    },
    "preview": {
      "cta": "Sehen, wie DataTug antwortet",
      "note": "Die Live-Demo in DataTug.app ist in Entwicklung. Öffnet vorerst einen Prototyp der Untersuchung.",
      "bar": "Live-Demo in Entwicklung"
    },
    "scenarios": {
      "countries-music-per-capita": {
        "label": "Umsatz pro Kopf",
        "q": "Welche Länder kaufen im Verhältnis zur Bevölkerung die meiste Musik?",
        "shows": "Verbindet Chinook-Umsätze mit Weltbank-Einwohnerzahlen über eine Ländernamenstabelle."
      },
      "jazz-artists": {
        "label": "Jazz-Hörer",
        "q": "Welche Interpreten sind bei Jazz-Käufern am beliebtesten?",
        "shows": "Wählt passende Tabellen und Join-Pfade und fragt bei Unsicherheiten nach."
      },
      "customer-artist-path": {
        "label": "Verbindungen aufzeigen",
        "q": "Wie hängen Kunde und Interpret in diesen Daten zusammen?",
        "shows": "Erklärt den Pfad Customer, Invoice, InvoiceLine, Track, Album, Artist und die Bedeutung der Relationen."
      }
    },
    "answer": {
      "label": "Vorschau der Antwort",
      "title": "Umsatz pro Million Einwohner",
      "unit": "USD pro Million Einwohner",
      "realBadge": "Realer Demo-Lauf",
      "preparedBadge": "Vorbereitete Illustration",
      "insight": "Die USA kaufen insgesamt am meisten, liegen pro Kopf jedoch auf Rang {rank}.",
      "jazzTitle": "Beliebteste Interpreten bei Jazz-Käufern",
      "jazzUnit": "Kunden",
      "pathTitle": "Vom Kunden zum Interpreten",
      "pathLinks": [
        "erteilt",
        "enthält",
        "bezieht sich auf",
        "gehört zu",
        "stammt von"
      ]
    }
  },
  "countries": {
    "IRL": "Irland",
    "CZE": "Tschechien",
    "FIN": "Finnland",
    "CAN": "Kanada",
    "PRT": "Portugal",
    "NOR": "Norwegen",
    "DNK": "Dänemark",
    "HUN": "Ungarn",
    "AUT": "Österreich",
    "SWE": "Schweden",
    "BEL": "Belgien",
    "FRA": "Frankreich",
    "CHL": "Chile",
    "NLD": "Niederlande",
    "DEU": "Deutschland",
    "GBR": "Großbritannien",
    "USA": "USA",
    "AUS": "Australien",
    "POL": "Polen",
    "BRA": "Brasilien",
    "ARG": "Argentinien",
    "ESP": "Spanien",
    "ITA": "Italien",
    "IND": "Indien"
  },
  "perimeter": {
    "id": "perimeter",
    "kicker": "DataTug Perimeter",
    "chip": "Entwickelt sich rasant",
    "title": "Wer kann auf Ihre Daten zugreifen,",
    "accent": "und warum?",
    "lede": {
      "app": "Der Zugriff auf Ihre Daten verteilt sich auf Datenbankrechte, Gruppen und Rollen, und niemand sieht das Gesamtbild. Perimeter führt ihn an einem Ort zusammen, direkt neben den Daten, die Sie in DataTug erkunden.",
      "ai": "Bevor mehr Menschen und KI-Agenten Ihre Daten abfragen, müssen Sie wissen, wer darauf zugreifen kann. Perimeter zeigt das Gesamtbild, damit Zugriff entschieden und geprüft wird, nicht geraten.",
      "io": "Perimeter ist eine einheitliche Sicht auf den Zugriff über alle Ihre Datenbanken: aufgebaut aus direkten Rechten, Gruppen und nativen Datenbankrollen, mit einem Protokoll jeder befristeten Freigabe und jeder Aktion."
    },
    "pointsLabel": "Wofür Perimeter da ist",
    "points": [
      "Sehen, wer auf welche Daten zugreifen kann und warum: direkte Rechte, Gruppen und native Datenbankrollen.",
      "Befristeten Zugriff gewähren, mit Genehmigung.",
      "Prüfen, wer was wann getan hat."
    ],
    "film": {
      "title": "Den Perimeter-Film ansehen",
      "play": "Den DataTug-Perimeter-Film abspielen",
      "player": "DataTug-Perimeter-Film",
      "close": "Video schließen"
    },
    "shortFilm": {
      "title": "Die Kurzfassung ansehen",
      "play": "Den kurzen DataTug-Perimeter-Film abspielen",
      "player": "DataTug Perimeter, der Kurzfilm"
    },
    "agentsFilm": {
      "title": "Den Film über KI-Agenten ansehen",
      "play": "Den DataTug-Film über KI-Agenten und Ihre Datenbank abspielen",
      "player": "DataTug-Film über KI-Agenten"
    },
    "status": "Perimeter entwickelt sich rasant. Der volle Funktionsumfang kommt bald.",
    "inEnglish": "Der Film ist auf Englisch.",
    "englishOnly": "(auf Englisch)",
    "videos": "Alle DataTug-Filme"
  },
  "reconcile": {
    "id": "multi-tenant",
    "kicker": "Multi-Tenant-Abgleich",
    "title": "Eine Anwendung, viele Datenbanken.",
    "accent": "Stimmen sie noch überein?",
    "lede": "Viele Unternehmen betreiben eine Anwendung als viele Datenbanken: eine pro Werk, Region oder Mandant, jede mit Produktions- und Testkopie. DataTug erkennt, dass sie dasselbe Datenmodell teilen, und gleicht einen Datenbestand über alle in einem Durchgang ab. Dabei trennt es erwartete von unerwarteten Unterschieden.",
    "caption": "Fünf Werke, Produktionsdatenbanken",
    "datasetHeader": "Daten",
    "instance": "Werk {name}",
    "rows": [
      {
        "name": "Länder",
        "rule": "Müssen übereinstimmen"
      },
      {
        "name": "Währungen",
        "rule": "Müssen übereinstimmen"
      },
      {
        "name": "Lokale Preise",
        "rule": "Dürfen abweichen"
      }
    ],
    "cells": {
      "same": "Gleich",
      "unexpected": "Unerwarteter Unterschied",
      "expected": "Erwarteter Unterschied",
      "inconclusive": "Nicht feststellbar"
    },
    "finding": "Werk C fällt aus der Reihe: Seine Länderliste nennt für Frankreich die Währung FRF, während A, B und D EUR angeben. Werk E konnte nicht gelesen werden, daher ist es nicht feststellbar, niemals „gleich“.",
    "pointsLabel": "Was der Abgleich leistet",
    "points": [
      "Regeln legen fest, was übereinstimmen muss: Referenzdaten wie Länder und Währungen überall, während ein lokaler Preis bewusst abweichen darf. KI kann eine Regel vorschlagen; sie gilt erst, wenn Sie sie bestätigen.",
      "Sehen, welche Instanz der Ausreißer ist, und bis zum Datensatz und zum Feld nachverfolgen. Mit einer Instanz vergleichen, die Sie als maßgeblich benennen, oder sehen, wie sich die Instanzen aufteilen, ohne anzunehmen, dass die Mehrheit recht hat.",
      "Jede Datenbank wird über DataTug Perimeter gelesen, mit Ihren eigenen Zugriffsrechten. Eine Datenbank, die Sie nicht lesen können, wird als nicht feststellbar gemeldet, niemals als „gleich“.",
      "Nur lesend: DataTug findet und erklärt Unterschiede und ändert Ihre Daten nie. Speichern Sie die Regel als Check, der nach Zeitplan läuft."
    ],
    "cliLabel": "Bald in der CLI"
  }
};
