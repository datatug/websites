import type { PowerfulCopy, CommandPageCopy } from "../cli-commands.ts";

export const cliPageCopy = {
  "title": "CLI",
  "description": "Aplikacja wiersza poleceń DataTug — TUI dla ludzi, CLI dla potoków i agentów AI.",
  "eyebrow": "Aplikacje / CLI",
  "headline": "Jeden plik binarny. Dwa tryby.",
  "lede": "datatug jest dostarczany jako pojedynczy plik binarny z pełnoekranowym TUI dla ludzi i jednorazowymi poleceniami CLI dla potoków powłoki i agentów AI.",
  "tuiTitle": "Tryb 1 — TUI (interaktywny)",
  "tui": "Pełnoekranowy interfejs tekstowy dla ludzi. Wybór projektu, drzewo schematu, edytor zapytań, panel wyników, historia. Najlepszy do doraźnej eksploracji na stacji roboczej dewelopera.",
  "tty": "Wymaga TTY. Obsługiwane terminale: iTerm2, Alacritty, kitty, Terminal.app, Windows Terminal.",
  "cliTitle": "Tryb 2 — CLI z parametrami (stdin / stdout)",
  "cli": "Polecenia jednorazowe. Odczytuje parametry z flag i (jeśli dotyczy) stdin. Zapisuje wyniki do stdout, a diagnostykę do stderr; polecenia takie jak `query run` wybierają format za pomocą `--format` (domyślnie grid, lub json, jsonl, csv, yaml), a `compare` ma `--json`. Przeznaczony do potoków powłoki, zadań CI, Makefile'i i agentów AI.",
  "query": "Uruchom zapytanie względem adresu URL bazy danych lub zapisanego zapytania projektu, jako JSON, CSV lub grid.",
  "snapshot": "Twórz, wyświetlaj i przywracaj migawki projektów / baz danych.",
  "diff": "Porównaj dwie kopie bazy danych: zmiany schematu, a następnie każdy wiersz.",
  "schema": "Wydrukuj schematy, tabele i kolumny zeskanowanego projektu jako tekst lub JSON.",
  "reference": "Każde polecenie i flaga: `datatug -h` i `datatug <command> -h`, oraz dokumentacja CLI w dokumentacji."
};

export const aiCopy = {
  "title": "AI",
  "description": "DataTug dla agentów AI i asystentów kodowania AI — deterministyczne wykonanie pod inteligentnym zamiarem.",
  "eyebrow": "AI",
  "headline": "Pozwól AI pracować z Twoimi danymi bezpiecznie.",
  "lede": "AI decyduje o zamiarze; DataTug wykonuje deterministycznie. Stworzony zarówno dla autonomicznych agentów, jak i asystentów kodowania AI, z stabilnymi kontraktami, na których model może polegać.",
  "whyTitle": "Dlaczego akurat powierzchnia AI?",
  "why": "LLM-y świetnie wybierają, co powinno się wydarzyć. Są zawodne w generowaniu swobodnego SQL, który bezpiecznie działa na danych produkcyjnych. DataTug wypełnia tę lukę warstwą ustrukturyzowanych poleceń, które model wywołuje.",
  "waysTitle": "Trzy sposoby pracy z DataTug i AI",
  "waysAria": "Trzy sposoby pracy z DataTug i AI",
  "statusesLabel": "Status funkcji",
  "ways": [
    {
      "title": "W przeglądarce",
      "text": "Przeglądaj projekty, inspekcjonuj dane, buduj zapytania i rozmawiaj z AI w hostowanej aplikacji DataTug. Czat w przeglądarce może korzystać z własnego klucza dostawcy lub zarządzanego AI, w zależności od skonfigurowanej ścieżki.",
      "first": "Open DataTug.app",
      "label": "Zacznij od"
    },
    {
      "title": "W terminalu",
      "text": "Używaj interaktywnego TUI, rozmawiaj o danych prostymi słowami lub uruchamiaj powtarzalne polecenia w skryptach i potokach. Ścieżki czatu w przeglądarce i terminalu mogą przekazywać sesję między powierzchniami.",
      "first": "datatug chat",
      "label": "Zacznij od"
    },
    {
      "title": "Zintegrowany z Twoim agentem AI",
      "text": "Umiejętności Claude Code wspierają konfigurację projektu, odkrywanie, skanowanie schematów i walidację. Lokalny serwer MCP udostępnia odkrywanie projektów, schematy i zapisane zapytania SQL. Przeglądaj zapisane wyniki SQLite jako tabele i rekordy, sortuj i stronicuj wiersze oraz ponownie uruchamiaj zapytania z parametrami w podglądzie dla deweloperów eksploratora MCP Apps. Przetestowano z referencyjnym hostem współtwórcy; zobacz przewodnik MCP, aby poznać obsługiwany zakres.",
      "first": "/plugin marketplace add sneat-co/ai-marketplace",
      "label": "Zacznij od"
    }
  ],
  "openApp": "Otwórz DataTug.app ↗",
  "terminalGuide": "Przeczytaj przewodnik aplikacji terminalowej →",
  "skillsGuide": "Przewodnik integracji z Claude Code →",
  "mcpGuide": "Przewodnik konfiguracji MCP →",
  "seeAi": "Zobacz trzy sposoby w akcji na DataTug.ai →",
  "installSkills": "Zainstaluj wtyczkę umiejętności",
  "integrations": "Integracje",
  "featuresTitle": "Funkcje AI w tych ścieżkach",
  "features": "Czat DataTug jest dostępny w przeglądarce i terminalu. Kreator zapytań i odkrywanie schematów mogą zostać rozszerzone o proponowane przez AI złączenia, wyjaśnienia tabel i proponowane zapytania; te możliwości są planowane.",
  "plannedLabel": "Planowany status funkcji AI",
  "sessionHandoff": "Przenoś sesję czatu AI między przeglądarką a terminalem",
  "compareTitle": "vs asystenci SQL i narzędzia AI do czatu z bazami danych",
  "comparisons": [
    "Brak wykonywania swobodnego SQL. Ustrukturyzowane polecenia z typowanymi parametrami.",
    "Deterministycznie: to samo wywołanie, ten sam wynik. Brak temperatury modelu w ścieżce wykonania.",
    "Bezpieczne z założenia: snapshoty, próby na sucho i porównania między bazami jako prymitywy.",
    "Obserwowalne: dane wyjściowe możliwe do przetworzenia maszynowo, stabilne kody wyjścia, jawne błędy."
  ],
  "compare": "Pełne porównanie →"
};

export const platformHomeCopy = {
  "title": "Platforma DataTug",
  "description": "Jedna otwarta platforma do eksploracji i zrozumienia danych w przeglądarce, z terminala lub z agentem AI.",
  "brand": "PLATFORMA DATATUG",
  "lighthouseAlt": "Latarnia morska świecąca nad portem",
  "headline": "Jedna platforma.",
  "headlineAccent": "Więcej z Twoich danych.",
  "lede": "Eksploruj, łącz i automatyzuj dane za pomocą otwartych narzędzi, które działają tak, jak Ty. Zadaj jedno pytanie w przeglądarce, terminalu lub agentowi AI, a następnie zachowaj przydatny kontekst blisko siebie.",
  "choose": "Wybierz swoją drogę",
  "docs": "Przeczytaj dokumentację",
  "proof": [
    "Otwarte formaty",
    "Lokalne i hostowane przepływy pracy",
    "Stworzone dla ludzi i AI"
  ],
  "heroAlt": "Ilustracja holowników współpracujących przy prowadzeniu statków przez port o zmierzchu",
  "heroCaption": "Port DataTug · Ilustracja",
  "jumpLabel": "Eksploruj platformę",
  "jump": [
    "Trzy drogi wejścia",
    "Otwarte formaty",
    "Zbudowane na DataTug",
    "Ekosystem"
  ],
  "waysKicker": "TRZY DROGI DO TWOICH DANYCH",
  "waysTitle": "Jedna platforma. Wybierz swoją przestrzeń roboczą.",
  "waysLede": "Czat AI jest częścią zarówno przestrzeni roboczej w przeglądarce, jak i aplikacji terminalowej. Umiejętności agenta, MCP i widoki w czacie to możliwości w obrębie ścieżki agenta AI, z pokazanym statusem każdej z nich.",
  "showcase": {
    "kicker": "EKSPLORUJ PRZESTRZEŃ ROBOCZĄ W PRZEGLĄDARCE",
    "title": "Dashboard, który możesz dokończyć samodzielnie.",
    "body": "Zacznij od kompletnego dashboardu Northwind lub podążaj prowadzoną ścieżką, która dodaje karty jedna po drugiej. Obie ścieżki prowadzą do tej samej zapisanej tablicy; zmiany z samouczka pozostają w sesji przeglądarki.",
    "link": "Eksploruj prezentację dashboardu",
    "pending": "W przygotowaniu"
  },
  "preview": {
    "browserCaption": "Podgląd interfejsu przeglądarki",
    "terminalCaption": "Podgląd interfejsu terminala",
    "agentCaption": "Podgląd interfejsu agenta",
    "browser": "Podgląd przestrzeni roboczej w przeglądarce",
    "terminal": "Podgląd przestrzeni roboczej w terminalu",
    "agent": "Podgląd narzędzia agenta AI",
    "workspace": "Przestrzeń robocza",
    "source": "Chinook · SQLite",
    "tables": "Tabele",
    "customer": "Klient",
    "invoice": "Faktura",
    "queryName": "Całkowite wydatki według kraju",
    "question": "Które kraje mają najwyższe całkowite wydatki?",
    "run": "Uruchom",
    "results": "Wyniki",
    "country": "Kraj",
    "invoices": "Faktury",
    "totalSpend": "Suma",
    "aiChat": "Czat AI",
    "assistant": "DataTug",
    "answer": "Oto kraje o najwyższych całkowitych wydatkach.",
    "command": "datatug",
    "agentTitle": "Agent programistyczny",
    "toolCall": "POST /datatug/exec/run_query",
    "completed": "Wynik poglądowy",
    "toolSummary": "Chinook · Sumy faktur · 3 kraje",
    "askFollowUp": "Zadaj pytanie uzupełniające…",
    "countries": [
      "USA",
      "Kanada",
      "Francja"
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
      "title": "W Twojej przeglądarce",
      "eyebrow": "DataTug.app",
      "alt": "Ilustracja eksploracji połączonego schematu danych",
      "body": "Eksploruj projekty, sprawdzaj schematy, używaj wizualnego kreatora zapytań do przeciągania i łączenia relacji, przeglądaj interaktywne wykresy, współpracuj z zespołem i rozmawiaj z AI. Wybierz hostowaną aplikację lub zapoznaj się z opcjami self-hostingu.",
      "links": [
        "Otwórz DataTug.app ↗",
        "Sposoby korzystania z DataTug"
      ]
    },
    {
      "title": "W Twoim terminalu",
      "eyebrow": "Terminal UI i CLI",
      "alt": "Ilustracja przepływu pracy zapytania i terminala",
      "body": "Użyj samodzielnego binarium Go do TUI sterowanego klawiaturą, czatu AI, zapytań TugQL, eksploracji i walidacji schematu lub skryptowych poleceń i dbcopy w powtarzalnych przepływach pracy.",
      "links": [
        "Przewodnik po aplikacji terminalowej →",
        "Dokumentacja CLI →"
      ]
    },
    {
      "title": "Zintegrowane z Twoim agentem AI",
      "eyebrow": "Umiejętności, MCP i eksplorator wyników",
      "alt": "Ilustracja integracji z agentem AI",
      "body": "Używaj umiejętności Claude Code do konfiguracji, odkrywania, skanowania schematów i walidacji. Podłącz lokalny serwer MCP do projektów, schematów i zapisanych zapytań SQL. Wersja developerska eksploratora MCP Apps dodaje widoki tabel i rekordów, sortowanie, stronicowanie oraz ponowne uruchamianie zapisanych zapytań SQLite z parametrami. Przetestowano z hostem referencyjnym dla współtwórców; zakres wsparcia znajdziesz w przewodniku konfiguracji.",
      "links": [
        "Eksploruj umiejętności na DataTug.ai ↗",
        "Przewodnik integracji z Claude Code →",
        "Przewodnik konfiguracji MCP →",
        "Dokumentacja API agenta →"
      ]
    }
  ],
  "statusesLabel": "Status możliwości",
  "foundationKicker": "WSPÓLNY FUNDAMENT",
  "foundationTitle": "Od źródła do współdzielonego kontekstu.",
  "foundationLede": "DataTug przenosi pracę z danymi do projektu, do którego ludzie i narzędzia mogą wracać. Każda warstwa łączy się z kolejną; dokładne wsparcie źródeł i funkcji zależy od aktualnej ścieżki produktu.",
  "foundationLink": "Zobacz, jak platforma łączy się w całość",
  "layers": [
    {
      "title": "Twoje źródła danych",
      "text": "Bazy danych, API, pliki i usługi chmurowe. Obsługiwany zestaw zależy od sterownika i przepływu pracy."
    },
    {
      "title": "Wielokrotnego użytku kontekst projektu",
      "text": "Projekty, schematy, zapytania TugQL i znaczenie domenowe dają ludziom i narzędziom wspólne miejsce pracy."
    },
    {
      "title": "Trzy sposoby pracy",
      "text": "Korzystaj z obszaru roboczego w przeglądarce, interfejsu terminala i CLI lub zintegruj DataTug z agentem AI."
    }
  ],
  "formatsKicker": "OTWARTE FORMATY",
  "formatsTitle": "Zachowaj zrozumiałość pracy z danymi.",
  "formatsIntro": "Twoje definicje danych, zapytania i metadane semantyczne należą do Ciebie. DataTug używa czytelnych dla człowieka formatów wersjonowanych w Git, które zespoły mogą przeglądać, weryfikować i ponownie wykorzystywać.",
  "formats": [
    {
      "title": "Projekty natywne dla Git",
      "code": ".datatug/",
      "body": "Definicje projektów, środowiska i zapisane zapytania można przechowywać jako czytelny JSON lub YAML w repozytorium Git. Twórz gałęzie, przeglądaj zmiany w pull requestach i sprawdzaj ich historię za pomocą znanych narzędzi.",
      "link": "Dowiedz się o projektach natywnych dla Git"
    },
    {
      "title": "Język zapytań TugQL",
      "code": "Tug Query Language · dawniej DTQL",
      "body": "Przenośny język definiowania zapytań do pracy z SQL, NoSQL i źródłami plikowymi. Obsługuje parametry, polityki dostępu i kompozycję zapytań; wsparcie źródeł i ścieżki wykonania różnią się w zależności od wydania.",
      "link": "Dowiedz się o języku zapytań TugQL"
    },
    {
      "title": "Rejestr MeaningGraph",
      "code": "Struktura, znaczenie lub oba",
      "body": "MeaningGraph to otwarty rejestr modeli danych i definicji semantycznych. Publikuj DataModel, znaczenie lub oba. ModelSpec pozostaje obsługiwanym formatem modelu logicznego; powiązania semantyczne są opcjonalne. Integracja z DataTug jest planowana.",
      "link": "Poznaj rejestr MeaningGraph"
    }
  ],
  "incident": {
    "kicker": "PRODUKT PLATFORMY DATATUG",
    "title": "Incydenty ujawniają prawdę. Incidentius ją zachowuje.",
    "body": "Incidentius to nadchodzący produkt w platformie DataTug, pomyślany jako miejsce do zachowywania incydentu, jego dowodów i rozwiązania, aby ciężko zdobyta wiedza operacyjna mogła informować to, co nadejdzie. Będzie oparty na fundamencie śledczym DataTug.app, aby pomóc inżynierom zachować kontekst w miarę rozwoju incydentów.",
    "alt": "Ilustracja otwartego dziennika do zapisywania tego, czego uczy incydent",
    "caption": "Nauka z incydentów · ilustracja",
    "statusTitle": "Gdzie jest Incidentius",
    "status": [
      "Strona docelowa Incidentius",
      "Obszar roboczy incydentów",
      "Integracja z silnikiem DataTug"
    ],
    "state": [
      "Dostępne",
      "W opracowaniu",
      "Planowane"
    ],
    "explore": "Poznaj Incidentius",
    "docs": "Przeglądaj dokumentację DataTug"
  },
  "ecosystemKicker": "EKOSYSTEM DATATUG",
  "ecosystemTitle": "Połączone projekty, odrębne role.",
  "ecosystemIntro": "Te projekty tworzą szerszy ekosystem wokół DataTug. Każdy ma własny zakres, wydanie i poziom integracji.",
  "ecosystem": [
    {
      "name": "inGitDB",
      "badge": "Ekosystem DataTug",
      "role": "Wersjonowana baza danych przechowująca dane strukturalne w plikach tekstowych pod Git, zaprojektowana do obsługi projektów DataTug opartych na Git oraz przepływów pracy pull request lub CI.",
      "link": "Odwiedź inGitDB"
    },
    {
      "name": "DALgo",
      "badge": "Ekosystem DataTug",
      "role": "Warstwa abstrakcji bazy danych dla Go. DataTug używa DALgo do pracy z heterogenicznymi bazami danych poprzez wspólny interfejs; zachowanie dostępu zależy od skonfigurowanego źródła i polityki.",
      "link": "Odwiedź DALgo"
    },
    {
      "name": "SpecScore",
      "badge": "Ekosystem DataTug",
      "role": "Metodologia specyfikacji i lintowania używana w szerszym ekosystemie inżynieryjnym do zapewnienia identyfikowalności wymagań i implementacji.",
      "link": "Odwiedź SpecScore"
    }
  ],
  "ecosystemAlt": "Ilustracja połączonych ścieżek danych w porcie",
  "ecosystemCaption": "Połączone ścieżki danych · Ilustracja",
  "dependencies": "Zobacz listę zależności open source",
  "wider": "Również w szerszym ekosystemie: MeaningGraph (w tym format ModelSpec), OpenVaultDB, UIBubbles i Incidentius.",
  "ctaKicker": "ZACZNIJ TAM, GDZIE JESTEŚ",
  "ctaTitle": "Przynieś jedno pytanie o dane.",
  "ctaLede": "Zainstaluj CLI, przeglądaj dokumentację lub otwórz obszar roboczy w przeglądarce. Wybierz ścieżkę i na bieżąco sprawdzaj status możliwości.",
  "openApp": "Otwórz DataTug.app",
  "exploreDocs": "Przeglądaj dokumentację",
  "cliOptions": "Opcje instalacji CLI",
  "quickInstall": "SZYBKA INSTALACJA · macOS i Linux",
  "copy": "Kopiuj",
  "copyLabel": "Kopiuj polecenie instalacji CLI dla macOS i Linux",
  "windows": "Windows PowerShell:",
  "copied": "Skopiowano",
  "copyFeedback": "Polecenie instalacji skopiowane.",
  "copyFailed": "Kopiowanie nie powiodło się",
  "clipboardFailed": "Dostęp do schowka został zablokowany. Zaznacz i skopiuj powyższe polecenie."
};

export const powerfulCopy: PowerfulCopy = {
  "eyebrow": "Potężne polecenia",
  "title": "Pięć poleceń, które warto znać",
  "lede": "Te polecenia są już dostępne w binarnym pliku. Każde z poniższych zostało uruchomione na publicznych danych przykładowych, a wyświetlone dane wyjściowe są tym, co wypisało polecenie.",
  "more": "Przeczytaj stronę",
  "cards": {
    "compare": {
      "title": "datatug compare",
      "text": "Porównaj dwie kopie bazy danych: najpierw zmiany schematu, potem każdy wiersz, tabela po tabeli. Wypisuje liczby i dokładne pola, które się różnią, albo to samo jako JSON."
    },
    "copy": {
      "title": "datatug db copy / db export",
      "text": "Kopiuj tabele między bazami danych lub wyeksportuj bazę danych do zwykłych plików, które możesz zatwierdzić w Git. Dziś wykonują kopię zapasową, przywracanie i przenoszenie tabel bez kolumn dat, a strona wymienia, co jeszcze warto wiedzieć najpierw."
    },
    "queryRun": {
      "title": "datatug query run",
      "text": "Uruchom zapytanie względem adresu URL bazy danych i otrzymaj wiersze jako JSON, JSONL, CSV lub YAML na stdout. Zasady dostępu obowiązują, chyba że je wyłączysz."
    },
    "scanShow": {
      "title": "datatug scan i show",
      "text": "Zeskanuj bazę danych do projektu DataTug, a następnie wypisz jej schematy, tabele i kolumny jako stabilny tekst lub JSON, który agent może odczytać."
    },
    "skills": {
      "title": "Umiejętności agenta",
      "text": "Wtyczka DataTug daje agentowi kodowania AI umiejętności dla CLI. Sześć działa dziś (install, init, projects, scan, validate, serve); zbiory danych, zapytania i kreator zapytań są we wtyczce, ale jeszcze nieużywalne. Compare, copy, export, query run i show nie mają umiejętności.",
      "link": "Zobacz umiejętności"
    }
  },
  "queryRunLabel": "Przykład: wiersze jednej tabeli jako JSON (pole $key to wewnętrzny identyfikator rekordu, który polecenie wypisuje w każdym wierszu)",
  "checked": "Sprawdzone za pomocą datatug {version} w dniu {date}."
};

export const comparePageCopy: CommandPageCopy = {
  "title": "datatug compare",
  "description": "Porównaj dwie bazy danych pod względem schematu i każdego wiersza za pomocą datatug compare: liczby, dokładne różniące się pola i JSON dla agentów. Rzeczywiste dane wyjściowe na przykładowych danych.",
  "eyebrow": "Aplikacje / CLI / compare",
  "headline": "Dowiedz się dokładnie, co różni się między dwiema bazami danych.",
  "lede": "datatug compare odczytuje schemat i każdy wiersz dwóch kopii bazy danych i informuje, co zostało dodane, usunięte lub zmienione. Ludzie czytają tekst. Agenci i skrypty czytają JSON.",
  "problemTitle": "Problem, który rozwiązuje",
  "problem": [
    "Przywróciłeś kopię zapasową, uruchomiłeś migrację lub skopiowałeś dane między środowiskami i potrzebujesz dowodu, że kopia jest zgodna, a nie tylko liczby wierszy.",
    "Baza testowa lub stagingowa odbiegła od referencyjnej i musisz wiedzieć, które tabele i które pola, a nie tylko że coś się różni.",
    "Chcesz, aby agent odpowiedział na pytanie \"co się zmieniło?\" na podstawie faktów. Porównanie odczytuje każdy wiersz każdej tabeli i najpierw zgłasza zmiany schematu, więc odpowiedź nie zależy od próbki."
  ],
  "exampleTitle": "Rzeczywiste uruchomienie",
  "exampleIntro": "Dwie kopie SQLite publicznej przykładowej bazy Northwind. Prawa kopia ma cztery zaszczepione różnice: zmieniono dwie ceny, dodano jedną kategorię, usunięto jednego dostawcę i dodano jedną kolumnę do tabeli Regions.",
  "steps": {
    "setup": {
      "label": "1. Utwórz dwie kopie i zaszczep różnice",
      "text": "Wymaga git, curl, sqlite3 i CLI datatug. Projekt demonstracyjny dostarcza środowisko i nazwę bazy danych potrzebną poleceniu."
    },
    "run": {
      "label": "2. Porównaj je",
      "text": "Środowisko to dev po obu stronach; --left-source i --right-source wiążą każdą stronę z adresem URL bazy danych przechowywanym w zmiennej środowiskowej, więc w wierszu poleceń nie pojawia się żaden ciąg połączenia.",
      "outputLabel": "Dane wyjściowe, kompletne"
    }
  },
  "agentsTitle": "Dla agentów i skryptów",
  "agentsText": "Dodaj --json, a to samo porównanie wróci jako jeden dokument JSON: podsumowanie, zmiany schematu i jeden wpis na tabelę z jej liczbami, a z --details rekordy, które się różnią.",
  "agentSteps": {
    "json": {
      "label": "Poproś o JSON i odczytaj, czego potrzebujesz",
      "outputLabel": "Dane wyjściowe, kompletne"
    }
  },
  "agentNotes": [
    "Kod wyjścia to 0 niezależnie od tego, czy bazy się różnią (sprawdzone w tym uruchomieniu i z identyczną parą). Aby sterować potokiem, odczytaj summary z JSON i sam zgłoś błąd, gdy added, removed lub changed nie jest zerem.",
    "--details ogranicza tylko liczbę przykładowych rekordów do wydrukowania lub zwrócenia (--limit, domyślnie 100). Każdy wiersz jest nadal porównywany.",
    "Nie ma jeszcze umiejętności DataTug dla compare, więc agent kodujący AI uruchamia polecenie w powłoce. Umiejętność jest w przygotowaniu."
  ],
  "limitsTitle": "Czego ta strona nie twierdzi",
  "limitsIntro": "Przykład to SQLite przeciwko SQLite i to wszystko, co uruchomiono na tej stronie.",
  "limits": [
    "Polecenie odczytuje dwie bazy danych zadeklarowane przez projekt DataTug dla jego środowisk, a każdą stronę wiążesz za pomocą --left-source i --right-source. Nie przyjmuje dwóch samych adresów URL baz danych.",
    "Daty są ścisłe. Northwind przechowuje daty takie jak 1968-12-08 (Employees.BirthDate) i compare je odczytuje. Próbka Chinook przechowuje 1962-02-18 00:00:00 w swoich kolumnach DATETIME, a compare zatrzymuje się z \"unsupported temporal value string\" na Employee.BirthDate (datatug 0.78.0).",
    "Osobne sprawdzenie SQLite przeciwko kopiom PostgreSQL przykładowych baz (datatug 0.78.0, DATATUG_PREVIEW_POSTGRES=1, --right-schema) nie jest częścią tej strony i wykazało, jako obecne ograniczenia: compare odrzuciło kopie Chinook, Northwind i AdventureWorks w dostarczonej postaci z \"shared columns have incompatible DALgo types\" (date lub datetime przeciwko text, DECIMAL_TEXT przeciwko numeric); zgłosiło \"foreign keys differ\" na tabelach, których klucze się zgadzają (z tego osobnego sprawdzenia; porównanie identycznych kopii Chinook PostgreSQL przeciwko PostgreSQL nie wykazało różnic w kluczach obcych); zakończyło się kodem 0 przy różnicach; a w przypadku hostowanych kopii PostgreSQL zajęło około 9 do 20 sekund na małych bazach i około 65 do 96 sekund na AdventureWorks.",
    "Pomoc wymienia również źródła BigQuery, mapowania tabel i kluczy dla zmienionych nazw tabel oraz tabele bezkluczowe. Nic z tego nie zostało uruchomione dla tej strony, więc nic z tego nie jest tutaj obiecane.",
    "Te czasy dotyczą hostowanych kopii PostgreSQL, więc to głównie czas sieci, a nie szybkość compare (odmowa zajmuje około 0,1 s lokalnie). Nie twierdzi się nic o szybkości ani skali.",
    "Kolumna, która istnieje tylko po jednej stronie, jest zgłaszana raz jako zmiana schematu, a następnie również jako zmieniona wartość w każdym wierszu, jak pokazują powyższe wiersze Regions (null na null)."
  ],
  "startTitle": "Wypróbuj",
  "startText": "Zainstaluj CLI, a następnie uruchom powyższe polecenia. Dla każdej flagi uruchom datatug compare -h; referencja CLI zawiera tę samą listę.",
  "docsLabel": "Referencja CLI: datatug compare",
  "back": "Powrót do strony CLI",
  "skillsNote": "Używasz agenta kodującego AI? Strona umiejętności wymienia, co obejmuje wtyczka DataTug.",
  "skillsLink": "Umiejętności",
  "checked": "Uruchomiono z datatug {version} w dniu {date}, tylko na publicznych przykładowych danych.",
  "pathNote": "Ścieżki w zarejestrowanych danych wyjściowych są pokazane jako /work, folder, w którym wykonano uruchomienie. Nic więcej nie zostało edytowane.",
  "helpHint": "datatug compare -h"
};

export const backupPageCopy: CommandPageCopy = {
  "title": "Kopiowanie i eksportowanie baz danych",
  "description": "Kopiuj tabele między bazami danych za pomocą datatug db copy, eksportuj bazę danych do plików przyjaznych dla Git za pomocą datatug db export i potwierdź kopię za pomocą datatug compare. Działa dzisiaj dla tabel bez kolumn dat. Rzeczywiste wyniki na przykładowych danych.",
  "eyebrow": "Aplikacje / CLI / db copy i db export",
  "headline": "Twórz kopie zapasowe, przywracaj i przenoś tabele bez kolumn dat, a następnie potwierdź kopię.",
  "lede": "datatug db copy kopiuje tabele z jednej bazy danych do drugiej. datatug db export zapisuje bazę danych jako zwykłe pliki, które możesz przechowywać w Git. Uruchom następnie datatug compare, a sprawdzenie nie będzie opierać się na zaufaniu. Obecnie jest to niezawodne dla tabel bez kolumn dat; ograniczenia wymieniono poniżej przykładu.",
  "problemTitle": "Problem, który rozwiązują",
  "problem": [
    "Kopia zapasowa i przywracanie: przechowuj kopię bazy danych jako czytelne pliki w Git i załaduj ją z powrotem do bazy danych, gdy będzie potrzebna.",
    "Migracja lub wdrożenie: przenoś tabele z jednego środowiska do drugiego, wszystkie lub wybraną część, bez pisania skryptu dla każdej tabeli.",
    "Zaufanie: po każdej kopii porównaj wynik ze źródłem wiersz po wierszu zamiast liczyć wiersze."
  ],
  "exampleTitle": "Prawdziwa podróż w obie strony",
  "exampleIntro": "Zacznij od publicznej przykładowej bazy danych Northwind, skopiuj ją do drugiego pliku SQLite, wyeksportuj do plików inGitDB, przywróć z tych plików do trzeciego pliku i porównaj każdy wynik ze źródłem.",
  "steps": {
    "setup": {
      "label": "1. Kopia robocza przykładu",
      "text": "To usuwa widoki i cztery tabele, które mają kolumny dat lub odwołują się do nich. Daty to pierwsze ograniczenie wymienione poniżej."
    },
    "backup": {
      "label": "2. Skopiuj do innej bazy danych",
      "text": "Docelowy plik SQLite musi istnieć przed uruchomieniem db copy; wystarczy pusty plik utworzony przez sqlite3.",
      "outputLabel": "Wynik"
    },
    "verify": {
      "label": "3. Sprawdź kopię za pomocą compare",
      "text": "Każdy wiersz pasuje. Trzy linie schematu są prawdziwe: kopia nie przenosi kluczy obcych, a compare dokładnie to raportuje.",
      "outputLabel": "Wynik, kompletny"
    },
    "export": {
      "label": "4. Eksportuj do plików, które możesz zatwierdzić",
      "text": "Jeden plik rekordów na tabelę, w folderze, który jeszcze nie istnieje; folder pojawia się dopiero po zapisaniu wszystkich tabel.",
      "outputLabel": "Wynik (pierwsze {n} linii dziennika z znacznikiem czasu, które eksport wypisuje, zostało pominiętych)"
    },
    "restore": {
      "label": "5. Przywróć z tych plików i porównaj ponownie",
      "text": "Przywrócony plik porównuje się tak samo jak kopia w kroku 3: 267 niezmienionych, nic nie dodano, nie usunięto ani nie zmieniono.",
      "outputLabel": "Wynik, kompletny"
    },
    "partial": {
      "label": "6. Skopiuj część bazy danych",
      "text": "Wybierz tabele za pomocą --include lub --exclude, a wiersze za pomocą --where. Pierwsze uruchomienie kończy się sukcesem.",
      "outputLabel": "Wynik"
    },
    "again": {
      "label": "7. Uruchom tę samą kopię ponownie",
      "text": "Tabela docelowa już zawiera te wiersze, więc polecenie odmawia i kończy się kodem 1, chyba że podasz --overwrite=recreate lub --overwrite=reload.",
      "outputLabel": "Wynik (kod wyjścia 1)"
    }
  },
  "agentsTitle": "Dla agentów i skryptów",
  "agentsText": "Oba polecenia przyjmują zwykłe flagi i wypisują postęp oraz błędy do stderr; obecnie nie mają opcji --json. Aby uzyskać werdykt czytelny maszynowo, zakończ poleceniem datatug compare --json i odczytaj jego podsumowanie, jak pokazano na stronie compare.",
  "agentSteps": {},
  "agentNotes": [
    "Błędy kończą się niezerowym kodem: 1 w przypadku odmowy powyżej i 4 w przypadkach dat i brakujących plików wymienionych w ograniczeniach poniżej; udana kopia kończy się kodem 0.",
    "--progress wypisuje jedną linię na tabelę do stderr podczas kopiowania.",
    "Nie ma jeszcze umiejętności DataTug dla db copy ani db export."
  ],
  "limitsTitle": "Najpierw poznaj te ograniczenia",
  "limitsIntro": "Sprawdzone za pomocą datatug 0.78.0. To są rzeczywiste ustalenia z uruchomień na tej stronie, a nie przypuszczenia.",
  "limits": [
    "Tylko tabele. Widoki nie są kopiowane, a klucze obce nie są przenoszone do kopii (compare raportuje je jako różnice schematu).",
    "Daty nie są jeszcze bezpieczne. Kopiowanie SQLite do SQLite przepisało tekst daty, taki jak 1968-12-08, na \"1968-12-08 00:00:00 +0000 UTC\" i zakończyło się kodem 0, a następnie compare odmówiło odczytania kopii (\"unsupported temporal value string\"). Dlatego przykład pomija tabele Employees i Orders.",
    "Docelowy plik SQLite musi już istnieć. Jeśli nie istnieje, błąd mówi \"source file does not exist\" i sugeruje uruchomienie datatug demo, co nie jest rozwiązaniem; utwórz pusty plik, jak w kroku 2.",
    "db export sprawdza klucze obce i zatrzymuje się, nic nie zapisując, gdy brakuje tabeli, do której wskazują.",
    "Przykład przenosi dane SQLite i inGitDB. Pomoc wymienia cele PostgreSQL i BigQuery; żaden nie został uruchomiony dla tej strony, więc żaden nie jest obiecany.",
    "Nie podano danych o szybkości ani rozmiarze; żadne nie zostały zmierzone do publikacji."
  ],
  "startTitle": "Wypróbuj",
  "startText": "Zainstaluj CLI, a następnie uruchom powyższe polecenia w pustym folderze. Dla każdej flagi uruchom datatug db copy -h i datatug db export -h.",
  "docsLabel": "Dokumentacja CLI: datatug db",
  "back": "Powrót do strony CLI",
  "skillsNote": "Używasz agenta AI do kodowania? Strona umiejętności wymienia, co obejmuje wtyczka DataTug.",
  "skillsLink": "Umiejętności",
  "checked": "Uruchomiono z datatug {version} w dniu {date}, tylko na publicznych przykładowych danych.",
  "pathNote": "Ścieżki w zarejestrowanym wyniku są pokazane jako /work, folder, w którym wykonano uruchomienie. Jedyną inną zmianą jest ta wymieniona w kroku 4.",
  "helpHint": "datatug db copy -h"
};
