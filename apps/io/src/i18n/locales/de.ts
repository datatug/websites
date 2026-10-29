import type { PowerfulCopy, CommandPageCopy } from "../cli-commands.ts";

export const cliPageCopy = {
  "title": "CLI",
  "description": "Die DataTug-Kommandozeilenanwendung – TUI für Menschen, CLI für Pipelines und KI-Agenten.",
  "eyebrow": "Apps / CLI",
  "headline": "Ein Binary. Zwei Modi.",
  "lede": "datatug wird als einzelnes Binary mit einer Vollbild-TUI für Menschen und One-Shot-CLI-Befehlen für Shell-Pipelines und KI-Agenten ausgeliefert.",
  "tuiTitle": "Modus 1 – TUI (interaktiv)",
  "tui": "Vollbild-Textoberfläche für Menschen. Projektauswahl, Schema-Baum, Abfrage-Editor, Ergebnisbereich, Verlauf. Am besten für Ad-hoc-Erkundung auf einer Entwickler-Workstation.",
  "tty": "Erfordert ein TTY. Unterstützte Terminals: iTerm2, Alacritty, kitty, Terminal.app, Windows Terminal.",
  "cliTitle": "Modus 2 – CLI mit Parametern (stdin / stdout)",
  "cli": "One-Shot-Befehle. Liest Parameter aus Flags und (falls zutreffend) stdin. Schreibt Ergebnisse nach stdout und Diagnosen nach stderr; Befehle wie `query run` wählen das Format mit `--format` (standardmäßig grid, oder json, jsonl, csv, yaml), und `compare` hat `--json`. Gedacht für Shell-Pipelines, CI-Jobs, Makefiles und KI-Agenten.",
  "query": "Führt eine Abfrage gegen eine Datenbank-URL oder eine gespeicherte Abfrage eines Projekts aus, als JSON, CSV oder Grid.",
  "snapshot": "Erstellt, listet und stellt Projekt-/Datenbank-Snapshots wieder her.",
  "diff": "Vergleicht zwei Kopien einer Datenbank: Schemaänderungen, dann jede Zeile.",
  "schema": "Gibt die Schemas, Tabellen und Spalten eines gescannten Projekts als Text oder JSON aus.",
  "reference": "Jeder Befehl und jedes Flag: `datatug -h` und `datatug <command> -h`, sowie die CLI-Referenz in der Dokumentation."
};

export const aiCopy = {
  "title": "KI",
  "description": "DataTug für KI-Agenten und KI-Coding-Assistenten — deterministische Ausführung unter intelligenter Absicht.",
  "eyebrow": "KI",
  "headline": "Lassen Sie KI sicher mit Ihren Daten arbeiten.",
  "lede": "KI entscheidet über die Absicht; DataTug führt deterministisch aus. Entwickelt für autonome Agenten und KI-Coding-Assistenten gleichermaßen, mit stabilen Verträgen, auf die sich das Modell verlassen kann.",
  "whyTitle": "Warum speziell eine KI-Oberfläche?",
  "why": "LLMs sind hervorragend darin, zu entscheiden, was geschehen soll. Sie sind unzuverlässig dabei, freiformiges SQL zu erzeugen, das sicher gegen Produktionsdaten läuft. DataTug schließt diese Lücke mit einer strukturierten Befehlsebene, die das Modell stattdessen aufruft.",
  "waysTitle": "Drei Wege, mit DataTug und KI zu arbeiten",
  "waysAria": "Drei Wege, mit DataTug und KI zu arbeiten",
  "statusesLabel": "Funktionsstatus",
  "ways": [
    {
      "title": "In Ihrem Browser",
      "text": "Erkunden Sie Projekte, inspizieren Sie Daten, erstellen Sie Abfragen und chatten Sie mit KI in der gehosteten DataTug-App. Der Browser-Chat kann Ihren eigenen Anbieter-Schlüssel oder verwaltete KI nutzen, je nach konfiguriertem Pfad.",
      "first": "DataTug.app öffnen",
      "label": "Starten mit"
    },
    {
      "title": "In Ihrem Terminal",
      "text": "Nutzen Sie die interaktive TUI, chatten Sie in einfachen Worten über Ihre Daten oder führen Sie wiederholbare Befehle in Skripten und Pipelines aus. Die Chat-Pfade von Browser und Terminal können eine Sitzung zwischen Oberflächen übergeben.",
      "first": "datatug chat",
      "label": "Starten mit"
    },
    {
      "title": "Integriert in Ihren KI-Agenten",
      "text": "Claude Code Skills unterstützen Projekt-Setup, Discovery, Schema-Scans und Validierung. Der lokale MCP-Server bietet Projekt-Discovery, Schemas und gespeicherte SQL-Abfragen. Erkunden Sie gespeicherte SQLite-Ergebnisse als Tabellen und Datensätze, sortieren und blättern Sie durch Zeilen und führen Sie Abfragen mit Parametern im MCP Apps Explorer Developer Preview erneut aus. Getestet mit dem Contributor-Referenzhost; siehe den MCP-Leitfaden für den unterstützten Umfang.",
      "first": "/plugin marketplace add sneat-co/ai-marketplace",
      "label": "Starten mit"
    }
  ],
  "openApp": "DataTug.app öffnen ↗",
  "terminalGuide": "Leitfaden für die Terminal-App lesen →",
  "skillsGuide": "Claude Code Integrationsleitfaden →",
  "mcpGuide": "MCP-Einrichtungsleitfaden →",
  "seeAi": "Sehen Sie die drei Wege in Aktion auf DataTug.ai →",
  "installSkills": "Das Skills-Plugin installieren",
  "integrations": "Integrationen",
  "featuresTitle": "KI-Funktionen innerhalb dieser Pfade",
  "features": "DataTug-Chat ist im Browser und Terminal verfügbar. Der Abfrage-Builder und die Schema-Discovery können um KI-vorgeschlagene Joins, Tabellenerklärungen und vorgeschlagene Abfragen erweitert werden; diese Funktionen sind geplant.",
  "plannedLabel": "Geplanter KI-Funktionsstatus",
  "sessionHandoff": "Eine KI-Chat-Sitzung zwischen Browser und Terminal übertragen",
  "compareTitle": "vs. SQL-Assistenten und KI-Chat-DB-Tools",
  "comparisons": [
    "Keine freiformige SQL-Ausführung. Strukturierte Befehle mit typisierten Parametern.",
    "Deterministisch: gleicher Aufruf, gleiches Ergebnis. Keine Modell-Temperatur im Ausführungspfad.",
    "Sicher durch Konstruktion: Snapshots, Dry-Runs und Cross-DB-Diffs als Primitive.",
    "Beobachtbar: maschinenlesbare Ausgabe, stabile Exit-Codes, explizite Fehler."
  ],
  "compare": "Vollständiger Vergleich →"
};

export const platformHomeCopy = {
  "title": "DataTug Plattform",
  "description": "Eine offene Plattform zum Erkunden und Verstehen von Daten im Browser, im Terminal oder mit einem KI-Agenten.",
  "brand": "DIE DATATUG PLATTFORM",
  "lighthouseAlt": "Ein Leuchtturm, der über den Hafen strahlt",
  "headline": "Eine Plattform.",
  "headlineAccent": "Mehr aus Ihren Daten.",
  "lede": "Erkunden, verbinden und automatisieren Sie Daten mit offenen Tools, die so arbeiten wie Sie. Bringen Sie eine Frage in einen Browser, das Terminal oder einen KI-Agenten und behalten Sie nützlichen Kontext in der Nähe.",
  "choose": "Wählen Sie Ihren Einstieg",
  "docs": "Lesen Sie die Dokumentation",
  "proof": [
    "Offene Formate",
    "Lokale und gehostete Workflows",
    "Für Menschen und KI entwickelt"
  ],
  "heroAlt": "Illustration von Schleppern, die gemeinsam Schiffe durch einen Hafen in der blauen Stunde führen",
  "heroCaption": "Der DataTug-Hafen · Illustration",
  "jumpLabel": "Erkunden Sie die Plattform",
  "jump": [
    "Drei Einstiege",
    "Offene Formate",
    "Auf DataTug aufgebaut",
    "Ökosystem"
  ],
  "waysKicker": "DREI WEGE ZU IHREN DATEN",
  "waysTitle": "Eine Plattform. Wählen Sie Ihren Arbeitsbereich.",
  "waysLede": "KI-Chat ist Teil sowohl des Browser-Arbeitsbereichs als auch der Terminal-App. Agent-Skills, MCP und In-Chat-Ansichten sind Funktionen innerhalb des KI-Agenten-Pfads, jeweils mit Statusanzeige.",
  "showcase": {
    "kicker": "ERKUNDEN SIE DEN BROWSER-ARBEITSBEREICH",
    "title": "Ein Dashboard, das Sie selbst fertigstellen können.",
    "body": "Beginnen Sie mit einem vollständigen Northwind-Dashboard oder folgen Sie einem geführten Pfad, der seine Karten einzeln hinzufügt. Beide Pfade führen zum selben gespeicherten Board; Tutorial-Änderungen bleiben in Ihrer Browser-Sitzung.",
    "link": "Erkunden Sie die Dashboard-Showcase",
    "pending": "In Vorbereitung"
  },
  "preview": {
    "browserCaption": "Browser-UI-Vorschau",
    "terminalCaption": "Terminal-UI-Vorschau",
    "agentCaption": "Agent-UI-Vorschau",
    "browser": "Browser-Arbeitsbereich-Vorschau",
    "terminal": "Terminal-Arbeitsbereich-Vorschau",
    "agent": "KI-Agent-Tool-Vorschau",
    "workspace": "Arbeitsbereich",
    "source": "Chinook · SQLite",
    "tables": "Tabellen",
    "customer": "Kunde",
    "invoice": "Rechnung",
    "queryName": "Gesamtausgaben nach Land",
    "question": "Welche Länder haben die höchsten Gesamtausgaben?",
    "run": "Ausführen",
    "results": "Ergebnisse",
    "country": "Land",
    "invoices": "Rechnungen",
    "totalSpend": "Gesamt",
    "aiChat": "KI-Chat",
    "assistant": "DataTug",
    "answer": "Hier sind die Länder mit den höchsten Gesamtausgaben.",
    "command": "datatug",
    "agentTitle": "Coding-Agent",
    "toolCall": "POST /datatug/exec/run_query",
    "completed": "Illustratives Ergebnis",
    "toolSummary": "Chinook · Rechnungssummen · 3 Länder",
    "askFollowUp": "Stellen Sie eine Folgefrage…",
    "countries": [
      "USA",
      "Kanada",
      "Frankreich"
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
      "title": "In Ihrem Browser",
      "eyebrow": "DataTug.app",
      "alt": "Illustration der Erkundung eines verbundenen Datenschemas",
      "body": "Erkunden Sie Projekte, inspizieren Sie Schemas, verwenden Sie den visuellen Abfrage-Builder zum Drag-and-Join von Beziehungen, zeigen Sie interaktive Diagramme an, arbeiten Sie im Team zusammen und chatten Sie mit KI. Wählen Sie die gehostete App oder erkunden Sie Self-Hosted-Optionen.",
      "links": [
        "DataTug.app öffnen ↗",
        "Möglichkeiten zur Nutzung von DataTug"
      ]
    },
    {
      "title": "In Ihrem Terminal",
      "eyebrow": "Terminal UI & CLI",
      "alt": "Illustration eines Abfrage- und Terminal-Workflows",
      "body": "Verwenden Sie die eigenständige Go-Binärdatei für eine tastaturgesteuerte TUI, KI-Chat, TugQL-Abfragen, Schema-Erkundung und -Validierung oder skriptbare Befehle und dbcopy in wiederholbaren Workflows.",
      "links": [
        "Terminal-App-Anleitung →",
        "CLI-Referenz →"
      ]
    },
    {
      "title": "Integriert in Ihren KI-Agenten",
      "eyebrow": "Skills, MCP & Ergebnis-Explorer",
      "alt": "Illustration von KI-Agenten-Integrationen",
      "body": "Verwenden Sie Claude Code Skills für Setup, Discovery, Schema-Scans und Validierung. Verbinden Sie den lokalen MCP-Server für Projekte, Schemas und gespeicherte SQL-Abfragen. Der MCP Apps Explorer Developer Preview fügt Tabellen- und Datensatzansichten, Sortierung, Paging und Parameter-Wiederholungen für gespeicherte SQLite-Abfragen hinzu. Getestet mit dem Contributor-Referenzhost; siehe Setup-Anleitung für den unterstützten Umfang.",
      "links": [
        "Skills auf DataTug.ai erkunden ↗",
        "Claude Code Integrationsanleitung →",
        "MCP-Setup-Anleitung →",
        "Agent-API-Referenz →"
      ]
    }
  ],
  "statusesLabel": "Funktionsstatus",
  "foundationKicker": "EINE GEMEINSAME BASIS",
  "foundationTitle": "Von der Quelle zum gemeinsamen Kontext.",
  "foundationLede": "DataTug bringt Datenarbeit in ein Projekt, zu dem Menschen und Werkzeuge zurückkehren können. Jede Ebene verbindet sich mit der nächsten; die genaue Quellen- und Funktionsunterstützung hängt vom aktuellen Produktpfad ab.",
  "foundationLink": "Erfahren Sie, wie die Plattform zusammenspielt",
  "layers": [
    {
      "title": "Ihre Datenquellen",
      "text": "Datenbanken, APIs, Dateien und Cloud-Dienste. Die unterstützte Auswahl hängt vom Treiber und Workflow ab."
    },
    {
      "title": "Wiederverwendbarer Projektkontext",
      "text": "Projekte, Schemas, TugQL-Abfragen und Domänenbedeutung geben Menschen und Werkzeugen einen gemeinsamen Arbeitsbereich."
    },
    {
      "title": "Drei Arbeitsweisen",
      "text": "Nutzen Sie den Browser-Arbeitsbereich, die Terminal-UI und CLI oder integrieren Sie DataTug in einen KI-Agenten."
    }
  ],
  "formatsKicker": "OFFENE FORMATE",
  "formatsTitle": "Halten Sie Ihre Datenarbeit verständlich.",
  "formatsIntro": "Ihre Datendefinitionen, Abfragen und semantischen Metadaten gehören Ihnen. DataTug verwendet menschenlesbare, Git-versionierte Formate, die Teams prüfen, überprüfen und wiederverwenden können.",
  "formats": [
    {
      "title": "Git-native Projekte",
      "code": ".datatug/",
      "body": "Projektdefinitionen, Umgebungen und gespeicherte Abfragen können als lesbares JSON oder YAML in Ihrem Git-Repository aufbewahrt werden. Erstellen Sie Branches, überprüfen Sie Änderungen in Pull Requests und untersuchen Sie deren Verlauf mit vertrauten Werkzeugen.",
      "link": "Erfahren Sie mehr über Git-native Projekte"
    },
    {
      "title": "TugQL-Abfragesprache",
      "code": "Tug Query Language · formerly DTQL",
      "body": "Eine portable Abfragedefinitionssprache für die Arbeit mit SQL-, NoSQL- und Dateiquellen. Sie unterstützt Parameter, Zugriffsrichtlinien und Abfragekomposition; Quellenunterstützung und Ausführungspfade variieren je nach Release.",
      "link": "Erfahren Sie mehr über die TugQL-Abfragesprache"
    },
    {
      "title": "MeaningGraph-Registry",
      "code": "Struktur, Bedeutung oder beides",
      "body": "MeaningGraph ist eine offene Registry für Datenmodelle und semantische Definitionen. Veröffentlichen Sie ein DataModel, eine Bedeutung oder beides. ModelSpec bleibt das unterstützte logische Modellformat; semantische Links sind optional. Die DataTug-Integration ist geplant.",
      "link": "Entdecken Sie die MeaningGraph-Registry"
    }
  ],
  "incident": {
    "kicker": "EIN DATATUG-PLATTFORM-PRODUKT",
    "title": "Vorfälle bringen die Wahrheit ans Licht. Incidentius bewahrt sie.",
    "body": "Incidentius ist ein kommendes Produkt in der DataTug-Plattform, das als Ort konzipiert ist, an dem ein Vorfall, seine Beweise und seine Lösung bewahrt werden, damit hart erarbeitete betriebliche Erkenntnisse für das nächste Vorgehen genutzt werden können. Es wird auf der Untersuchungsgrundlage von DataTug.app aufbauen, um Ingenieuren zu helfen, den Kontext während eines Vorfalls zu bewahren.",
    "alt": "Illustration eines offenen Logbuchs zum Festhalten der Lehren aus einem Vorfall",
    "caption": "Lernen aus Vorfällen · Illustration",
    "statusTitle": "Wo Incidentius steht",
    "status": [
      "Incidentius-Landingpage",
      "Incident-Arbeitsbereich",
      "DataTug-Engine-Integration"
    ],
    "state": [
      "Live",
      "In Entwicklung",
      "Geplant"
    ],
    "explore": "Incidentius entdecken",
    "docs": "DataTug-Dokumentation erkunden"
  },
  "ecosystemKicker": "DAS DATATUG-ÖKOSYSTEM",
  "ecosystemTitle": "Verbundene Projekte, unterschiedliche Rollen.",
  "ecosystemIntro": "Diese Projekte bilden ein breiteres Ökosystem um DataTug. Jedes hat seinen eigenen Umfang, eigene Releases und einen eigenen Integrationsgrad.",
  "ecosystem": [
    {
      "name": "inGitDB",
      "badge": "DataTug-Ökosystem",
      "role": "Eine versionierte Datenbank, die strukturierte Daten in Textdateien unter Git speichert, um Git-gestützte DataTug-Projekte und Pull-Request- oder CI-Workflows zu unterstützen.",
      "link": "inGitDB besuchen"
    },
    {
      "name": "DALgo",
      "badge": "DataTug-Ökosystem",
      "role": "Eine Datenbank-Abstraktionsschicht für Go. DataTug verwendet DALgo, um mit heterogenen Datenbanken über eine gemeinsame Schnittstelle zu arbeiten; das Zugriffsverhalten hängt von der konfigurierten Quelle und Richtlinie ab.",
      "link": "DALgo besuchen"
    },
    {
      "name": "SpecScore",
      "badge": "DataTug-Ökosystem",
      "role": "Eine Spezifikations- und Linting-Methodik, die im breiteren Engineering-Ökosystem verwendet wird, um Anforderungen und Implementierung nachvollziehbar zu machen.",
      "link": "SpecScore besuchen"
    }
  ],
  "ecosystemAlt": "Illustration verbundener Datenpfade in einem Hafen",
  "ecosystemCaption": "Verbundene Datenpfade · Illustration",
  "dependencies": "Liste der Open-Source-Abhängigkeiten anzeigen",
  "wider": "Auch im breiteren Ökosystem: MeaningGraph (einschließlich des ModelSpec-Formats), OpenVaultDB, UIBubbles und Incidentius.",
  "ctaKicker": "STARTEN SIE WO SIE SIND",
  "ctaTitle": "Bringen Sie eine Datenfrage mit.",
  "ctaLede": "Installieren Sie die CLI, erkunden Sie die Dokumentation oder öffnen Sie den Browser-Arbeitsbereich. Wählen Sie einen Pfad und sehen Sie den aktuellen Funktionsstatus, während Sie fortfahren.",
  "openApp": "DataTug.app öffnen",
  "exploreDocs": "Dokumentation erkunden",
  "cliOptions": "CLI-Installationsoptionen",
  "quickInstall": "SCHNELLINSTALLATION · macOS & Linux",
  "copy": "Kopieren",
  "copyLabel": "Installationsbefehl für macOS und Linux CLI kopieren",
  "windows": "Windows PowerShell:",
  "copied": "Kopiert",
  "copyFeedback": "Installationsbefehl kopiert.",
  "copyFailed": "Kopieren fehlgeschlagen",
  "clipboardFailed": "Zwischenablagezugriff wurde blockiert. Markieren und kopieren Sie den Befehl oben."
};

export const powerfulCopy: PowerfulCopy = {
  "eyebrow": "Leistungsstarke Befehle",
  "title": "Fünf Befehle, die man kennen sollte",
  "lede": "Diese sind heute in der Binärdatei enthalten. Jeder wurde mit öffentlichen Beispieldaten ausgeführt, und die gezeigte Ausgabe entspricht dem, was der Befehl ausgegeben hat.",
  "more": "Die Seite lesen",
  "cards": {
    "compare": {
      "title": "datatug compare",
      "text": "Vergleicht zwei Kopien einer Datenbank: zuerst Schemaänderungen, dann jede Zeile, Tabelle für Tabelle. Gibt Anzahlen und die genauen abweichenden Felder aus, oder dasselbe als JSON."
    },
    "copy": {
      "title": "datatug db copy / db export",
      "text": "Kopiert Tabellen zwischen Datenbanken oder exportiert eine Datenbank in einfache Dateien, die in Git committet werden können. Derzeit sichern, wiederherstellen und verschieben sie Tabellen ohne Datumsspalten; die Seite listet auf, was sonst noch vorher zu beachten ist."
    },
    "queryRun": {
      "title": "datatug query run",
      "text": "Führt eine Abfrage gegen eine Datenbank-URL aus und gibt die Zeilen als JSON, JSONL, CSV oder YAML auf stdout aus. Zugriffsrichtlinien gelten, es sei denn, man deaktiviert sie."
    },
    "scanShow": {
      "title": "datatug scan und show",
      "text": "Scannt eine Datenbank in ein DataTug-Projekt und gibt dann deren Schemas, Tabellen und Spalten als stabilen Text oder JSON aus, den ein Agent lesen kann."
    },
    "skills": {
      "title": "Agent-Skills",
      "text": "Das DataTug-Plugin bietet einem KI-Coding-Agenten Skills für die CLI. Sechs funktionieren heute (install, init, projects, scan, validate, serve); datasets, queries und der query builder sind im Plugin enthalten, aber noch nicht nutzbar. Compare, copy, export, query run und show haben keinen Skill.",
      "link": "Die Skills ansehen"
    }
  },
  "queryRunLabel": "Beispiel: die Zeilen einer Tabelle als JSON (das Feld $key ist eine interne Datensatz-ID, die der Befehl bei jeder Zeile ausgibt)",
  "checked": "Geprüft mit datatug {version} am {date}."
};

export const comparePageCopy: CommandPageCopy = {
  "title": "datatug compare",
  "description": "Vergleiche zwei Datenbanken auf Schema- und Zeilenebene mit datatug compare: Anzahlen, die genauen abweichenden Felder und JSON für Agenten. Echte Ausgabe auf Beispieldaten.",
  "eyebrow": "Apps / CLI / compare",
  "headline": "Finde genau heraus, was sich zwischen zwei Datenbanken unterscheidet.",
  "lede": "datatug compare liest das Schema und jede Zeile zweier Kopien einer Datenbank und sagt dir, was hinzugefügt, entfernt oder geändert wurde. Menschen lesen den Text. Agenten und Skripte lesen das JSON.",
  "problemTitle": "Das Problem, das es löst",
  "problem": [
    "Du hast ein Backup wiederhergestellt, eine Migration ausgeführt oder Daten zwischen Umgebungen kopiert, und du brauchst den Nachweis, dass die Kopie übereinstimmt – keine Zeilenanzahl.",
    "Eine Test- oder Staging-Datenbank ist von der Referenz abgewichen, und du musst wissen, welche Tabellen und welche Felder – nicht nur, dass etwas anders ist.",
    "Du möchtest, dass ein Agent „was hat sich geändert?“ aus Fakten beantwortet. Der Vergleich liest jede Zeile jeder Tabelle und meldet zuerst Schemaänderungen, sodass die Antwort nicht von einer Stichprobe abhängt."
  ],
  "exampleTitle": "Ein echter Lauf",
  "exampleIntro": "Zwei SQLite-Kopien der öffentlichen Northwind-Beispieldatenbank. Die rechte Kopie hat vier eingespielte Unterschiede: zwei Preise geändert, eine Kategorie hinzugefügt, ein Lieferant gelöscht und eine Spalte zu Regions hinzugefügt.",
  "steps": {
    "setup": {
      "label": "1. Zwei Kopien erstellen und die Unterschiede einspielen",
      "text": "Benötigt git, curl, sqlite3 und die datatug CLI. Das Demo-Projekt liefert die Umgebung und den Datenbanknamen, die der Befehl benötigt."
    },
    "run": {
      "label": "2. Vergleiche sie",
      "text": "Die Umgebung ist auf beiden Seiten dev; --left-source und --right-source binden jede Seite an eine Datenbank-URL aus einer Umgebungsvariable, sodass keine Verbindungszeichenfolge in der Befehlszeile erscheint.",
      "outputLabel": "Ausgabe, vollständig"
    }
  },
  "agentsTitle": "Für Agenten und Skripte",
  "agentsText": "Mit --json kommt derselbe Vergleich als ein JSON-Dokument zurück: eine Zusammenfassung, die Schemaänderungen und ein Eintrag pro Tabelle mit ihren Anzahlen und, mit --details, den abweichenden Datensätzen.",
  "agentSteps": {
    "json": {
      "label": "JSON anfordern und lesen, was du brauchst",
      "outputLabel": "Ausgabe, vollständig"
    }
  },
  "agentNotes": [
    "Der Exit-Status ist 0, unabhängig davon, ob die Datenbanken abweichen (geprüft mit diesem Lauf und mit einem identischen Paar). Um eine Pipeline abzusichern, lies summary aus dem JSON und schlage selbst fehl, wenn added, removed oder changed nicht null ist.",
    "--details begrenzt nur, wie viele Beispieldatensätze ausgegeben oder zurückgegeben werden (--limit, Standard 100). Jede Zeile wird trotzdem verglichen.",
    "Es gibt noch keinen DataTug-Skill für compare, daher führt ein KI-Coding-Agent den Befehl in einer Shell aus. Ein Skill ist ein Folgeschritt."
  ],
  "limitsTitle": "Was diese Seite nicht behauptet",
  "limitsIntro": "Das Beispiel ist SQLite gegen SQLite, und mehr hat diese Seite nicht ausgeführt.",
  "limits": [
    "Der Befehl liest zwei Datenbanken, die ein DataTug-Projekt für seine Umgebungen deklariert, und du bindest jede Seite mit --left-source und --right-source. Er akzeptiert keine zwei reinen Datenbank-URLs.",
    "Daten sind strikt. Northwind speichert Daten wie 1968-12-08 (Employees.BirthDate), und compare liest sie. Die Chinook-Beispieldatenbank speichert 1962-02-18 00:00:00 in ihren DATETIME-Spalten, und compare bricht bei Employee.BirthDate mit „unsupported temporal value string“ ab (datatug 0.78.0).",
    "Eine separate Prüfung von SQLite gegen PostgreSQL-Kopien der Demo-Datenbanken (datatug 0.78.0, DATATUG_PREVIEW_POSTGRES=1, --right-schema) ist nicht Teil dieser Seite und ergab als aktuelle Einschränkungen: compare lehnte die Chinook-, Northwind- und AdventureWorks-Kopien wie ausgeliefert mit „shared columns have incompatible DALgo types“ ab (date oder datetime gegen text, DECIMAL_TEXT gegen numeric); es meldete „foreign keys differ“ bei Tabellen, deren Schlüssel übereinstimmen (aus dieser separaten Prüfung; identische Chinook-Kopien PostgreSQL gegen PostgreSQL zeigten keine Fremdschlüssel-Unterschiede); es beendete sich mit 0 bei Unterschieden; und gegen die gehosteten PostgreSQL-Kopien dauerte es etwa 9 bis 20 Sekunden bei den kleinen Datenbanken und etwa 65 bis 96 Sekunden bei AdventureWorks.",
    "Die Hilfe listet außerdem BigQuery-Quellen, Tabellen- und Schlüsselzuordnungen für umbenannte Tabellen und Tabellen ohne Schlüssel. Nichts davon wurde für diese Seite ausgeführt, daher wird hier nichts davon zugesagt.",
    "Diese Zeiten gelten gegen gehostete PostgreSQL-Kopien und sind daher größtenteils Netzwerkzeit, nicht die Geschwindigkeit von compare (eine Ablehnung dauert lokal etwa 0,1 s). Zur Geschwindigkeit oder Skalierung wird nichts behauptet.",
    "Eine Spalte, die nur auf einer Seite existiert, wird einmal als Schemaänderung und dann auch als geänderter Wert in jeder Zeile gemeldet, wie die Regions-Zeilen oben zeigen (null zu null)."
  ],
  "startTitle": "Ausprobieren",
  "startText": "Installiere die CLI und führe dann die obigen Befehle aus. Für jedes Flag führe datatug compare -h aus; die CLI-Referenz enthält dieselbe Liste.",
  "docsLabel": "CLI-Referenz: datatug compare",
  "back": "Zurück zur CLI-Seite",
  "skillsNote": "Du nutzt einen KI-Coding-Agenten? Die Skills-Seite listet, was das DataTug-Plugin abdeckt.",
  "skillsLink": "Skills",
  "checked": "Ausgeführt mit datatug {version} am {date}, nur auf öffentlichen Beispieldaten.",
  "pathNote": "Pfade in der aufgezeichneten Ausgabe werden als /work angezeigt, der Ordner, in dem der Lauf erfolgte. Sonst wurde nichts bearbeitet.",
  "helpHint": "datatug compare -h"
};

export const backupPageCopy: CommandPageCopy = {
  "title": "Datenbanken kopieren und exportieren",
  "description": "Kopieren Sie Tabellen zwischen Datenbanken mit datatug db copy, exportieren Sie eine Datenbank in Git-freundliche Dateien mit datatug db export und überprüfen Sie die Kopie mit datatug compare. Funktioniert derzeit für Tabellen ohne Datumsspalten. Echte Ausgabe mit Beispieldaten.",
  "eyebrow": "Apps / CLI / db copy und db export",
  "headline": "Sichern, wiederherstellen und Tabellen ohne Datumsspalten verschieben, dann die Kopie überprüfen.",
  "lede": "datatug db copy kopiert Tabellen von einer Datenbank in eine andere. datatug db export schreibt eine Datenbank als einfache Dateien, die Sie in Git aufbewahren können. Führen Sie anschließend datatug compare aus, und die Prüfung hängt nicht von Vertrauen ab. Heute ist dies für Tabellen ohne Datumsspalten zuverlässig; die Einschränkungen sind unten unter dem Beispiel aufgeführt.",
  "problemTitle": "Das Problem, das sie lösen",
  "problem": [
    "Sicherung und Wiederherstellung: Bewahren Sie eine Kopie einer Datenbank als lesbare Dateien in Git auf und laden Sie sie bei Bedarf wieder in eine Datenbank.",
    "Migration oder Deployment: Verschieben Sie Tabellen von einer Umgebung in eine andere, alle oder einen ausgewählten Teil, ohne für jede Tabelle ein Skript zu schreiben.",
    "Vertrauen: Vergleichen Sie nach jeder Kopie das Ergebnis Zeile für Zeile mit der Quelle, anstatt Zeilen zu zählen."
  ],
  "exampleTitle": "Ein echter Roundtrip",
  "exampleIntro": "Beginnen Sie mit der öffentlichen Northwind-Beispieldatenbank, kopieren Sie sie in eine zweite SQLite-Datei, exportieren Sie sie in inGitDB-Dateien, stellen Sie aus diesen Dateien in eine dritte Datei wieder her und vergleichen Sie jedes Ergebnis mit der Quelle.",
  "steps": {
    "setup": {
      "label": "1. Eine Arbeitskopie des Beispiels",
      "text": "Dies entfernt die Views und die vier Tabellen, die Datumsspalten haben oder auf sie verweisen. Datumsangaben sind die erste unten aufgeführte Einschränkung."
    },
    "backup": {
      "label": "2. In eine andere Datenbank kopieren",
      "text": "Die Ziel-SQLite-Datei muss vor dem Ausführen von db copy existieren; eine leere Datei, die von sqlite3 erstellt wurde, reicht aus.",
      "outputLabel": "Ausgabe"
    },
    "verify": {
      "label": "3. Die Kopie mit compare überprüfen",
      "text": "Jede Zeile stimmt überein. Die drei Schema-Zeilen sind echt: Die Kopie enthält keine Fremdschlüssel, und compare meldet genau das.",
      "outputLabel": "Ausgabe, vollständig"
    },
    "export": {
      "label": "4. In Dateien exportieren, die Sie committen können",
      "text": "Eine Datensatzdatei pro Tabelle, in einem Ordner, der noch nicht existiert; der Ordner erscheint erst, nachdem jede Tabelle geschrieben wurde.",
      "outputLabel": "Ausgabe (die {n} zeitgestempelten Logzeilen, die der Export zuerst ausgibt, sind weggelassen)"
    },
    "restore": {
      "label": "5. Aus diesen Dateien wiederherstellen und erneut vergleichen",
      "text": "Die wiederhergestellte Datei vergleicht sich genauso wie die Kopie in Schritt 3: 267 unverändert, nichts hinzugefügt, entfernt oder geändert.",
      "outputLabel": "Ausgabe, vollständig"
    },
    "partial": {
      "label": "6. Einen Teil einer Datenbank kopieren",
      "text": "Wählen Sie Tabellen mit --include oder --exclude und Zeilen mit --where. Der erste Lauf ist erfolgreich.",
      "outputLabel": "Ausgabe"
    },
    "again": {
      "label": "7. Denselben Kopiervorgang erneut ausführen",
      "text": "Die Zieltabelle enthält diese Zeilen bereits, daher verweigert der Befehl die Ausführung und beendet sich mit Exit-Code 1, es sei denn, Sie übergeben --overwrite=recreate oder --overwrite=reload.",
      "outputLabel": "Ausgabe (Exit-Status 1)"
    }
  },
  "agentsTitle": "Für Agenten und Skripte",
  "agentsText": "Beide Befehle akzeptieren einfache Flags und geben Fortschritt und Fehler auf stderr aus; es gibt heute kein --json für sie. Für ein maschinenlesbares Urteil schließen Sie mit datatug compare --json ab und lesen dessen Zusammenfassung, wie auf der compare-Seite gezeigt.",
  "agentSteps": {},
  "agentNotes": [
    "Fehler beenden mit einem von Null verschiedenen Exit-Code: 1 in der obigen Verweigerung und 4 in den Datums- und fehlenden-Datei-Fällen, die unter den Einschränkungen unten aufgeführt sind; eine erfolgreiche Kopie beendet sich mit 0.",
    "--progress gibt während des Kopierens eine Zeile pro Tabelle auf stderr aus.",
    "Es gibt noch keine DataTug-Skill für db copy oder db export."
  ],
  "limitsTitle": "Kennen Sie diese Einschränkungen zuerst",
  "limitsIntro": "Geprüft mit datatug 0.78.0. Dies sind echte Ergebnisse aus den Läufen auf dieser Seite, keine Vermutungen.",
  "limits": [
    "Nur Tabellen. Views werden nicht kopiert, und Fremdschlüssel werden nicht in die Kopie übernommen (compare meldet sie als Schemaunterschiede).",
    "Datumsangaben sind noch nicht sicher. Das Kopieren von SQLite nach SQLite schrieb Datumstext wie 1968-12-08 als \"1968-12-08 00:00:00 +0000 UTC\" um und beendete sich mit 0, und compare weigerte sich dann, die Kopie zu lesen (\"unsupported temporal value string\"). Deshalb lässt das Beispiel Employees und Orders weg.",
    "Die Ziel-SQLite-Datei muss bereits existieren. Wenn nicht, besagt der Fehler \"source file does not exist\" und schlägt vor, datatug demo auszuführen, was nicht die Lösung ist; erstellen Sie eine leere Datei, wie in Schritt 2.",
    "db export prüft Fremdschlüssel und stoppt, ohne etwas zu schreiben, wenn eine Tabelle, auf die sie verweisen, fehlt.",
    "Das Beispiel verschiebt SQLite- und inGitDB-Daten. Die Hilfe listet PostgreSQL- und BigQuery-Ziele auf; für diese Seite wurde keines ausgeführt, daher wird keines versprochen.",
    "Es werden keine Geschwindigkeits- oder Größenangaben gemacht; es wurden keine für die Veröffentlichung gemessen."
  ],
  "startTitle": "Probieren Sie es aus",
  "startText": "Installieren Sie die CLI und führen Sie dann die obigen Befehle in einem leeren Ordner aus. Für jedes Flag führen Sie datatug db copy -h und datatug db export -h aus.",
  "docsLabel": "CLI-Referenz: datatug db",
  "back": "Zurück zur CLI-Seite",
  "skillsNote": "Verwenden Sie einen KI-Coding-Agenten? Die Skills-Seite listet auf, was das DataTug-Plugin abdeckt.",
  "skillsLink": "Skills",
  "checked": "Ausgeführt mit datatug {version} am {date}, nur mit öffentlichen Beispieldaten.",
  "pathNote": "Pfade in der aufgezeichneten Ausgabe werden als /work angezeigt, der Ordner, in dem der Lauf gemacht wurde. Die einzige andere Änderung ist die in Schritt 4 genannte.",
  "helpHint": "datatug db copy -h"
};
