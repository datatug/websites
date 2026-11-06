import type { Dict } from './en.ts';

export const de: Dict = {
  "meta": {
    "title": "DataTug.ai: Geben Sie KI-Agenten Zugriff auf Daten. Nicht unbegrenzte Macht.",
    "description": {
      "live": "Geben Sie KI-Agenten Zugriff auf Ihre Daten, ohne ihnen unbegrenzte Macht zu geben: DataTug Perimeter wird für begrenzten Zugriff, maskierte sensible Felder und freigegebene Änderungen gebaut. Antworten über Quellen hinweg, mit ihren Belegen, funktionieren schon heute.",
      "preview": "Geben Sie KI-Agenten Zugriff auf Ihre Daten, ohne ihnen unbegrenzte Macht zu geben: DataTug Perimeter wird für begrenzten Zugriff, maskierte sensible Felder und freigegebene Änderungen gebaut. Antworten über Quellen hinweg funktionieren heute in der CLI."
    },
    "siteDescription": {
      "live": "DataTug.ai: verbundene Daten mit KI untersuchen, mit den Belegen hinter der Antwort.",
      "preview": "DataTug.ai: verbundene Daten mit KI untersuchen. Antworten über Quellen hinweg funktionieren heute in der CLI."
    },
    "notFoundTitle": "Seite nicht gefunden | DataTug.ai",
    "notFoundHeading": "Diese Seite ist nicht hier.",
    "notFoundText": "Der Link ist möglicherweise veraltet oder die Seite wurde verschoben. Alles beginnt auf der Startseite.",
    "notFoundCta": "Zurück zu DataTug.ai"
  },
  "og": {
    "lines": [
      "Geben Sie KI-Agenten Zugriff auf Daten.",
      "Nicht unbegrenzte Macht."
    ],
    "sub": "DataTug Perimeter entsteht für begrenzten Zugriff, maskierte sensible Felder und Änderungen, die Sie freigeben.",
    "alt": "DataTug.ai: ein Schlepper, der ein Containerschiff führt, mit der Schlagzeile „Geben Sie KI-Agenten Zugriff auf Daten. Nicht unbegrenzte Macht.“"
  },
  "hero": {
    "title": "Geben Sie KI-Agenten Zugriff auf Daten.",
    "accent": "Nicht unbegrenzte Macht.",
    "sub": "Mit DataTug Perimeter sollen Ihre Agenten begrenzten Zugriff auf Ihre Datenbanken erhalten, sensible Felder nur maskiert sehen und Daten erst ändern, nachdem Sie zugestimmt haben. Starten Sie schon heute mit den DataTug Skills und den Zugriffsrichtlinien in der CLI.",
    "perimeterCta": "Perimeter für Ihre Agenten festlegen",
    "askLabel": "Fragen Sie Ihre Daten in einfachen Worten",
    "lede": {
      "live": "DataTug ist ein Workspace, in dem Sie und KI verbundene Daten untersuchen: in der Web-App, im Terminal oder in Ihrem eigenen Coding-Agent mit den {skills}. Antworten über Quellen hinweg, mit ihren Belegen, funktionieren schon heute. Geteilte Bedeutung und Gedächtnis sind das, was wir als Nächstes bauen.",
      "preview": "DataTug ist ein Workspace, in dem Sie und KI verbundene Daten untersuchen: in der Web-App, im Terminal oder in Ihrem eigenen Coding-Agent mit den {skills}. Antworten über Quellen hinweg funktionieren heute in der CLI. Der Belegpfad, geteilte Bedeutung und Gedächtnis sind das, was wir als Nächstes bauen."
    },
    "skillsLink": "DataTug AI Skills",
    "proof": {
      "freeCli": "Kostenlose CLI",
      "freeCliScope": "private und geschäftliche Nutzung",
      "version": "CLI {v}"
    },
    "noteAsk": "Fragen Sie in einfachen Worten",
    "artAlt": "Ein Schlepper, der DATA führt, ein unbemanntes Rechenzentrums-Containerschiff mit zwischen den Containern sichtbaren Server-Rack-Seiten.",
    "statsLabel": "Der echte Demo-Lauf in Zahlen",
    "stats": {
      "countries": "{n, plural, one {Land} other {Länder}}",
      "sources": "{n, plural, one {verbundene Quelle} other {verbundene Quellen}}",
      "tokens": "{n, plural, one {KI-Token} other {KI-Tokens}}",
      "time": "Laufzeit"
    },
    "timeValue": "{s} s",
    "statsCaption": "Aus dem echten Demo-Lauf: eine gespeicherte Abfrage, kein Modell.",
    "flowLabel": "Ein Wert, über drei Quellen verfolgt, bis in die Antwort",
    "answerStop": {
      "kind": "Antwort",
      "value": "{value} pro Million"
    },
    "views": {
      "label": "Eine Antwort, drei Ansichten davon",
      "note": "eine Antwort, drei Ansichten",
      "hint": "Wischen Sie für die anderen Ansichten",
      "show": "Anzeigen: {name}",
      "chart": {
        "name": "Diagramm",
        "next": "Stellen Sie eine Folgefrage"
      },
      "grid": {
        "name": "Ergebnistabelle",
        "title": "Ergebnis: Verkäufe pro Million Einwohner",
        "next": "Sortieren und filtern"
      },
      "trace": {
        "name": "Untersuchung",
        "title": "Untersuchung",
        "next": "Jeden Schritt prüfen"
      },
      "steps": {
        "understand": "Ermittelt, was die Frage benötigt",
        "country": "BillingCountry bedeutet ein Land",
        "sources": "Findet Bevölkerungsdaten an anderer Stelle",
        "mapping": "{total, plural, =1 {{n} von {total} Ländernamen zugeordnet} one {{n} von {total} Ländernamen zugeordnet} other {{n} von {total} Ländernamen zugeordnet}}",
        "join": "Drei Quellen verknüpft, Kennzahl berechnet"
      },
      "real": "Echter Lauf"
    }
  },
  "trace": {
    "id": "trace",
    "title": "Wie DataTug eine Antwort zusammensetzt.",
    "accent": "Öffne einen beliebigen Schritt.",
    "lede": {
      "live": "Keine Gedankenkette, sondern ein Protokoll von Aktionen, Entscheidungen und Belegen. Zuerst genau, was der echte Lauf getan hat. Dann die Untersuchung, wie DataTug sie zeigt – mit den Schritten, die noch von kommenden Funktionen abhängen, entsprechend markiert.",
      "preview": "Keine Gedankenkette, sondern ein Protokoll von Aktionen, Entscheidungen und Belegen. Zuerst genau, was der echte Lauf getan hat. Dann die Untersuchung, die DataTug künftig zeigen soll."
    },
    "asked": "Du hast gefragt: \"{q}\". Dieser Prototyp zeigt die Untersuchung für die unten vorbereitete Frage. Deine Frage wird nicht ausgeführt.",
    "real": {
      "title": "Was der echte Lauf getan hat",
      "badge": "Echter Demo-Lauf",
      "intro": "Die DataTug CLI hat eine gespeicherte TugQL-Abfrage ausgeführt. Sie verknüpft drei Quellen und ruft kein Modell auf.",
      "facts": {
        "invoices": "{n, plural, one {Chinook-Rechnung gelesen} other {Chinook-Rechnungen gelesen}}",
        "aliases": "{n, plural, one {Ländername in der Alias-Tabelle} other {Ländernamen in der Alias-Tabelle}}",
        "exact": "{n, plural, one {entspricht dem ISO-Namen} other {entsprechen dem ISO-Namen}}",
        "manual": "{n, plural, one {von Hand zugeordnet} other {von Hand zugeordnet}}",
        "population": "{n, plural, one {Weltbank-Bevölkerungsdatensatz im Snapshot} other {Weltbank-Bevölkerungsdatensätze im Snapshot}}",
        "rows": "{n, plural, one {Ergebniszeile, eine pro Land} other {Ergebniszeilen, eine pro Land}}",
        "tokens": "{n, plural, one {KI-Token} other {KI-Token}}"
      },
      "commandLabel": "Befehl",
      "logLabel": "Was ausgegeben wurde",
      "reproduce": "Reproduzieren: {repo}, Commit {commit}, DataTug CLI {version}."
    },
    "target": {
      "title": {
        "live": "Was die Untersuchung zeigt",
        "preview": "Was das Produkt zeigen wird"
      },
      "badge": {
        "live": "Echte und geplante Schritte",
        "preview": "Prototyp"
      },
      "intro": {
        "live": "Dieselbe Frage als Untersuchung in DataTug.app. Jeder Schritt ist markiert: Er ist entweder im echten Lauf passiert oder hängt von einer noch kommenden Funktion ab, die mit ihrem Status angezeigt wird.",
        "preview": "Dieselbe Frage als Untersuchung in DataTug.app. Jeder Schritt ist markiert: Er ist entweder im echten Lauf passiert oder ein Verhalten, das wir gerade entwickeln, mit seinem Status."
      },
      "frameTitle": "Untersuchung: Musikverkäufe im Verhältnis zur Bevölkerung",
      "question": "Welche Länder kaufen die meiste Musik im Verhältnis zu ihrer Bevölkerung?",
      "summary": "Schritte: {n}. Im echten Lauf: {real}. Zielverhalten: {target}.",
      "realTag": "Im echten Lauf",
      "targetTag": "Zielverhalten",
      "expandAll": "Alle ausklappen",
      "collapseAll": "Alle einklappen",
      "openMeaning": "Diesen Wert prüfen",
      "openResult": "Ergebnis ansehen",
      "noModel": "Kein Modell",
      "stateAttention": "Muss abgeglichen werden",
      "legendLabel": "Woher das Wissen kommt",
      "note": {
        "live": "Schritte mit \"Im echten Lauf\" sind passiert. Schritte mit \"Zielverhalten\" hängen von Funktionen ab, die noch kommen, und tragen jeweils ihren Status.",
        "preview": "Die Trace-Ansicht ist ein Prototyp dafür, wie DataTug.app eine Untersuchung präsentieren wird. Sie ist noch nicht im Produkt enthalten."
      }
    },
    "facts": {
      "table": "Tabelle",
      "measure": "Maßnahme",
      "dimension": "Gruppiert nach",
      "field": "Feld",
      "meaning": "Bedeutung",
      "values": "Distinct-Werte",
      "source": "Quelle",
      "dataset": "Datensatz",
      "chinook": "Chinook sagt",
      "isoKey": "ISO-Länderschlüssel",
      "isoName": "ISO-Name",
      "mapping": "Referenzdaten",
      "resolved": "Aufgelöst",
      "exact": "Entspricht dem ISO-Namen",
      "manual": "Von Hand zugeordnet",
      "path": "Verknüpfungspfad",
      "mechanism": "Wie es entschieden wird",
      "rows": "Zeilen",
      "formula": "Formel",
      "tokens": "Verwendete KI-Token"
    },
    "sources": {
      "worldBank": "Weltbank",
      "chinookAndWorldBank": "Chinook + Weltbank"
    },
    "mechanisms": {
      "jev": "Vorgeschlagen von Jev, einem Entscheidungsmodell von TypeSafe AI, dann gegen das Schema geprüft",
      "meaninggraph": "In MeaningGraph nachgeschlagen",
      "directory": "Über OVDB Directory gefunden",
      "compare": "Ein Unterschied in den Daten, die der Lauf gelesen hat. Der Lauf selbst hat nichts verglichen: Die Alias-Tabelle überbrückt die Namen",
      "reference": "In Referenzdaten nachgeschlagen, die als Dateien im Projekt liegen",
      "tugql": "Eine deterministische TugQL-Abfrage",
      "arithmetic": "Arithmetik innerhalb der Abfrage, kein Modell"
    },
    "steps": {
      "understand": {
        "title": "Ermittelt, was die Frage benötigt.",
        "summary": "Musikverkäufe gruppiert nach Land: die Tabelle Invoice, ihre Spalte Total und ihre Spalte BillingCountry. Im echten Lauf hat eine Person diese beim Schreiben der Abfrage ausgewählt. Im Produkt wird Jev, ein Entscheidungsmodell von TypeSafe AI, sie vorschlagen, und das Schema wird sie prüfen."
      },
      "country": {
        "title": "Erkennt BillingCountry als Land.",
        "summary": "MeaningGraph wird angeben, dass dieses Feld Geo.Country bedeutet, sodass niemand aus dem Spaltennamen raten muss."
      },
      "sources": {
        "title": "Findet Bevölkerungsdaten außerhalb von Chinook.",
        "summary": "Chinook enthält keine Bevölkerung. Die automatische Suche durch DataTug über das bestehende OVDB Directory ist geplant. Im echten Lauf war der Weltbank-Snapshot bereits im Projekt."
      },
      "mismatch": {
        "title": "Die Quellen schreiben Länder unterschiedlich.",
        "summary": "Chinook speichert Namen wie \"USA\". Die Bevölkerungsdaten sind nach ISO-Land verschlüsselt. Sie können nicht direkt verknüpft werden."
      },
      "mapping": {
        "title": "Eine Tabelle mit Ländernamen überbrückt sie.",
        "summary": "{total, plural, one {Der Chinook-Name wird} other {Alle {total} Chinook-Namen werden}} einem ISO-Land zugeordnet. Entspricht dem ISO-Namen: {exact}. Von Hand zugeordnet: {manual}."
      },
      "join": {
        "title": "Verknüpft die drei Quellen.",
        "summary": "Rechnungen zu Aliasen zu Bevölkerung, in einer TugQL-Abfrage. Es ist kein Modell beteiligt.",
        "snippetLabel": "Aus der gespeicherten Abfrage (TugQL)"
      },
      "metric": {
        "title": "Berechnet Verkäufe pro Million Einwohner.",
        "summary": "Eine Zeile pro Land, bereit zum Sortieren, Filtern und Visualisieren. Null KI-Token."
      }
    }
  },
  "result": {
    "id": "result",
    "title": "Die Antwort sind Daten,",
    "accent": "mit denen du weiterarbeiten kannst.",
    "lede": "Sortiere sie, filtere sie, passe die Größe an, wähle einen Balken aus, um die Zeile zu finden. Das Raster und das Diagramm sind zwei Ansichten desselben Ergebnisses.",
    "frameTitle": "Ergebnis: Umsatz pro Million Einwohner",
    "badge": "Echter Demo-Lauf",
    "note": "Die Antwort sind echte Daten",
    "columns": {
      "country": "Land",
      "sales": "Umsatz, USD",
      "population": "Bevölkerung ({year})",
      "perMillion": "Umsatz pro Million Einwohner"
    },
    "chart": {
      "title": "Umsatz pro Million Einwohner",
      "empty": "Keine Zeilen entsprechen dem Filter.",
      "axis": "USD pro Million Einwohner",
      "showing": "{total, plural, one {Zeige die oberste {n} von {total} Zeile in der aktuellen Reihenfolge} other {Zeige die obersten {n} von {total} Zeilen in der aktuellen Reihenfolge}}",
      "selectRow": "Wähle {name} im Raster aus"
    },
    "follow": {
      "label": "Eine Folgefrage",
      "badge": "Prototyp",
      "question": "Was kannst du zu diesen Daten sagen?",
      "intro": "Drei Dinge fallen auf. Jedes wird aus den Zeilen berechnet, auf die es verweist.",
      "hint": "Fahre über eine Beobachtung oder wähle sie aus, um ihre Zeilen im Raster und im Diagramm hervorzuheben.",
      "rows": "Zeilen: {n}",
      "items": {
        "usa": "Die USA haben den größten Gesamtumsatz (${sales}), rangieren aber pro Kopf auf Platz {rank} von {total}: {pm} pro Million.",
        "leaders": "{first} und {second} führen pro Kopf mit {a} und {b}, fast gleichauf.",
        "small": "{n, plural, one {{n} der Top Ten hat} other {{n} der Top Ten haben}} weniger als {limit} Millionen Einwohner. {exception} ist die Ausnahme mit {pop} Millionen."
      }
    },
    "gridLabel": "Umsatz und Bevölkerung nach Land",
    "skipGrid": "Tabelle überspringen",
    "afterGrid": "Ende der Tabelle",
    "loading": "Lade das interaktive Raster…",
    "hint": "Versuche, nach Umsatz zu sortieren: Die USA kaufen am meisten, rangieren aber pro Kopf auf Platz {rank}.",
    "source": "Aus dem echten Demo-Lauf: Chinook-Umsätze verknüpft mit Weltbank-Bevölkerung (SP.POP.TOTL, {year}). Ein aufgezeichnetes Ergebnis, keine Live-Abfrage.",
    "rowCount": "{total, plural, one {{n} von {total} Land} other {{n} von {total} Ländern}}",
    "embedNote": {
      "live": "Das Raster verwendet das DataTug AG Grid-Theme aus dem Site-Kit. Die Demo führt diese Cross-Source-Abfrage im Browser aus, und die CLI führt sie ebenfalls aus.",
      "preview": "Das Raster verwendet das DataTug AG Grid-Theme aus dem Site-Kit. Die CLI führt diese Cross-Source-Abfrage heute aus; die Ausführung derselben Abfrage im Browser ist in Entwicklung."
    }
  },
  "ways": {
    "id": "three-ways",
    "title": "Drei Wege, mit DataTug zu arbeiten",
    "accent": "KI kann bei jedem helfen.",
    "lede": "Nutze den Browser-Arbeitsbereich, Terminal-UI und CLI oder integriere DataTug in einen KI-Agenten. KI-Chat ist Teil der ersten beiden; Statusanzeigen halten jede Integration transparent.",
    "label": "Drei Wege",
    "illustrative": "Illustrativ",
    "concept": "Konzept",
    "startWith": "Starte mit",
    "untilThen": "Bis dahin",
    "statusLabel": "Status",
    "browser": {
      "title": "In deinem Browser",
      "text": "Erkunde Projekte, inspiziere Schemas und chatte über deine Daten in DataTug.app. Verwende einen von dir bereitgestellten Modellschlüssel und führe dieselbe Untersuchung im Terminal fort.",
      "surface": "DataTug.app · KI-Chat",
      "session": "Sitzung",
      "answer": "Chinook-Verkäufe mit Weltbank-Bevölkerungsdaten verknüpft.",
      "both": "Diese Untersuchung im Terminal fortsetzen",
      "more": "DataTug.app öffnen"
    },
    "terminal": {
      "title": "In deinem Terminal",
      "text": "Erkunde mit der tastaturgesteuerten Terminal-App, chatte mit KI oder führe wiederholbare Befehle in Skripten und Pipelines aus.",
      "surface": "Terminal-UI",
      "command": "datatug chat",
      "question": "Welche Länder kaufen die meiste Musik pro Kopf?",
      "answer": "Chinook-Verkäufe mit Weltbank-Bevölkerungsdaten verknüpft.",
      "result": "{countries, plural, one {{countries} Land} other {{countries} Länder}} · {sources, plural, one {{sources} Quelle} other {{sources} Quellen}}",
      "more": "Lies den Leitfaden zur Terminal-App"
    },
    "agent": {
      "title": "In deinen KI-Agenten integriert",
      "text": "Claude Code Skills unterstützen die Projekteinrichtung, Discovery, Schema-Scans und Validierung. Verbinde MCP-Tools für Schemas und gespeicherte Abfragen. Die Entwicklervorschau des MCP-Apps-Explorers ergänzt Tabellen- und Datensatzansichten, Sortierung, Blättern und erneutes Ausführen mit Parametern für gespeicherte SQLite-Abfragen. Getestet mit dem Referenz-Host der Beitragenden; folge dem MCP-Setup-Leitfaden für den unterstützten Umfang.",
      "surface": "Dein Agent",
      "installed": "Skills für die datatug CLI sind installiert.",
      "running": "Läuft",
      "done": "Fertig. Das Ergebnis ist zurück in der Konversation.",
      "more": "Sieh dir die Skills an und wie du sie installierst",
      "commands": "Befehle, die ein Agent ausführen kann"
    },
    "build": {
      "title": "Ein Assistent, in dem du baust",
      "text": "Vorgeschlagene Joins, eine einfache Erklärung einer Tabelle und eine vorgeschlagene Abfrage – direkt im Query Builder und bei der Schema-Discovery. Dies ist geplant, noch nicht umgesetzt; bis dahin kann der Chat bereits Joins entlang der Fremdschlüssel deines Schemas vorschlagen.",
      "surface": "Query Builder",
      "from": "Von",
      "join": "Join",
      "suggested": "Vorgeschlagener Join, per Fremdschlüssel",
      "add": "Hinzufügen",
      "explainTitle": "Über diese Tabelle",
      "explain": "Eine Zeile pro Verkauf, verknüpft mit einem Kunden.",
      "propose": "Abfrage vorschlagen",
      "askPlaceholder": "Frage zu diesen Tabellen stellen"
    }
  },
  "skills": {
    "id": "skills",
    "meta": {
      "title": "Skills-Plugin für Coding-Agenten | DataTug.ai",
      "description": "Installiere das DataTug Skills-Plugin in Claude Code, damit dein Agent die datatug CLI nutzen kann. Was jedes Skill macht und welche noch nicht bereit sind."
    },
    "back": "Die drei Wege, DataTug mit KI zu nutzen",
    "eyebrow": "Skills-Plugin",
    "title": "Gib deinem Coding-Agenten",
    "accent": "DataTug-Skills.",
    "lede": "Das Plugin bringt einem Coding-Agenten bei, die datatug CLI zu nutzen. Füge den Marketplace einmal hinzu, installiere das Plugin und frage dann in einfachen Worten.",
    "commandsLink": "Befehle, die dein Agent ohne Skill ausführen kann",
    "cli": {
      "id": "skills-cli",
      "title": "Zuerst die CLI.",
      "accent": "Die Skills rufen sie auf.",
      "lede": "Jedes Skill ruft die datatug CLI auf, daher muss sie installiert und in deinem PATH sein, bevor die Skills etwas tun können.",
      "link": "So installierst du die CLI",
      "check": "Prüfe, ob sie vorhanden ist:"
    },
    "install": {
      "id": "skills-install",
      "title": "Installiere das Plugin",
      "accent": "in Claude Code.",
      "lede": "Führe diese beiden Befehle in Claude Code aus. Es gibt nichts weiter zu konfigurieren.",
      "steps": {
        "marketplace": {
          "title": "Füge den Marketplace hinzu",
          "text": "Einmal pro Rechner. Er teilt Claude Code mit, wo das DataTug-Plugin liegt."
        },
        "plugin": {
          "title": "Installiere das Plugin",
          "text": "Die DataTug-Skills sind dann in jeder Claude-Code-Sitzung verfügbar."
        },
        "verify": {
          "title": "Prüfe, ob es funktioniert",
          "text": "Frage deinen Agenten:",
          "prompt": "Liste meine DataTug-Projekte auf.",
          "expect": "Er nutzt das projects-Skill, um die auf diesem Rechner registrierten DataTug-Projekte aufzulisten. Eine leere Liste bedeutet nur, dass noch keine registriert sind."
        }
      },
      "noCliBefore": "Noch keine CLI? Führe",
      "noCliAfter": "in Claude Code aus. Es zeigt, wie du die CLI für dein System installierst, und führt den Installer nie selbst aus."
    },
    "agents": {
      "id": "skills-agents",
      "title": "Mit welchen Agenten",
      "accent": "es funktioniert.",
      "lede": "Heute Claude Code und DeepSeek Harness. Die anderen sind noch nicht so weit.",
      "linkLabel": "Einrichtung",
      "items": {
        "claude": {
          "name": "Claude Code",
          "text": "Installiere es mit den beiden Befehlen oben."
        },
        "harness": { "name": "DeepSeek Harness", "text": "Installiere das DataTug-Plugin in DeepSeek Harness: ein DataTug-Tab in der rechten Seitenleiste und ein `datatug`-Werkzeug für den Agenten." },
        "codex": {
          "name": "Codex",
          "text": "Im Codex-Katalog des Marketplaces gelistet, aber noch nicht in Codex getestet. Das Plugin-Repository hat ein Codex-Manifest."
        },
        "cursor": {
          "name": "Cursor",
          "text": "Noch nicht aus diesem Marketplace installierbar. Das Plugin-Repository hat ein Manifest, das Cursor lesen kann, das aber nicht in Cursor getestet wurde."
        }
      }
    },
    "list": {
      "id": "skills-list",
      "title": "Was dein Agent damit",
      "accent": "tun kann.",
      "lede": "Ein Skill für jeden Teil der CLI, den das Plugin abdeckt. Jedes sagt, ob es heute funktioniert: Die Skills sind nur so bereit wie die CLI-Befehle dahinter.",
      "label": "Skills im Plugin",
      "dependsOn": "Basiert auf",
      "items": {
        "install": {
          "text": "Zeigt, wie die datatug CLI installiert wird, wenn sie fehlt. Es führt den Installer nie aus."
        },
        "init": {
          "text": "Erstellt ein neues DataTug-Projekt in einem von dir gewählten Ordner."
        },
        "projects": {
          "text": "Listet die auf diesem Rechner registrierten DataTug-Projekte auf und registriert ein bereits vorhandenes."
        },
        "scan": {
          "text": "Liest die Struktur einer Datenbank (Tabellen, Spalten, Schlüssel) in ein Projekt ein, sodass das Schema versioniert werden kann."
        },
        "validate": {
          "text": "Prüft, ob ein Projekt wohlgeformt ist, vor dem Commit oder in CI."
        },
        "serve": {
          "text": "Startet den lokalen DataTug-Server, mit dem sich die Web-App verbindet."
        },
        "datasets": {
          "text": "Listet die Datasets eines Projekts auf, zeigt die Definition eines Datasets und gibt seine Zeilen aus.",
          "note": "Den CLI-Befehlen dahinter kann noch nicht gesagt werden, welches Projekt verwendet werden soll, daher brechen sie mit einem Fehler ab. Verlasse dich nicht darauf."
        },
        "queries": {
          "text": "Listet die gespeicherten Abfragen eines Projekts auf und führt sie aus.",
          "note": "`datatug queries` listet jetzt die gespeicherten Abfragen eines Projekts auf, aber die Schritte des Skills zum Ausführen einer Abfrage nennen ein Unterkommando, das nicht existiert. Gespeicherte Abfragen laufen heute mit `datatug query run`, was kein Skill abdeckt."
        },
        "builder": {
          "text": "Baut mit dir im Gespräch eine schreibgeschützte Abfrage, während die Abfrage live in der DataTug-Web-App angezeigt wird.",
          "note": "Es benötigt Query-Builder-Tabs und interaktive Bearbeitungswerkzeuge. Der lokale MCP-Server stellt Schema-Erkennung und gespeicherte SQL-Abfragen bereit; er implementiert diesen UI-Vertrag nicht."
        }
      }
    },
    "source": {
      "id": "skills-source",
      "title": "Lies den Quellcode",
      "plugin": "Das Plugin auf GitHub",
      "marketplace": "Der Marketplace auf GitHub"
    }
  },
  "commands": {
    "id": "commands",
    "meta": {
      "title": "CLI-Befehle, die dein Agent ausführen kann | DataTug.ai",
      "description": "Vergleiche zwei Datenbanken, sichere und verschiebe Tabellen ohne Datumsspalten (heute), führe eine Abfrage aus und lies ein Schema: DataTug CLI-Befehle, die ein KI-Agent heute ausführen kann, mit JSON-Ausgabe wo vorhanden und einem ehrlichen Hinweis, welche ein Skill haben."
    },
    "back": "Die drei Wege, DataTug mit KI zu nutzen",
    "eyebrow": "CLI-Befehle",
    "title": "Befehle, die dein Agent ausführen kann",
    "accent": "mit oder ohne Skill.",
    "lede": "Ein KI-Coding-Agent kann jeden datatug-Befehl in einer Shell ausführen. Diese sind es wert, gekannt zu werden: Jeder wurde mit öffentlichen Beispieldaten ausgeführt, und jeder hat echte Ausgabe auf datatug.io.",
    "list": {
      "id": "commands-list",
      "title": "Vier Dinge,",
      "accent": "nach denen Agenten fragen.",
      "lede": "Was jeder Befehl tut, wie ein Agent das Ergebnis liest und ob das Plugin heute ein Skill dafür hat.",
      "label": "Befehle",
      "skillYes": "Hat ein Skill",
      "skillNo": "Noch kein Skill",
      "skillPart": "scan hat ein Skill; show nicht",
      "read": "Lies die Seite mit echter Ausgabe",
      "items": {
        "compare": {
          "title": "Vergleiche zwei Datenbanken",
          "text": "Liest das Schema und jede Zeile zweier Kopien einer Datenbank und meldet, was hinzugefügt, entfernt oder geändert wurde.",
          "agent": "Füge `--json` hinzu: ein Dokument mit einer Zusammenfassung, den Schemaänderungen und einem Datensatz jeder Abweichung. Der Exit-Status ist 0, selbst wenn die Datenbanken abweichen, daher liest der Agent die Zusammenfassung, um zu entscheiden."
        },
        "copy": {
          "title": "Sichere, stelle wieder her und verschiebe Tabellen ohne Datumsspalten",
          "text": "Kopiert Tabellen zwischen Datenbanken oder exportiert eine Datenbank in einfache Dateien, die in Git gehören. Vergleiche das Ergebnis mit der Quelle, um es zu beweisen.",
          "agent": "Diese geben Fortschritt und Fehler auf stderr aus und haben heute kein `--json`. Schließe mit `datatug compare --json` ab, um ein Urteil zu erhalten, das der Agent lesen kann. Datumsangaben und Fremdschlüssel haben bekannte Einschränkungen, die auf der Seite aufgeführt sind."
        },
        "queryRun": {
          "title": "Führe eine Abfrage aus, erhalte Zeilen zurück",
          "text": "Führt eine Abfrage gegen eine Datenbank-URL aus und gibt die Zeilen als JSON, JSONL, CSV oder YAML auf stdout aus. Zugriffsrichtlinien gelten, sofern sie nicht deaktiviert sind.",
          "agent": "Verwende `--format json` und lies stdout. Die angewandten Richtlinien werden auf stderr gemeldet, sodass der Agent sieht, was zurückgehalten wurde."
        },
        "scanShow": {
          "title": "Lies die Struktur einer Datenbank",
          "text": "Scannt eine Datenbank in ein DataTug-Projekt und gibt dann ihre Schemas, Tabellen, Spalten und Primärschlüssel aus.",
          "agent": "`datatug show --format json` gibt dieselbe Auflistung als ein JSON-Dokument aus; die Textform ist stabil, sodass zwei Läufe verglichen werden können."
        }
      }
    },
    "json": {
      "id": "commands-json",
      "title": "Was ein Agent liest",
      "accent": "aus compare.",
      "lede": "Das JSON aus dem compare-Lauf auf datatug.io: zwei Northwind-Kopien, und in der rechten wurden zwei Preise geändert, eine Kategorie hinzugefügt, ein Versandunternehmen gelöscht und eine Spalte hinzugefügt. Ein Versandunternehmen ist unten gezeigt.",
      "command": "Der Befehl",
      "output": "Die Ausgabe"
    },
    "gap": {
      "id": "commands-gap",
      "title": "Wo das Plugin aufhört.",
      "accent": "Vorerst.",
      "lede": "Das Plugin hat Skills für install, init, projects, scan, validate und serve. Compare, copy und export, query run und show haben kein Skill, daher führt ein Agent sie in einer Shell aus. Ein Skill für jeden ist eine Folgearbeit, nichts, worauf man sich heute verlassen sollte.",
      "link": "Sieh jedes Skill und seinen Status"
    },
    "checked": "Ausgeführt mit datatug {version} am {date}, nur mit öffentlichen Beispieldaten. Aussagen über andere Datenbanken, Geschwindigkeit und Skalierung werden hier nicht gemacht."
  },
  "meaning": {
    "id": "meaning",
    "title": "Gib KI Bedeutung,",
    "accent": "nicht nur ein Schema.",
    "lede": "Ein Schema sagt, dass BillingCountry Text ist. Eine Bedeutung sagt, dass es ein Land ist, das andere Systeme als IE oder IRL kennen, und wie sicher wir uns bei jedem Fakt sind. Das ist die Aufgabe von MeaningGraph. Die Verbindung zu DataTug ist geplant.",
    "points": [
      {
        "title": "Wissen hat eine Quelle",
        "text": "Jeder Fakt gibt an, ob er aus dem Schema, von einer Person, aus den Daten oder von einem Modell stammt."
      },
      {
        "title": "Es geht in beide Richtungen",
        "text": "DataTug liest MeaningGraph, bevor es ein Modell fragt, und schreibt zurück, was du bestätigst."
      },
      {
        "title": "Bedeutung überschreitet Systeme",
        "text": "Dasselbe Land kann ein Name, ein Alias oder ein ISO-Code sein. Bedeutung ist das, was sie verbindet."
      }
    ],
    "frameTitle": "Ein Wert, verfolgt über drei Quellen",
    "badge": "Echte Werte, Konzeptansicht",
    "pickLabel": "Diesem Wert folgen",
    "pickHelp": "Wähle ein Land so, wie Chinook es speichert.",
    "graphLabel": "Wie ein Wert über Quellen hinweg verbunden ist",
    "nodeHint": "Wähle einen Knoten, um seine Belege zu sehen.",
    "evidenceTitle": "Belege",
    "conceptTag": "Konzept",
    "note": "ein Wert, drei Quellen",
    "nodes": {
      "source": {
        "kind": "Chinook-Wert",
        "sub": "Invoice.BillingCountry"
      },
      "meaning": {
        "kind": "Bedeutung",
        "sub": "was dieser Wert ist"
      },
      "alias": {
        "kind": "Alias-Zeile",
        "sub": "country_aliases"
      },
      "iso": {
        "kind": "ISO 3166-Codes",
        "sub": "countries"
      },
      "worldbank": {
        "kind": "Weltbank",
        "sub": "population_wb"
      }
    },
    "edges": {
      "means": "bedeutet",
      "resolvesVia": "via",
      "hasCodes": "Codes",
      "joinsOn": "verbunden über"
    },
    "evidence": {
      "storedAsText": "In Chinook als Text gespeichert: Der Wert ist der Name \"{name}\", kein Code.",
      "distinct": "Unterschiedliche Rechnungsländer in Chinook: {total}. Jedes hat eine Alias-Zeile.",
      "conceptMeaning": "In MeaningGraph würde dieses Feld als Geo.Country deklariert. Ein solcher Datensatz existiert noch nicht: Dieser Knoten ist ein Konzept.",
      "aliasExact": "Der Alias \"{name}\" entspricht dem ISO-Ländernamen und wird dem Schlüssel {key} zugeordnet. Solche Aliase: {exact} von {total}.",
      "aliasManual": "Der Alias \"{name}\" wurde manuell \"{iso}\" (Schlüssel {key}) zugeordnet, da die Namen abweichen. Aliase, die dies benötigten: {manual} von {total}.",
      "isoStandard": "Codes {iso2} und {iso3} aus dem ISO 3166-Datensatz mit dem Schlüssel {key}.",
      "seriesDeclared": "Weltbank-Reihe SP.POP.TOTL, Gesamtbevölkerung, {year}.",
      "joinedOnKey": "Verknüpft über den Länderschlüssel {key}, was eine Bevölkerung von {pop} Millionen ergibt."
    },
    "populationLine": "Bevölkerung {pop} Millionen",
    "status": "Die Werte, die Alias-Tabelle und die Bevölkerungszahlen stammen aus dem echten Lauf. Der Bedeutungsknoten Geo.Country ist ein Konzept: Die MeaningGraph-Integration ist geplant."
  },
  "learn": {
    "id": "learn",
    "title": "Es lernt, während du arbeitest,",
    "accent": "und prüft, bevor es glaubt.",
    "lede": "Abfragen, Joins und die Art, wie du navigierst, hinterlassen Belege. Die Idee: DataTug verwandelt wiederholte Belege in Wissen, das du bestätigen kannst, und verwendet es dann wieder, ohne erneut ein Modell zu fragen.",
    "frameTitle": "Eine Beziehung, die DataTug bemerkt hat",
    "badge": "Konzept",
    "evidence": [
      "In jeder gespeicherten Abfrage, die es berührt, als Land verwendet",
      "Werte gegen die Referenzliste geprüft. Übereinstimmungen: {n} von {n}",
      "Noch von niemandem bestätigt"
    ],
    "confirm": "Für das Team bestätigen",
    "reset": "Rückgängig",
    "confirmedLine": "Von dir bestätigt. Die nächste Untersuchung schlägt dies nach, statt ein Modell zu fragen.",
    "cycleTitle": "Einmal ableiten. Prüfen. Merken. Wiederverwenden.",
    "cycle": [
      {
        "name": "Ableiten",
        "text": "Ein Muster oder ein Modell schlägt vor, was etwas bedeutet."
      },
      {
        "name": "Prüfen",
        "text": "DataTug prüft den Vorschlag anhand der echten Daten."
      },
      {
        "name": "Merken",
        "text": "Was Bestand hat, wird mit seinen Belegen im Projekt gespeichert."
      },
      {
        "name": "Wiederverwenden",
        "text": "Die nächste Untersuchung beginnt mit dem, was bekannt ist."
      }
    ],
    "compoundTitle": "Jede Untersuchung macht die nächste klüger.",
    "compoundLede": "Das Designziel für eine Frage, die immer wieder gestellt wird:",
    "compound": [
      {
        "when": "Erstes Mal",
        "text": "Ein Modell hilft beim Planen. Eine Person bestätigt das Mapping.",
        "cost": "Modellaufrufe: mehrere"
      },
      {
        "when": "Zweites Mal",
        "text": "Das Mapping wird nachgeschlagen. Kein Modell für diesen Schritt.",
        "cost": "Modellaufrufe: weniger"
      },
      {
        "when": "Bekannter Pfad",
        "text": "Jeder Schritt ist bekannt. Das ist genau das, was der echte Demo-Lauf bereits ist.",
        "cost": "Modellaufrufe: keine"
      }
    ],
    "status": "Aus deiner Arbeit zu lernen ist eine Idee, die wir testen. Die Schleife ist das Designziel, kein ausgeliefertes Verhalten."
  },
  "decide": {
    "id": "decide",
    "title": "Nicht jeder Schritt",
    "accent": "braucht ein großes Modell.",
    "lede": "DataTug ist darauf ausgelegt, zuerst den leichtesten zuverlässigen Mechanismus zu verwenden und anzugeben, welcher verwendet wurde: was bereits bekannt ist, dann ein kleines Entscheidungsmodell, dann ein großes Modell, dann Sie.",
    "rungs": [
      {
        "name": "Deterministisches Wissen",
        "when": "wenn wir es wissen",
        "text": "Schema, bestätigte Bedeutungen, Referenzdaten, gespeicherte Abfragen. Kostenlos, sofort, wiederholbar."
      },
      {
        "name": "Ein leichtgewichtiges Entscheidungsmodell",
        "when": "wenn wir können",
        "text": "Jev, ein Entscheidungsmodell von TypeSafe AI, bewertet Kandidatentabellen, Felder und Join-Pfade. Das Schema prüft dann die Auswahl."
      },
      {
        "name": "Generative KI",
        "when": "wenn wir sie brauchen",
        "text": "Neue Fragen, Pläne, die noch niemand gesehen hat, Erklärungen in einfacher Sprache."
      },
      {
        "name": "Ein Mensch",
        "when": "wenn Bestätigung wichtig ist",
        "text": "Sie bestätigen, was von da an als vertrauenswürdig gilt."
      }
    ],
    "exampleTitle": "Welche Tabellen sind für diese Frage relevant?",
    "exampleBadge": "Konzept",
    "exampleNote": "Bewertet von Jev, einem Entscheidungsmodell von TypeSafe AI. Die gewählte Tabelle wird dann gegen das Schema validiert.",
    "exampleChosen": "Ausgewählt"
  },
  "provenance": {
    "id": "provenance",
    "title": "Menschen und KI",
    "accent": "bauen gemeinsam Verständnis auf.",
    "lede": "Nicht jedes Wissen verdient das gleiche Vertrauen. DataTug ist darauf ausgelegt, den Unterschied bei jeder Aussage sichtbar zu halten, damit Sie erkennen können, was deklariert und was geraten wurde.",
    "legendLabel": "Herkunftsklassen",
    "exampleBadge": "Beispiel",
    "exampleLines": [
      "In wiederholten Abfragen gesehen",
      "Werte gegen Daten verifiziert",
      "Vom Team bestätigt"
    ],
    "exampleCaption": "Die Wiederverwendung benötigt dann keinen Modellaufruf."
  },
  "investigate": {
    "id": "investigate",
    "title": "Untersuchen,",
    "accent": "nicht nur SQL generieren.",
    "lede": "Eine Abfrage ist ein Zug in einer Untersuchung. DataTug ist um das Ganze herum gebaut: die Frage, den Weg, den du genommen hast, die Beweise und was du dabei gelernt hast.",
    "lanesLabel": "Drei Arten, mit Daten zu arbeiten",
    "lanes": [
      {
        "name": "Ein Datenbank-Client",
        "flow": [
          "Du",
          "SQL",
          "Datenbank"
        ]
      },
      {
        "name": "Ein KI-Datenbank-Client",
        "flow": [
          "Du oder ein Agent",
          "Generiertes SQL",
          "Datenbank"
        ]
      },
      {
        "name": "DataTug",
        "flow": [
          "Du + KI",
          "Untersuchung",
          "Bedeutung",
          "Verbundene Daten",
          "Beweise",
          "Wiederverwendbares Wissen"
        ]
      }
    ],
    "waysTitle": "Einstiegsmöglichkeiten",
    "ways": [
      "Natürliche Sprache",
      "SQL",
      "TugQL",
      "Navigation",
      "Tabellen",
      "Diagramme",
      "CLI",
      "TUI",
      "Agenten"
    ],
    "waysText": "Sie ergänzen sich. Nutze, was für den nächsten Schritt am schnellsten ist, egal ob du SQL schreibst oder nicht.",
    "differsTitle": "Was anders ist",
    "differs": {
      "meaning": {
        "title": "Der Agent sieht Bedeutung",
        "text": "Nicht nur Tabellen- und Spaltennamen, sondern wofür sie stehen."
      },
      "sources": {
        "title": "Es funktioniert über Quellen hinweg",
        "text": "Verbinde eine Datenbank mit einem externen Datensatz in einer Abfrage."
      },
      "memory": {
        "title": "Es erinnert sich zwischen Sitzungen",
        "text": "Was du bestätigt hast, ist beim nächsten Mal da, mit seinen Beweisen."
      },
      "session": {
        "title": "Eine Sitzung, drei Schnittstellen",
        "text": "Web, Terminal-UI und CLI arbeiten auf derselben Sitzung."
      }
    }
  },
  "data": {
    "id": "data",
    "title": "Lass die KI nicht raten,",
    "accent": "was sie nachschlagen kann.",
    "lede": "Chinook sagt \"USA\", die Bevölkerungsdaten sagen \"us\", und ISO nennt dasselbe Land USA und \"United States\". Das ist ein Fakt zum Nachschlagen, nicht etwas, das ein Modell bei jeder Frage neu herausfinden muss. Also behalte es als Tabelle: einmal gespeichert, versioniert, überprüft wie Code.",
    "mapTitle": "Referenzdaten: country_aliases",
    "mapBadge": "Echte Demo-Daten",
    "mapColumns": [
      "Alias",
      "Land",
      "Wie es abgeglichen wurde"
    ],
    "matchExact": "entspricht dem ISO-Namen",
    "matchManual": "von Hand abgeglichen",
    "mapCaption": "Die drei Namen, die eine Person brauchten, und einer, der nicht. Das Mapping sind erstklassige Daten, nicht etwas, das ein Modell bei jeder Frage neu ableitet.",
    "fileTitle": "Dieselbe Zeile als Datei in Git",
    "fileBadge": "Echte Datei",
    "note": "überprüfbar in einem Pull Request",
    "kindsTitle": "Vier Arten dauerhafter Untersuchungsdaten",
    "kinds": [
      {
        "name": "Referenzdaten",
        "text": "Länder, Währungen, interne IDs und Standards, Status-Mappings, Nachschlagetabellen."
      },
      {
        "name": "Snapshots",
        "text": "Zeitpunktkopien für Vorfälle, Testfehler, Migrationsproben und Regressions-Fixtures."
      },
      {
        "name": "Zwischengespeicherte Daten",
        "text": "Externe oder teure Daten, die einmal abgerufen werden, nicht bei jedem Lauf."
      },
      {
        "name": "Sitzungsdaten",
        "text": "Ausgewählte Datensätze, verdächtige Transaktionen, Zwischen-Joins und temporäre Mappings."
      }
    ],
    "homesTitle": "Wo es lebt",
    "homes": {
      "ingitdb": {
        "text": "inGitDB ist heute live: menschenlesbare Dateien in Git, die verzweigbar, in einem Pull Request überprüfbar und in CI reproduzierbar sind. Die Verwaltung von Projektdaten auf diese Weise aus DataTug heraus ist geplant."
      },
      "ovdb": {
        "text": "OVDB und sein öffentliches Directory sind heute live und bieten eine gemeinsame Möglichkeit, sehr unterschiedliche Datenbankquellen zu entdecken und zu beschreiben. Die automatische Quellenerkennung innerhalb von DataTug über das Directory ist geplant."
      }
    }
  },
  "interfaces": {
    "id": "interfaces",
    "title": "Eine Intelligenz,",
    "accent": "viele Schnittstellen.",
    "lede": "Die Sitzung gehört DataTug, nicht der Schnittstelle. Starte im Terminal, öffne das Grid im Browser und komm mit demselben Kontext zurück. Oder umgekehrt.",
    "termTitle": "Terminal",
    "webTitle": "DataTug.app",
    "illustrative": "Illustrativ",
    "term": {
      "session": "Sitzung",
      "synced": "synchronisiert",
      "done": "Chinook mit Weltbank-Bevölkerung gejoint.",
      "open": "o  Grid im Browser öffnen"
    },
    "web": {
      "session": "Sitzung",
      "resumed": "Vom Terminal fortgesetzt",
      "back": "Jederzeit zum Terminal zurückkehren; es ist dieselbe Sitzung."
    },
    "note": "dieselbe Sitzung, beide Orte",
    "channelsTitle": "Skripte und eingebettete Ansichten",
    "channels": {
      "cli": {
        "name": "CLI",
        "text": "Einmalige Befehle für Pipelines und Skripte, mit integrierter verwalteter KI."
      },
      "embeds": {
        "name": "Einbettungen",
        "text": "Füge ein Live-Grid oder -Diagramm auf jeder Seite ein."
      }
    },
    "modelsTitle": "Dein Modell oder unseres.",
    "modelsText": "DataTug AI ist nicht an einen Anbieter gebunden.",
    "models": {
      "byok": {
        "name": "Bring deinen eigenen Schlüssel mit",
        "text": "Verwende deinen eigenen API-Schlüssel bei dem Anbieter, dem du bereits vertraust, im Browser oder in der CLI."
      },
      "managed": {
        "name": "Verwaltete KI",
        "text": "Von DataTug verwaltete KI ohne einzurichtenden Schlüssel: in der CLI und der Web-App. Deine Prompts, das Schema und der Abfragetext gehen in die Cloud. Zeilenwerte nicht."
      }
    }
  },
  "bubbles": {
    "id": "bubbles",
    "title": "Wenn eine Antwort mehr braucht als Text,",
    "accent": "lass eine Bubble aufploppen.",
    "lede": "Eine Bubble ist eine kleine interaktive Oberfläche – etwa ein Grid, ein Diagramm oder ein Inspector –, die in der Unterhaltung erscheint und sich mit anderen zu reicheren Tools zusammensetzt. UIBubbles ist der offene Standard dafür.",
    "frameTitle": "Chat mit Bubbles",
    "badge": "Konzept",
    "user1": "Zeig die Top-Länder als Grid.",
    "user2": "Mach daraus ein Diagramm.",
    "user3": "Warum wird {name} auf {iso3} abgebildet?",
    "ai1": "Hier sind die Länder, sortiert nach Umsatz pro Million Einwohner.",
    "ai2": "Als Diagramm dargestellt und mit dem Grid verknüpft.",
    "ai3": "Hier ist der Beleg für diese Zuordnung.",
    "pop": "Bubble aufploppen lassen",
    "bubbleNames": {
      "grid": "Grid",
      "chart": "Diagramm",
      "inspector": "Inspector"
    },
    "gridHead": [
      "Land",
      "Pro Million"
    ],
    "inspectorLines": [
      "Abgebildet von „{name}“ über Referenzdaten des Projekts",
      "Geprüfte Namen: {n}. Aufgelöst: {n}."
    ],
    "note": "Dies ist ein handgebautes Konzept der Erfahrung. Die Bubble-Runtime ist geplant.",
    "link": "Über UIBubbles"
  },
  "lifecycle": {
    "id": "lifecycle",
    "title": "Wissen sollte nicht zurückgesetzt werden",
    "accent": "in keiner Phase der Entwicklung.",
    "lede": "Was eine Phase über die Daten lernt, sollte der nächsten zur Verfügung stehen. Das Ziel von DataTug und MeaningGraph ist, es von der ersten Idee bis zum Alltagsbetrieb mitzutragen.",
    "stagesLabel": "Phasen der Softwareentwicklung",
    "stages": [
      {
        "name": "Erdenken",
        "text": "Die bereits vorhandenen Daten und das Domänenwissen erkunden."
      },
      {
        "name": "Entwerfen",
        "text": "Entitäten, Bedeutungen, Identifikatoren, Beziehungen und Zuordnungen definieren."
      },
      {
        "name": "Entwickeln",
        "text": "Entwickler und Agenten nutzen das Bekannte und geben Entdeckungen zurück."
      },
      {
        "name": "Testen",
        "text": "Fehler untersuchen, Umgebungen vergleichen, gefundene Randfälle behalten."
      },
      {
        "name": "Betreiben",
        "text": "Support und Agenten untersuchen echtes Verhalten mit allem bisher Gelernten."
      }
    ],
    "incidentTitle": "Incident ist ein Zustand, keine sechste Phase.",
    "incidentText": "Er kann während der Entwicklung, im Test, im Staging oder in der Produktion auftreten. Ein früher Incident ist ein Geschenk: Er zeigt ein Problem, bevor es Kunden tun, solange es noch günstig zu beheben ist.",
    "incidentMark": "Incident möglich",
    "incidentFlow": "Jeder löst eine gezielte Untersuchung aus, und was er lehrt, fließt in die kommende Arbeit zurück.",
    "saying": "Der beste Produktions-Incident ist der, der bereits im Test abgefangen wurde."
  },
  "incidentius": {
    "id": "incidentius",
    "title": "Druck offenbart Wahrheit.",
    "accent": "Behalte sie.",
    "quote": "Incidents sind Momente hohen Drucks, in denen wichtige Wahrheiten über Systeme und Daten zutage treten. Bewahre diese Wahrheiten, statt sie zu verlieren, wenn der Incident endet.",
    "roles": [
      {
        "name": "DataTug",
        "text": "Hilft dir bei der Untersuchung, während sie geschieht."
      },
      {
        "name": "MeaningGraph",
        "text": "Bewahrt, was festgestellt wurde: Bedeutungen, Beziehungen und Diagnosewissen."
      },
      {
        "name": "Incidentius",
        "text": "Hält den Incident selbst fest: das Ereignis, den Kontext und die Reaktion."
      }
    ],
    "reuse": "Die Idee: Entdeckungen behalten ihre Verbindung zurück zu dem Incident, der sie gelehrt hat, und kommen in zukünftigen Incidents, in der Entwicklung, in Regressionstests und in der Prävention wieder.",
    "cta": "Besuche Incidentius.com"
  },
  "safety": {
    "id": "safety",
    "title": "Kontrolle",
    "accent": "kommt zuerst.",
    "lede": "KI auf Produktionsdaten zu richten, sollte von Grund auf sicher sein. Genau das gilt heute – und das steht noch aus, Aussage für Aussage.",
    "listLabel": "Sicherheitsfähigkeiten und ihr Status",
    "items": {
      "local-execution": "Führe DataTug auf deiner eigenen Maschine neben deinen Daten aus: Abfragen laufen lokal. Bei verwalteter KI gehen deine Prompts, das Schema und der Abfragetext in die Cloud. Zeilenwerte nicht.",
      "access-policies": "Begrenze, was eine Rolle lesen darf, über richtliniendurchgesetzte gespeicherte Abfragen – heute bei SQLite- und inGitDB-Quellen. Ohne gesetzte Richtlinie ist der Zugriff unbeschränkt, und der Terminal-Datenbank-Viewer wendet noch keine Richtlinien an.",
      "readonly-connections": "Verbinde dich schreibgeschützt mit einer Quelle, sodass eine Untersuchung sie nicht verändern kann.",
      "approval-gates": "Genehmige einen Untersuchungsschritt, bevor er läuft, statt einem ganzen Plan auf einmal zu vertrauen.",
      "meaning-masking": "Maskiere sensible Werte auf dem Server – gesteuert davon, was ein Feld bedeutet, nicht von seinem Namen.",
      "model-data-controls": "Entscheide, was ein externes Modell erreicht – bis auf Feldebene.",
      "audit-trail": "Ein Audit-Trail, der derselbe Datensatz ist wie Provenienz: wer oder was hat dies getan, aus welchem Beleg."
    }
  },
  "ecosystem": {
    "id": "ecosystem",
    "title": "Wie die Teile",
    "accent": "zusammenpassen.",
    "lede": "Du hast sie oben einzeln kennengelernt. Jedes hat genau eine Aufgabe, und keines davon ist Voraussetzung für den Start.",
    "youAreHere": "Der Workspace",
    "visit": "{name} besuchen"
  },
  "fit": {
    "id": "fit",
    "title": "Für wen es heute passt,",
    "accent": "und wer noch warten sollte.",
    "lede": "DataTug ist früh dran. Hier steht, wem es schon heute gut dient und wer noch warten sollte.",
    "bestTitle": "Heute am besten geeignet",
    "best": [
      "Du untersuchst Daten, die an mehr als einem Ort liegen.",
      "Du wechselst zwischen Terminal und Browser und willst in beiden dieselbe Session.",
      "Du willst deinen eigenen Model-Key mitbringen oder verwaltetes AI in der CLI oder im Browser nutzen.",
      "Du magst Tools, die du inspizieren, skripten und selbst ausführen kannst.",
      "Du gestaltest Bedeutung und Provenienz lieber gemeinsam mit uns, statt darauf zu warten."
    ],
    "notDemo": {
      "live": "Du musst heute eine Untersuchung in der App speichern und teilen können. Das Speichern einer Untersuchung und das Klonen des Demo-Projekts sind geplant.",
      "preview": "Du brauchst heute einen schrittweisen Evidenz-Trace in der App. Er ist in Entwicklung; diese Seite zeigt den Prototyp."
    },
    "notTitle": "Noch nicht die beste Wahl",
    "not": [
      "Du brauchst AI, die bereits weiß, was deine Felder bedeuten. Die MeaningGraph-Integration ist geplant.",
      "Du brauchst einen Dashboard-Builder für viele Teams. DataTug untersucht Daten; es ist keine BI-Suite.",
      "Du willst Ein-Klick-Setup für jeden Agenten. Der lokale MCP-Server braucht einen laufenden DataTug-Daemon und eine stdio-Client-Konfiguration.",
      "Du brauchst serverseitige Maskierung und Freigabe-Gates für Produktionsdaten. Beides ist geplant."
    ]
  },
  "status": {
    "id": "status",
    "title": "Was heute funktioniert,",
    "accent": "und was noch bevorsteht.",
    "lede": "Diese Liste zeigt den Funktionsstatus von DataTug. Die Verfügbarkeit der Ecosystem-Projekte wird separat beschrieben.",
    "legendTitle": "Was die Labels bedeuten",
    "legend": {
      "available": "Ausgeliefert. Du kannst es heute nutzen.",
      "preview": "Funktioniert von Anfang bis Ende, aber noch nicht überall.",
      "in-development": "Wird gerade gebaut. Plane noch nicht damit.",
      "planned": "Designt und eingeplant, noch nicht begonnen.",
      "exploring": "Eine Idee, die wir testen. Sie kann sich ändern oder verworfen werden."
    }
  },
  "install": {
    "copy": "Installationsanleitung kopieren",
    "copiedButton": "Kopiert",
    "copied": "Kopiert. Fügen Sie ihn in Ihren KI-Agenten ein.",
    "failed": "Ihr Browser hat das Kopieren nicht erlaubt. Der Satz unten ist markiert: Kopieren Sie ihn mit Strg+C oder Cmd+C.",
    "fallback": "Fügen Sie dies in Ihren KI-Agenten ein:",
    "copiesHint": "Kopiert Anweisungen für Ihren KI-Agenten.",
    "prompt": {
      "skills": "Lies {url} und folge der Anleitung, um DataTug für mich einzurichten. Frag mich, bevor du etwas installierst oder Einstellungen änderst.",
      "perimeter": "Lies {url} und folge der Anleitung, um DataTug Perimeter für mich einzurichten. Frag mich, bevor du etwas installierst oder Einstellungen änderst."
    },
    "read": "Die Anleitung lesen, die Ihr Agent bekommt",
    "works": "Getestet mit Claude Code und DeepSeek Harness; funktioniert mit jedem Agenten, der eine Webseite lesen kann. Die Anleitung weist Ihren Agenten an, vor jeder Änderung nachzufragen und nie nach Datenbankpasswörtern zu fragen."
  },

  "problems": {
    "id": "ai-problems",
    "title": "Drei Probleme,",
    "accent": "auf die jedes Team mit KI-Agenten stößt.",
    "lede": "DataTug beantwortet jedes mit einem Teil derselben Plattform. Gemeinsam sind sie stärker.",
    "label": "Drei Probleme mit KI-Agenten und Daten",
    "items": {
      "access": {
        "kicker": "Unkontrollierter Zugriff",
        "title": "Ein Agent mit Ihrem Datenbankpasswort kann alles tun.",
        "text": "Perimeter wird gebaut, um eine Grenze zwischen Agent und Daten zu ziehen: Zugriff nur auf das, was die Aufgabe braucht, maskierte sensible Felder und Änderungen erst nach Ihrer Freigabe.",
        "link": "So funktioniert Perimeter",
        "artAlt": "Ein gemalter Hafendamm: Der Schlepper fährt durch das eine offene Tor, während die anderen Fahrrinnen mit Bojen abgesperrt sind."
      },
      "meaning": {
        "kicker": "Kein Verständnis",
        "title": "Agenten wissen nicht, was Ihre Daten bedeuten.",
        "text": "MeaningGraph wird gebaut, um festzuhalten, was Tabellen und Spalten bedeuten und wie sie zusammenhängen. Die DataTug Skills bringen Ihrem Agenten schon heute die Befehle bei, die Ihre Daten lesen.",
        "link": "So funktioniert Bedeutung",
        "artAlt": "Ein Navigator studiert eine Seekarte, deren Inseln durch feine blaue Fäden verbunden sind."
      },
      "investigate": {
        "kicker": "Verlorene Untersuchungen",
        "title": "Agenten tun sich schwer, einem Problem über Systeme hinweg zu folgen.",
        "text": "Detective wird gebaut, um den Fall festzuhalten: die verfolgten Datensätze, die ausgeführten Abfragen und das Gefundene, damit Sie und der Agent mit denselben Belegen arbeiten. Die Skills geben dem Agenten die Befehle.",
        "link": "So funktionieren Untersuchungen",
        "artAlt": "In der Abenddämmerung erfasst der Suchscheinwerfer des Schleppers einen einzelnen Containerstapel unter vielen am Kai."
      }
    },
    "meetTitle": "Wo sie zusammentreffen",
    "meet": [
      "Perimeter bestimmt, was jeder Skill und jeder Untersuchungsschritt lesen darf.",
      "MeaningGraph sagt Detective, wie Datensätze in verschiedenen Systemen zusammenhängen.",
      "Über die Skills erreicht Ihr Agent alle drei."
    ]
  },

  "perimeterPage": {
    "meta": {
      "title": "DataTug Perimeter: kontrollierter Datenzugriff für KI-Agenten | DataTug.ai",
      "description": "DataTug Perimeter wird gebaut, um KI-Agenten begrenzten Zugriff auf Ihre Daten zu geben, sensible Felder zu maskieren, bevor sie den Agenten erreichen, und Änderungen erst nach Ihrer Freigabe auszuführen. Was heute funktioniert und wie Sie starten."
    },
    "eyebrow": "DataTug Perimeter",
    "title": "Legen Sie einen Perimeter fest",
    "accent": "für Ihre KI-Agenten.",
    "lede": "Lassen Sie einen Agenten mit Ihren Datenbanken arbeiten, ohne ihm die Schlüssel zu geben. Perimeter wird gebaut, um zu entscheiden, was er lesen darf, zu verbergen, was er nicht sehen darf, und Sie zu fragen, bevor sich etwas ändert.",
    "cta": "Perimeter für Ihre Agenten festlegen",
    "skillsLink": "Nur die Skills? Zur Skills-Seite",
    "pillars": {
      "id": "perimeter-pillars",
      "title": "Drei Kontrollen",
      "accent": "zwischen einem Agenten und Ihren Daten.",
      "lede": "Jede sagt, was heute funktioniert und was noch aussteht.",
      "items": {
        "access": {
          "title": "Zugriff kontrollieren",
          "text": "Legen Sie fest, welche Datenbanken, Tabellen, Zeilen und Felder ein Agent lesen darf. Heute: standardmäßig nur lesend, und Zugriffsrichtlinien in lokalen Dateien, die `datatug query run` anwendet, bevor es eine Zeile liest; eine Richtlinie kann alles verbieten, was ihre Regeln nicht erlauben.",
          "artAlt": "Ein gemalter Hafendamm: Der Schlepper fährt durch das eine offene Tor, während die anderen Fahrrinnen mit Bojen abgesperrt sind."
        },
        "mask": {
          "title": "Sensible Felder maskieren",
          "text": "E-Mail-Adressen, Telefonnummern, Tokens und andere sensible Werte sollen maskiert werden, bevor sie den Agenten erreichen, damit sie weder in seinen Kontext noch zu seinem Modellanbieter gelangen. Heute kann eine lokale Richtlinie Felder mit einer Feld-Allowlist weglassen.",
          "artAlt": "Das Containerschiff DATA wird durch das Hafentor geschleppt, einige seiner Container sind mit Planen abgedeckt."
        },
        "approve": {
          "title": "Änderungen freigeben",
          "text": "Ein Agent wird eine einzelne, konkrete Änderung mit Begründung und Zeitlimit anfragen. Sie genehmigen sie, und nur diese Operation wird ausgeführt. Agenten können heute nicht über DataTug schreiben.",
          "artAlt": "Ein Hafen-Signalturm zeigt ein einzelnes grünes Licht, während der Schlepper die Bojenlinie überquert."
        }
      }
    },
    "story": {
      "id": "perimeter-story",
      "label": "Beispielszenario",
      "title": "Ein Kunde kann sich nicht anmelden.",
      "accent": "Wie ein Agent das innerhalb des Perimeters beheben wird.",
      "lede": "Ein Beispiel dafür, wohin Perimeter sich entwickelt, keine Aufzeichnung eines echten Laufs. Maskierung, begrenzte Freigabe und das Audit-Protokoll sind geplant.",
      "stepsLabel": "Das Szenario, Schritt für Schritt",
      "artAlt": "Nachts liegt der Schlepper neben einem kleinen Hafenbüro mit einem erleuchteten Fenster und einem aufgeschlagenen Logbuch auf der Reling.",
      "steps": {
        "ask": {
          "title": "Sie fragen den Agenten",
          "text": "Kunde 4182 sagt, er kann sich nicht anmelden. Finde heraus, warum."
        },
        "read": {
          "title": "Er liest innerhalb seines Bereichs",
          "text": "Er darf die Tabelle der Konten lesen, und nur die Zeile dieses Kunden."
        },
        "mask": {
          "title": "Sensible Werte kommen maskiert an",
          "text": "Er sieht, dass das Konto nach fünf fehlgeschlagenen Versuchen gesperrt wurde. E-Mail-Adresse und Telefonnummer erreichen ihn maskiert."
        },
        "request": {
          "title": "Er bittet um eine Änderung",
          "text": "Konto 4182 entsperren: eine Zeile, ein Feld, für 15 Minuten, mit Begründung."
        },
        "approve": {
          "title": "Sie genehmigen",
          "text": "Sie sehen genau, was sich ändern wird und warum, und geben es frei."
        },
        "run": {
          "title": "Nur diese Operation wird ausgeführt",
          "text": "Die Entsperrung wird ausgeführt. Alles andere, was der Agent versucht, wird abgelehnt."
        },
        "audit": {
          "title": "Es ist protokolliert",
          "text": "Wer gefragt hat, wer genehmigt hat, was ausgeführt wurde und wann, in einem einzigen Audit-Eintrag."
        }
      }
    },
    "trust": {
      "id": "perimeter-trust",
      "title": "Was Perimeter versprechen kann,",
      "accent": "und was nicht.",
      "items": {
        "local": {
          "title": "Lokales DataTug ist keine Offline-KI",
          "text": "DataTug läuft auf Ihrem Rechner, neben Ihren Daten. Das Modell Ihres Agenten nicht unbedingt: Was der Agent liest, geht an seinen Modellanbieter, es sei denn, Sie betreiben ein lokales Modell."
        },
        "before": {
          "title": "Maskierung muss vor dem Agenten passieren",
          "text": "Sobald ein Wert im Kontext eines Agenten steht, kann ihn nichts mehr zurückholen. Deshalb ist Perimeter darauf ausgelegt, auf dem Weg zum Agenten zu maskieren, nicht danach."
        },
        "bypass": {
          "title": "Es hält nur, wenn der Agent es nicht umgehen kann",
          "text": "Wenn der Agent zusätzlich das Datenbankpasswort, einen Verbindungsstring in seiner Umgebung oder einen anderen Weg zu den Daten hat, kann Perimeter ihn nicht aufhalten. Geben Sie Ihrem Agenten DataTug, nicht Ihre Zugangsdaten."
        },
        "today": {
          "title": "Was heute funktioniert",
          "text": "Standardmäßig nur lesender Zugriff, eine Allowlist für exakte Tabellen und lokale Zugriffsrichtlinien, die die CLI selbst anwendet. Diese Richtlinien halten einen ehrlichen Agenten in seinen Grenzen; sie sind keine Grenze gegen einen Agenten, der andere Befehle ausführen kann."
        }
      },
      "docs": "Zugriffsrichtlinien in der Dokumentation",
      "mcpDocs": "Lokales MCP: Einrichtung und Datenschutz"
    },
    "closing": {
      "title": "Beginnen Sie mit einer Datenbank.",
      "accent": "Behalten Sie die Schlüssel.",
      "text": "Ihr Agent richtet die DataTug CLI und die Skills ein, erklärt, was Perimeter heute auf Ihrem Rechner kann, und fragt vor jeder Änderung nach.",
      "pricing": "Tarife und Preise ansehen"
    }
  },

  "start": {
    "id": "start",
    "title": "Erst ansehen.",
    "accent": "Installieren, wenn du überzeugt bist.",
    "live": {
      "lede": "Die Demo braucht kein Konto und keine Installation. Stelle eine Frage, sieh die Antwort als Grid und Chart und öffne die Schritte dahinter.",
      "ask": {
        "name": "Fragen",
        "text": "Führe eine Frage in der Live-Demo aus, ohne Anmeldung."
      }
    },
    "preview": {
      "lede": "Die Live-Demo ist in Entwicklung. Heute kannst du den Prototyp auf dieser Seite durchgehen oder die CLI installieren und die echte Abfrage selbst ausführen.",
      "ask": {
        "name": "Fragen",
        "text": "Bald: eine Frage in der Live-Demo ausführen, ohne Anmeldung. Heute: der Prototyp auf dieser Seite."
      }
    },
    "install": "CLI installieren",
    "docs": "Docs lesen",
    "journeyTitle": "Wie es weitergeht",
    "journey": {
      "inspect": {
        "name": "Inspizieren",
        "text": "Öffne jeden Schritt der Untersuchung und sieh das Ergebnis als Grid und Chart."
      },
      "keep": {
        "name": "Behalten",
        "text": "Das Speichern einer Untersuchung, das Klonen des Demo-Projekts und das Anbinden eigener Daten sind geplant."
      }
    },
    "free": "Die CLI ist für persönliche und geschäftliche Nutzung innerhalb der Limits des Free-Plans kostenlos.",
    "freeLink": "Preise ansehen",
    "skills": "Die AI-Skills sind Open Source (MIT).",
    "skillsLink": "Skills auf GitHub"
  }
};
