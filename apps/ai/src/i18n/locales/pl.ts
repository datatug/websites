import type { Dict } from './en.ts';

export const pl: Dict = {
  "meta": {
    "title": "DataTug.ai: daj agentom AI dostęp do danych. Nie nieograniczoną władzę.",
    "description": {
      "live": "Daj agentom AI dostęp do danych bez nieograniczonej władzy: DataTug Perimeter powstaje z myślą o ograniczonym dostępie, maskowaniu wrażliwych pól i zatwierdzanych zmianach. Odpowiedzi z wielu źródeł wraz z ich dowodami działają już dziś.",
      "preview": "Daj agentom AI dostęp do danych bez nieograniczonej władzy: DataTug Perimeter powstaje z myślą o ograniczonym dostępie, maskowaniu wrażliwych pól i zatwierdzanych zmianach. Odpowiedzi z wielu źródeł działają już dziś w CLI."
    },
    "siteDescription": {
      "live": "DataTug.ai: badaj połączone dane z AI, z dowodami stojącymi za odpowiedzią.",
      "preview": "DataTug.ai: badaj połączone dane z AI. Odpowiedzi z wielu źródeł działają już dziś w CLI."
    },
    "notFoundTitle": "Nie znaleziono strony | DataTug.ai",
    "notFoundHeading": "Tej strony tu nie ma.",
    "notFoundText": "Link może być stary albo strona mogła zostać przeniesiona. Wszystko zaczyna się na stronie głównej.",
    "notFoundCta": "Powrót do DataTug.ai"
  },
  "og": {
    "lines": [
      "Daj agentom AI dostęp do danych.",
      "Nie nieograniczoną władzę."
    ],
    "sub": "DataTug Perimeter jest w budowie: ograniczony dostęp, zamaskowane wrażliwe pola i zmiany, które zatwierdzasz.",
    "alt": "DataTug.ai: holownik prowadzący kontenerowiec, z nagłówkiem \"Daj agentom AI dostęp do danych. Nie nieograniczoną władzę.\""
  },
  "hero": {
    "title": "Daj agentom AI dostęp do danych.",
    "accent": "Nie nieograniczoną władzę.",
    "sub": "DataTug Perimeter to sposób, w jaki Twoi agenci będą dostawać ograniczony dostęp do baz danych, widzieć wrażliwe pola tylko zamaskowane i zmieniać dane dopiero po Twoim zatwierdzeniu. Zacznij już dziś od umiejętności DataTug i polityk dostępu w CLI.",
    "perimeterCta": "Ustaw perymetr dla swoich agentów",
    "askLabel": "Pytaj o dane zwykłymi słowami",
    "lede": {
      "live": "DataTug to przestrzeń robocza, w której Ty i AI badacie połączone dane: w aplikacji webowej, w terminalu lub w Twoim własnym agencie kodującym z {skills}. Odpowiedzi z wielu źródeł wraz z ich dowodami działają już dziś. Współdzielone znaczenie i pamięć to kolejny etap, nad którym pracujemy.",
      "preview": "DataTug to przestrzeń robocza, w której Ty i AI badacie połączone dane: w aplikacji webowej, w terminalu lub w Twoim własnym agencie kodującym z {skills}. Odpowiedzi z wielu źródeł działają już dziś w CLI. Ścieżka dowodowa, współdzielone znaczenie i pamięć to kolejny etap, nad którym pracujemy."
    },
    "skillsLink": "Umiejętności AI DataTug",
    "proof": {
      "freeCli": "Darmowe CLI",
      "freeCliScope": "do użytku osobistego i biznesowego",
      "version": "CLI {v}"
    },
    "noteAsk": "Zapytaj zwykłymi słowami",
    "artAlt": "Holownik prowadzący kontenerowiec DATA, bezzałogowy statek kontenerowy z widocznymi bokami szaf serwerowych między kontenerami.",
    "statsLabel": "Prawdziwy przebieg demo w liczbach",
    "stats": {
      "countries": "{n, plural, one {kraj} few {kraje} many {krajów} other {kraju}}",
      "sources": "{n, plural, one {połączone źródło} few {połączone źródła} many {połączonych źródeł} other {połączonego źródła}}",
      "tokens": "{n, plural, one {token AI} few {tokeny AI} many {tokenów AI} other {tokenu AI}}",
      "time": "czas wykonania"
    },
    "timeValue": "{s} s",
    "statsCaption": "Z prawdziwego przebiegu demo: jedno zapisane zapytanie, bez modelu.",
    "flowLabel": "Jedna wartość, śledzona przez trzy źródła, aż do odpowiedzi",
    "answerStop": {
      "kind": "Odpowiedź",
      "value": "{value} na milion"
    },
    "views": {
      "label": "Jedna odpowiedź, trzy widoki",
      "note": "jedna odpowiedź, trzy widoki",
      "hint": "Przesuń, aby zobaczyć inne widoki",
      "show": "Pokaż: {name}",
      "chart": {
        "name": "Wykres",
        "next": "Zadaj pytanie uzupełniające"
      },
      "grid": {
        "name": "Tabela wyników",
        "title": "Wynik: sprzedaż na milion osób",
        "next": "Posortuj i przefiltruj"
      },
      "trace": {
        "name": "Badanie",
        "title": "Badanie",
        "next": "Sprawdź dowolny krok"
      },
      "steps": {
        "understand": "Ustala, czego wymaga pytanie",
        "country": "BillingCountry oznacza kraj",
        "sources": "Znajduje dane o populacji w innym miejscu",
        "mapping": "{total, plural, =1 {Zmapowano {n} z {total} nazwy kraju} one {Zmapowano {n} z {total} nazwy kraju} few {Zmapowano {n} z {total} nazw krajów} many {Zmapowano {n} z {total} nazw krajów} other {Zmapowano {n} z {total} nazwy kraju}}",
        "join": "Połączono trzy źródła, obliczono metrykę"
      },
      "real": "Prawdziwy przebieg"
    }
  },
  "trace": {
    "id": "trace",
    "title": "Jak DataTug składa odpowiedź.",
    "accent": "Otwórz dowolny krok.",
    "lede": {
      "live": "To nie jest łańcuch myśli: to zapis działań, decyzji i dowodów. Najpierw dokładnie to, co zrobił prawdziwy przebieg. Potem śledztwo w postaci, w jakiej pokazuje je DataTug, z oznaczonymi krokami, które wciąż zależą od przyszłych funkcji.",
      "preview": "To nie jest łańcuch myśli: to zapis działań, decyzji i dowodów. Najpierw dokładnie to, co zrobił prawdziwy przebieg. Potem śledztwo, które DataTug ma pokazywać."
    },
    "asked": "Zapytanie: „{q}”. Ten prototyp pokazuje śledztwo dla poniższego przygotowanego pytania. Nie uruchamia Twojego pytania.",
    "real": {
      "title": "Co zrobił prawdziwy przebieg",
      "badge": "Prawdziwy przebieg demo",
      "intro": "CLI DataTug wykonało jedno zapisane zapytanie TugQL. Łączy trzy źródła i nie wywołuje żadnego modelu.",
      "facts": {
        "invoices": "{n, plural, one {odczytana faktura Chinook} few {odczytane faktury Chinook} many {odczytanych faktur Chinook} other {odczytanych faktur Chinook}}",
        "aliases": "{n, plural, one {nazwa kraju w tabeli aliasów} few {nazwy krajów w tabeli aliasów} many {nazw krajów w tabeli aliasów} other {nazw krajów w tabeli aliasów}}",
        "exact": "{n, plural, one {równa się nazwie ISO} few {są równe nazwie ISO} many {jest równych nazwie ISO} other {jest równych nazwie ISO}}",
        "manual": "{n, plural, one {dopasowana ręcznie} few {dopasowane ręcznie} many {dopasowanych ręcznie} other {dopasowanych ręcznie}}",
        "population": "{n, plural, one {rekord populacji Banku Światowego w migawce} few {rekordy populacji Banku Światowego w migawce} many {rekordów populacji Banku Światowego w migawce} other {rekordów populacji Banku Światowego w migawce}}",
        "rows": "{n, plural, one {wiersz wyniku, po jednym na kraj} few {wiersze wyniku, po jednym na kraj} many {wierszy wyniku, po jednym na kraj} other {wierszy wyniku, po jednym na kraj}}",
        "tokens": "{n, plural, one {token AI} few {tokeny AI} many {tokenów AI} other {tokenów AI}}"
      },
      "commandLabel": "Polecenie",
      "logLabel": "Co wypisało",
      "reproduce": "Odtwórz to: {repo}, commit {commit}, CLI DataTug {version}."
    },
    "target": {
      "title": {
        "live": "Co pokazuje śledztwo",
        "preview": "Co będzie pokazywać produkt"
      },
      "badge": {
        "live": "Prawdziwe i planowane kroki",
        "preview": "Prototyp"
      },
      "intro": {
        "live": "To samo pytanie jako śledztwo w DataTug.app. Każdy krok jest oznaczony: albo zaszedł w prawdziwym przebiegu, albo zależy od funkcji, która jest jeszcze przed nami, i pokazuje swój status.",
        "preview": "To samo pytanie jako śledztwo w DataTug.app. Każdy krok jest oznaczony: albo zaszedł w prawdziwym przebiegu, albo to zachowanie, które budujemy, wraz z jego statusem."
      },
      "frameTitle": "Śledztwo: sprzedaż muzyki względem populacji",
      "question": "Które kraje kupują najwięcej muzyki względem swojej populacji?",
      "summary": "Kroki: {n}. W prawdziwym przebiegu: {real}. Docelowe zachowanie: {target}.",
      "realTag": "W prawdziwym przebiegu",
      "targetTag": "Docelowe zachowanie",
      "expandAll": "Rozwiń wszystko",
      "collapseAll": "Zwiń wszystko",
      "openMeaning": "Zbadaj tę wartość",
      "openResult": "Zobacz wynik",
      "noModel": "Bez modelu",
      "stateAttention": "Wymaga uzgodnienia",
      "legendLabel": "Skąd pochodzi wiedza",
      "note": {
        "live": "Kroki oznaczone „W prawdziwym przebiegu” zaszły. Kroki oznaczone „Docelowe zachowanie” zależą od funkcji, które są jeszcze przed nami, i każdy ma swój status.",
        "preview": "Widok śladu to prototyp sposobu, w jaki DataTug.app będzie prezentować śledztwo. Nie ma go jeszcze w produkcie."
      }
    },
    "facts": {
      "table": "Tabela",
      "measure": "Miara",
      "dimension": "Grupowane według",
      "field": "Pole",
      "meaning": "Znaczenie",
      "values": "Rozróżnialne wartości",
      "source": "Źródło",
      "dataset": "Zbiór danych",
      "chinook": "Chinook mówi",
      "isoKey": "Klucz kraju ISO",
      "isoName": "Nazwa ISO",
      "mapping": "Dane referencyjne",
      "resolved": "Uzgodnione",
      "exact": "Równe nazwie ISO",
      "manual": "Dopasowane ręcznie",
      "path": "Ścieżka łączenia",
      "mechanism": "Jak to jest ustalane",
      "rows": "Wiersze",
      "formula": "Formuła",
      "tokens": "Użyte tokeny AI"
    },
    "sources": {
      "worldBank": "Bank Światowy",
      "chinookAndWorldBank": "Chinook + Bank Światowy"
    },
    "mechanisms": {
      "jev": "Zaproponowane przez Jev, model decyzyjny od TypeSafe AI, a następnie sprawdzone względem schematu",
      "meaninggraph": "Odnalezione w MeaningGraph",
      "directory": "Znalezione przez OVDB Directory",
      "compare": "Różnica w danych, które odczytał przebieg. Sam przebieg niczego nie porównywał: tabela aliasów łączy nazwy",
      "reference": "Odnalezione w danych referencyjnych przechowywanych jako pliki w projekcie",
      "tugql": "Jedno deterministyczne zapytanie TugQL",
      "arithmetic": "Arytmetyka wewnątrz zapytania, bez modelu"
    },
    "steps": {
      "understand": {
        "title": "Ustala, czego wymaga pytanie.",
        "summary": "Sprzedaż muzyki grupowana według kraju: tabela Invoice, jej pole Total i pole BillingCountry. W prawdziwym przebiegu wybrał je człowiek, pisząc zapytanie. W produkcie Jev, model decyzyjny od TypeSafe AI, będzie je proponować, a schemat będzie je sprawdzać."
      },
      "country": {
        "title": "Rozpoznaje BillingCountry jako kraj.",
        "summary": "MeaningGraph wskaże, że to pole oznacza Geo.Country, więc nikt nie musi zgadywać tego z nazwy kolumny."
      },
      "sources": {
        "title": "Znajduje dane o populacji poza Chinook.",
        "summary": "Chinook nie ma populacji. Automatyczne wykrywanie przez DataTug za pośrednictwem istniejącego OVDB Directory jest planowane. W prawdziwym przebiegu migawka Banku Światowego była już w projekcie."
      },
      "mismatch": {
        "title": "Źródła zapisują nazwy krajów różnie.",
        "summary": "Chinook przechowuje nazwy takie jak „USA”. Dane o populacji są kluczowane według kraju ISO. Nie można ich połączyć w obecnej postaci."
      },
      "mapping": {
        "title": "Tabela nazw krajów je łączy.",
        "summary": "{total, plural, =1 {Nazwa z Chinook mapuje się} one {{total} nazwa z Chinook mapuje się} few {{total} nazwy z Chinook mapują się} many {{total} nazw z Chinook mapuje się} other {{total} nazwy z Chinook mapują się}} na kraj ISO. Równe nazwie ISO: {exact}. Dopasowane ręcznie: {manual}."
      },
      "join": {
        "title": "Łączy trzy źródła.",
        "summary": "Faktury do aliasów do populacji, w jednym zapytaniu TugQL. Żaden model nie jest zaangażowany.",
        "snippetLabel": "Z zapisanego zapytania (TugQL)"
      },
      "metric": {
        "title": "Oblicza sprzedaż na milion osób.",
        "summary": "Jeden wiersz na kraj, gotowy do sortowania, filtrowania i tworzenia wykresów. Zero tokenów AI."
      }
    }
  },
  "result": {
    "id": "result",
    "title": "Odpowiedzią są dane,",
    "accent": "z którymi możesz dalej pracować.",
    "lede": "Sortuj je, filtruj, zmieniaj rozmiar, wybierz słupek, aby znaleźć wiersz. Tabela i wykres to dwa widoki tego samego wyniku.",
    "frameTitle": "Wynik: sprzedaż na milion mieszkańców",
    "badge": "Rzeczywiste uruchomienie demo",
    "note": "Odpowiedzią są prawdziwe dane",
    "columns": {
      "country": "Kraj",
      "sales": "Sprzedaż, USD",
      "population": "Ludność ({year})",
      "perMillion": "Sprzedaż na milion mieszkańców"
    },
    "chart": {
      "title": "Sprzedaż na milion mieszkańców",
      "empty": "Żaden wiersz nie pasuje do filtra.",
      "axis": "USD na milion mieszkańców",
      "showing": "{total, plural, one {Wyświetlanie {n} z {total} wiersza w bieżącej kolejności} few {Wyświetlanie pierwszych {n} z {total} wierszy w bieżącej kolejności} many {Wyświetlanie pierwszych {n} z {total} wierszy w bieżącej kolejności} other {Wyświetlanie pierwszych {n} z {total} wierszy w bieżącej kolejności}}",
      "selectRow": "Wybierz {name} w tabeli"
    },
    "follow": {
      "label": "Pytanie uzupełniające",
      "badge": "Prototyp",
      "question": "Co możesz powiedzieć o tych danych?",
      "intro": "Trzy rzeczy się wyróżniają. Każda z nich jest obliczana na podstawie wierszy, na które wskazuje.",
      "hint": "Najedź kursorem lub wybierz obserwację, aby podświetlić jej wiersze w tabeli i na wykresie.",
      "rows": "Wiersze: {n}",
      "items": {
        "usa": "USA mają największą sumę (${sales}), ale zajmują miejsce {rank} z {total} na osobę: {pm} na milion.",
        "leaders": "{first} i {second} prowadzą na osobę z wynikami {a} i {b}, niemal ex aequo.",
        "small": "{n, plural, one {{n} z pierwszej dziesiątki ma} few {{n} z pierwszej dziesiątki mają} many {{n} z pierwszej dziesiątki ma} other {{n} z pierwszej dziesiątki ma}} mniej niż {limit} miliona mieszkańców. {exception} jest wyjątkiem, z {pop} miliona."
      }
    },
    "gridLabel": "Sprzedaż i ludność według kraju",
    "skipGrid": "Pomiń tabelę",
    "afterGrid": "Koniec tabeli",
    "loading": "Ładowanie interaktywnej tabeli…",
    "hint": "Spróbuj posortować według sprzedaży: USA kupują najwięcej, ale zajmują miejsce {rank} na osobę.",
    "source": "Z rzeczywistego uruchomienia demo: sprzedaż Chinook połączona z ludnością Banku Światowego (SP.POP.TOTL, {year}). Zapisany wynik, nie zapytanie na żywo.",
    "rowCount": "{total, plural, one {{n} z {total} kraju} few {{n} z {total} krajów} many {{n} z {total} krajów} other {{n} z {total} krajów}}",
    "embedNote": {
      "live": "Tabela używa motywu DataTug AG Grid z zestawu strony. Demo uruchamia to zapytanie między źródłami w przeglądarce, a CLI również je uruchamia.",
      "preview": "Tabela używa motywu DataTug AG Grid z zestawu strony. CLI uruchamia to zapytanie między źródłami już dziś; uruchomienie tego samego zapytania w przeglądarce jest w fazie rozwoju."
    }
  },
  "ways": {
    "id": "three-ways",
    "title": "Trzy sposoby pracy z DataTug",
    "accent": "AI może pomóc w każdym z nich.",
    "lede": "Korzystaj z obszaru roboczego w przeglądarce, interfejsu terminala i CLI albo zintegruj DataTug z agentem AI. Czat AI jest częścią dwóch pierwszych; statusy jasno pokazują każdą integrację.",
    "label": "Trzy sposoby",
    "illustrative": "Ilustracyjny",
    "concept": "Koncepcja",
    "startWith": "Zacznij od",
    "untilThen": "Do tego czasu",
    "statusLabel": "Status",
    "browser": {
      "title": "W przeglądarce",
      "text": "Przeglądaj projekty, sprawdzaj schematy i rozmawiaj o swoich danych w DataTug.app. Użyj klucza modelu, który podasz, i kontynuuj to samo dochodzenie w terminalu.",
      "surface": "DataTug.app · Czat AI",
      "session": "Sesja",
      "answer": "Połączono sprzedaż Chinook z populacją Banku Światowego.",
      "both": "Kontynuuj to dochodzenie w terminalu",
      "more": "Otwórz DataTug.app"
    },
    "terminal": {
      "title": "W terminalu",
      "text": "Odkrywaj dane za pomocą aplikacji terminalowej sterowanej klawiaturą, rozmawiaj z AI lub uruchamiaj powtarzalne polecenia w skryptach i potokach.",
      "surface": "Interfejs terminala",
      "command": "datatug chat",
      "question": "Które kraje kupują najwięcej muzyki na osobę?",
      "answer": "Połączono sprzedaż Chinook z populacją Banku Światowego.",
      "result": "{countries, plural, one {{countries} kraj} few {{countries} kraje} many {{countries} krajów} other {{countries} kraju}} · {sources, plural, one {{sources} źródło} few {{sources} źródła} many {{sources} źródeł} other {{sources} źródła}}",
      "more": "Przeczytaj przewodnik po aplikacji terminalowej"
    },
    "agent": {
      "title": "Zintegrowany z Twoim agentem AI",
      "text": "Umiejętności Claude Code wspierają konfigurację projektu, odkrywanie danych, skanowanie schematów i walidację. Połącz narzędzia MCP dla schematów i zapisanych zapytań. Podgląd deweloperski eksploratora MCP Apps dodaje widoki tabel i rekordów, sortowanie, stronicowanie i ponowne uruchamianie zapisanych zapytań SQLite z parametrami. Przetestowano z hostem referencyjnym dla kontrybutorów; postępuj zgodnie z przewodnikiem konfiguracji MCP dla obsługiwanego zakresu.",
      "surface": "Twój agent",
      "installed": "Umiejętności dla CLI datatug są zainstalowane.",
      "running": "Uruchamianie",
      "done": "Gotowe. Wynik wrócił do rozmowy.",
      "more": "Zobacz umiejętności i jak je zainstalować",
      "commands": "Polecenia, które agent może uruchomić"
    },
    "build": {
      "title": "Asystent, w którym budujesz",
      "text": "Sugerowane złączenia, proste wyjaśnienie tabeli i proponowane zapytanie, wewnątrz kreatora zapytań i odkrywania schematu. To jest zaplanowane, jeszcze niezbudowane; do tego czasu czat może już proponować złączenia po kluczach obcych Twojego schematu.",
      "surface": "Kreator zapytań",
      "from": "Z",
      "join": "Złączenie",
      "suggested": "Sugerowane złączenie, po kluczu obcym",
      "add": "Dodaj",
      "explainTitle": "O tej tabeli",
      "explain": "Jeden wiersz na sprzedaż, powiązany z klientem.",
      "propose": "Zaproponuj zapytanie",
      "askPlaceholder": "Zapytaj o te tabele"
    }
  },
  "skills": {
    "id": "skills",
    "meta": {
      "title": "Wtyczka Skills dla agentów programistycznych | DataTug.ai",
      "description": "Zainstaluj wtyczkę DataTug skills w Claude Code, aby Twój agent mógł korzystać z CLI datatug. Co robi każda umiejętność i które nie są jeszcze gotowe."
    },
    "back": "Trzy sposoby używania DataTug z AI",
    "eyebrow": "Wtyczka Skills",
    "title": "Daj swojemu agentowi programistycznemu",
    "accent": "umiejętności DataTug.",
    "lede": "Wtyczka uczy agenta programistycznego, jak korzystać z CLI datatug. Dodaj marketplace raz, zainstaluj wtyczkę, a następnie pytaj zwykłymi słowami.",
    "commandsLink": "Polecenia, które Twój agent może uruchomić bez umiejętności",
    "cli": {
      "id": "skills-cli",
      "title": "Najpierw CLI.",
      "accent": "Umiejętności je uruchamiają.",
      "lede": "Każda umiejętność wywołuje CLI datatug, więc musi być zainstalowane i znajdować się w PATH, zanim umiejętności będą mogły cokolwiek zrobić.",
      "link": "Jak zainstalować CLI",
      "check": "Sprawdź, czy jest obecne:"
    },
    "install": {
      "id": "skills-install",
      "title": "Zainstaluj wtyczkę",
      "accent": "w Claude Code.",
      "lede": "Uruchom te dwa polecenia w Claude Code. Niczego więcej nie trzeba konfigurować.",
      "steps": {
        "marketplace": {
          "title": "Dodaj marketplace",
          "text": "Raz na maszynę. Mówi Claude Code, gdzie znajduje się wtyczka DataTug."
        },
        "plugin": {
          "title": "Zainstaluj wtyczkę",
          "text": "Umiejętności DataTug są wtedy dostępne w każdej sesji Claude Code."
        },
        "verify": {
          "title": "Sprawdź, czy działa",
          "text": "Zapytaj swojego agenta:",
          "prompt": "Wylistuj moje projekty DataTug.",
          "expect": "Używa umiejętności projects, aby wylistować projekty DataTug zarejestrowane na tej maszynie. Pusta lista oznacza tylko, że żaden nie został jeszcze zarejestrowany."
        }
      },
      "noCliBefore": "Nie masz jeszcze CLI? Uruchom",
      "noCliAfter": "w Claude Code. Pokazuje, jak zainstalować CLI dla Twojego systemu i nigdy nie uruchamia instalatora samodzielnie."
    },
    "agents": {
      "id": "skills-agents",
      "title": "Z którymi agentami",
      "accent": "to działa.",
      "lede": "Dziś Claude Code i DeepSeek Harness. Pozostałe nie są jeszcze gotowe.",
      "linkLabel": "Przewodnik konfiguracji",
      "items": {
        "claude": {
          "name": "Claude Code",
          "text": "Zainstaluj za pomocą dwóch poleceń powyżej."
        },
        "harness": { "name": "DeepSeek Harness", "text": "Zainstaluj wtyczkę DataTug w DeepSeek Harness: kartę DataTug na prawym pasku bocznym i narzędzie `datatug` dla agenta." },
        "codex": {
          "name": "Codex",
          "text": "Wymieniony w katalogu Codex w marketplace, ale jeszcze nieprzetestowany w Codex. Repozytorium wtyczki ma manifest Codex."
        },
        "cursor": {
          "name": "Cursor",
          "text": "Na razie nie da się zainstalować z tego marketplace. Repozytorium wtyczki ma manifest, który Cursor może odczytać, ale nie został przetestowany w Cursor."
        }
      }
    },
    "list": {
      "id": "skills-list",
      "title": "Co Twój agent może zrobić",
      "accent": "z tym.",
      "lede": "Jedna umiejętność dla każdej części CLI, którą obejmuje wtyczka. Każda mówi, czy działa dziś: umiejętności są tak gotowe, jak polecenia CLI, na których się opierają.",
      "label": "Umiejętności we wtyczce",
      "dependsOn": "Zależy od",
      "items": {
        "install": {
          "text": "Pokazuje, jak zainstalować CLI datatug, gdy go brakuje. Nigdy nie uruchamia instalatora."
        },
        "init": {
          "text": "Tworzy nowy projekt DataTug w wybranym przez Ciebie folderze."
        },
        "projects": {
          "text": "Listuje projekty DataTug zarejestrowane na tej maszynie i rejestruje ten, który już masz."
        },
        "scan": {
          "text": "Odczytuje strukturę bazy danych (tabele, kolumny, klucze) do projektu, dzięki czemu schemat może być wersjonowany."
        },
        "validate": {
          "text": "Sprawdza, czy projekt jest poprawnie zbudowany, przed commitem lub w CI."
        },
        "serve": {
          "text": "Uruchamia lokalny serwer DataTug, z którym łączy się aplikacja webowa."
        },
        "datasets": {
          "text": "Listuje zbiory danych projektu, pokazuje definicję zbioru danych i wypisuje jego wiersze.",
          "note": "Polecenia CLI, na których się opiera, nie mogą jeszcze otrzymać informacji, którego projektu użyć, więc kończą się błędem. Nie polegaj na tym."
        },
        "queries": {
          "text": "Listuje i uruchamia zapisane zapytania projektu.",
          "note": "`datatug queries` listuje teraz zapisane zapytania projektu, ale kroki umiejętności do uruchomienia zapytania wymieniają podpolecenie, które nie istnieje. Zapisane zapytania można dziś uruchomić za pomocą `datatug query run`, którego żadna umiejętność nie obejmuje."
        },
        "builder": {
          "text": "Buduje zapytanie tylko do odczytu razem z Tobą w rozmowie, podczas gdy zapytanie wyświetla się na żywo w aplikacji webowej DataTug.",
          "note": "Wymaga zakładek kreatora zapytań i interaktywnych narzędzi do edycji. Lokalny serwer MCP udostępnia odkrywanie schematu i zapisane zapytania SQL; nie implementuje tego kontraktu UI."
        }
      }
    },
    "source": {
      "id": "skills-source",
      "title": "Przeczytaj źródło",
      "plugin": "Wtyczka na GitHubie",
      "marketplace": "Marketplace na GitHubie"
    }
  },
  "commands": {
    "id": "commands",
    "meta": {
      "title": "Polecenia CLI, które Twój agent może uruchomić | DataTug.ai",
      "description": "Porównaj dwie bazy danych, wykonaj kopię zapasową i przenieś tabele bez kolumn dat (już dziś), uruchom zapytanie i odczytaj schemat: polecenia CLI DataTug, które agent AI może uruchomić już dziś, z wyjściem JSON tam, gdzie istnieje, oraz uczciwą informacją, które mają umiejętność."
    },
    "back": "Trzy sposoby używania DataTug z AI",
    "eyebrow": "Polecenia CLI",
    "title": "Polecenia, które Twój agent może uruchomić",
    "accent": "z umiejętnością lub bez.",
    "lede": "Agent programistyczny AI może uruchomić dowolne polecenie datatug w powłoce. Oto te warte poznania: każde zostało uruchomione na publicznych danych przykładowych i każde ma rzeczywiste wyjście na datatug.io.",
    "list": {
      "id": "commands-list",
      "title": "Cztery rzeczy",
      "accent": "o które proszą agenci.",
      "lede": "Co robi każde polecenie, jak agent odczytuje wynik i czy wtyczka ma dla niego dziś umiejętność.",
      "label": "Polecenia",
      "skillYes": "Ma umiejętność",
      "skillNo": "Brak umiejętności",
      "skillPart": "Scan ma umiejętność; show nie ma",
      "read": "Przeczytaj stronę z rzeczywistym wyjściem",
      "items": {
        "compare": {
          "title": "Porównaj dwie bazy danych",
          "text": "Odczytuje schemat i każdy wiersz dwóch kopii bazy danych i raportuje, co zostało dodane, usunięte lub zmienione.",
          "agent": "Dodaj `--json`: jeden dokument z podsumowaniem, zmianami schematu i zapisem każdej różnicy. Kod wyjścia to 0 nawet gdy bazy danych się różnią, więc agent czyta podsumowanie, aby zdecydować."
        },
        "copy": {
          "title": "Kopia zapasowa, przywracanie i przenoszenie tabel bez kolumn dat",
          "text": "Kopiuje tabele między bazami danych lub eksportuje bazę danych do zwykłych plików, które należą do Git. Porównaj wynik ze źródłem, aby to udowodnić.",
          "agent": "Te polecenia wypisują postęp i błędy na stderr i nie mają dziś `--json`. Zakończ `datatug compare --json`, aby uzyskać werdykt, który agent może odczytać. Daty i klucze obce mają znane ograniczenia, wymienione na stronie."
        },
        "queryRun": {
          "title": "Uruchom zapytanie, otrzymaj wiersze",
          "text": "Uruchamia zapytanie względem adresu URL bazy danych i wypisuje wiersze jako JSON, JSONL, CSV lub YAML na stdout. Zasady dostępu mają zastosowanie, chyba że zostaną wyłączone.",
          "agent": "Użyj `--format json` i czytaj stdout. Zastosowane zasady są raportowane na stderr, więc agent widzi, co zostało wstrzymane."
        },
        "scanShow": {
          "title": "Odczytaj strukturę bazy danych",
          "text": "Skanuje bazę danych do projektu DataTug, a następnie wypisuje jej schematy, tabele, kolumny i klucze główne.",
          "agent": "`datatug show --format json` wypisuje tę samą listę jako jeden dokument JSON; forma tekstowa jest stabilna, więc dwa uruchomienia można porównać."
        }
      }
    },
    "json": {
      "id": "commands-json",
      "title": "Co agent odczytuje",
      "accent": "z compare.",
      "lede": "JSON z uruchomienia compare na datatug.io: dwie kopie Northwind, a w prawej zmieniono dwie ceny, dodano kategorię, usunięto spedytora i dodano kolumnę. Poniżej pokazano jednego spedytora.",
      "command": "Polecenie",
      "output": "Wyjście"
    },
    "gap": {
      "id": "commands-gap",
      "title": "Gdzie kończy się wtyczka.",
      "accent": "Na razie.",
      "lede": "Wtyczka ma umiejętności dla install, init, projects, scan, validate i serve. Compare, copy i export, query run oraz show nie mają umiejętności, więc agent uruchamia je w powłoce. Umiejętność dla każdego z nich to kontynuacja, a nie coś, na czym można dziś polegać.",
      "link": "Zobacz każdą umiejętność i jej status"
    },
    "checked": "Uruchomiono z datatug {version} w dniu {date}, wyłącznie na publicznych danych przykładowych. Twierdzenia o innych bazach danych, szybkości i skali nie są tutaj formułowane."
  },
  "meaning": {
    "id": "meaning",
    "title": "Nadaj AI znaczenie,",
    "accent": "nie tylko schemat.",
    "lede": "Schemat mówi, że BillingCountry jest tekstem. Znaczenie mówi, że to kraj, który inne systemy znają jako IE lub IRL, i jak pewni jesteśmy każdego faktu. To zadanie MeaningGraph. Połączenie go z DataTug jest planowane.",
    "points": [
      {
        "title": "Wiedza ma źródło",
        "text": "Każdy fakt mówi, czy pochodzi ze schematu, od osoby, z danych czy z modelu."
      },
      {
        "title": "Działa w obie strony",
        "text": "DataTug odczyta MeaningGraph, zanim zapyta model, i zapisze z powrotem to, co potwierdzisz."
      },
      {
        "title": "Znaczenie przekracza systemy",
        "text": "Ten sam kraj może być nazwą, aliasem, kodem ISO. Znaczenie jest tym, co je łączy."
      }
    ],
    "frameTitle": "Jedna wartość śledzona w trzech źródłach",
    "badge": "Prawdziwe wartości, widok pojęcia",
    "pickLabel": "Śledź tę wartość",
    "pickHelp": "Wybierz kraj tak, jak przechowuje go Chinook.",
    "graphLabel": "Jak jedna wartość łączy się między źródłami",
    "nodeHint": "Wybierz węzeł, aby zobaczyć jego dowody.",
    "evidenceTitle": "Dowody",
    "conceptTag": "Pojęcie",
    "note": "jedna wartość, trzy źródła",
    "nodes": {
      "source": {
        "kind": "Wartość Chinook",
        "sub": "Invoice.BillingCountry"
      },
      "meaning": {
        "kind": "Znaczenie",
        "sub": "czym jest ta wartość"
      },
      "alias": {
        "kind": "Wiersz aliasu",
        "sub": "country_aliases"
      },
      "iso": {
        "kind": "Kody ISO 3166",
        "sub": "countries"
      },
      "worldbank": {
        "kind": "Bank Światowy",
        "sub": "population_wb"
      }
    },
    "edges": {
      "means": "oznacza",
      "resolvesVia": "przez",
      "hasCodes": "kody",
      "joinsOn": "łączy po"
    },
    "evidence": {
      "storedAsText": "Przechowywane jako tekst w Chinook: wartością jest nazwa \"{name}\", a nie kod.",
      "distinct": "Różne kraje rozliczeniowe w Chinook: {total}. Każdy ma wiersz aliasu.",
      "conceptMeaning": "W MeaningGraph to pole zostałoby zadeklarowane jako Geo.Country. Taki rekord jeszcze nie istnieje: ten węzeł jest pojęciem.",
      "aliasExact": "Alias \"{name}\" jest równy nazwie kraju ISO i mapuje na klucz {key}. Takich aliasów: {exact} z {total}.",
      "aliasManual": "Alias \"{name}\" został dopasowany ręcznie do \"{iso}\" (klucz {key}), ponieważ nazwy się różnią. Aliasów wymagających tego: {manual} z {total}.",
      "isoStandard": "Kody {iso2} i {iso3}, z rekordu ISO 3166 o kluczu {key}.",
      "seriesDeclared": "Seria Banku Światowego SP.POP.TOTL, całkowita populacja, {year}.",
      "joinedOnKey": "Połączono po kluczu kraju {key}, co daje populację {pop} mln."
    },
    "populationLine": "Populacja {pop} mln",
    "status": "Wartości, tabela aliasów i dane o populacji pochodzą z rzeczywistego uruchomienia. Węzeł znaczenia Geo.Country jest pojęciem: integracja z MeaningGraph jest planowana."
  },
  "learn": {
    "id": "learn",
    "title": "Uczy się podczas Twojej pracy,",
    "accent": "i sprawdza, zanim uwierzy.",
    "lede": "Zapytania, złączenia i sposób nawigacji pozostawiają dowody. Idea: DataTug zamienia powtarzające się dowody w wiedzę, którą możesz potwierdzić, a następnie wykorzystuje ją ponownie, nie pytając modelu kolejny raz.",
    "frameTitle": "Relacja, którą DataTug zauważył",
    "badge": "Pojęcie",
    "evidence": [
      "Używane jako kraj w każdym zapisanym zapytaniu, które go dotyczy",
      "Wartości sprawdzone względem listy referencyjnej. Dopasowania: {n} z {n}",
      "Jeszcze niepotwierdzone przez nikogo"
    ],
    "confirm": "Potwierdź dla zespołu",
    "reset": "Cofnij",
    "confirmedLine": "Potwierdzone przez Ciebie. Następne śledztwo sprawdzi to zamiast pytać model.",
    "cycleTitle": "Wnioskuj raz. Weryfikuj. Zapamiętaj. Wykorzystaj ponownie.",
    "cycle": [
      {
        "name": "Wnioskuj",
        "text": "Wzorzec lub model proponuje, co coś znaczy."
      },
      {
        "name": "Weryfikuj",
        "text": "DataTug sprawdza propozycję względem rzeczywistych danych."
      },
      {
        "name": "Zapamiętaj",
        "text": "To, co się utrzymuje, jest zapisywane wraz z dowodami w projekcie."
      },
      {
        "name": "Wykorzystaj ponownie",
        "text": "Następne śledztwo zaczyna się od tego, co już wiadomo."
      }
    ],
    "compoundTitle": "Każde śledztwo czyni następne mądrzejszym.",
    "compoundLede": "Docelowy projekt dla pytania zadawanego wielokrotnie:",
    "compound": [
      {
        "when": "Za pierwszym razem",
        "text": "Model pomaga planować. Osoba potwierdza mapowanie.",
        "cost": "Wywołania modelu: kilka"
      },
      {
        "when": "Za drugim razem",
        "text": "Mapowanie jest wyszukiwane. Brak modelu dla tego kroku.",
        "cost": "Wywołania modelu: mniej"
      },
      {
        "when": "Znana ścieżka",
        "text": "Każdy krok jest znany. Tak właśnie wygląda już rzeczywiste uruchomienie demonstracyjne.",
        "cost": "Wywołania modelu: brak"
      }
    ],
    "status": "Uczenie się z Twojej pracy to idea, którą testujemy. Pętla jest celem projektowym, a nie wdrożonym zachowaniem."
  },
  "decide": {
    "id": "decide",
    "title": "Nie każdy krok",
    "accent": "wymaga dużego modelu.",
    "lede": "DataTug jest zaprojektowany tak, aby najpierw sięgać po najlżejszy niezawodny mechanizm i mówić, którego użył: tego, co już wiadomo, potem małego modelu decyzyjnego, następnie dużego modelu, a na końcu Ciebie.",
    "rungs": [
      {
        "name": "Wiedza deterministyczna",
        "when": "gdy wiemy",
        "text": "Schemat, potwierdzone znaczenia, dane referencyjne, zapisane zapytania. Za darmo, natychmiast, powtarzalnie."
      },
      {
        "name": "Lekki model decyzyjny",
        "when": "gdy możemy",
        "text": "Jev, model decyzyjny od TypeSafe AI, szereguje kandydujące tabele, pola i ścieżki złączeń. Schemat następnie weryfikuje wybór."
      },
      {
        "name": "Generatywna AI",
        "when": "gdy jej potrzebujemy",
        "text": "Nowe pytania, plany, których nikt wcześniej nie widział, wyjaśnienia w prostym języku."
      },
      {
        "name": "Człowiek",
        "when": "gdy potwierdzenie ma znaczenie",
        "text": "Potwierdzasz to, co odtąd będzie uznawane za zaufane."
      }
    ],
    "exampleTitle": "Które tabele są istotne dla tego pytania?",
    "exampleBadge": "Koncepcja",
    "exampleNote": "Uszeregowane przez Jev, model decyzyjny od TypeSafe AI. Wybrana tabela jest następnie weryfikowana względem schematu.",
    "exampleChosen": "Wybrano"
  },
  "provenance": {
    "id": "provenance",
    "title": "Ludzie i AI",
    "accent": "wspólnie budują zrozumienie.",
    "lede": "Nie każda wiedza zasługuje na takie samo zaufanie. DataTug jest zaprojektowany tak, aby różnicę było widać przy każdym twierdzeniu, dzięki czemu możesz odróżnić to, co zadeklarowane, od tego, co zgadywane.",
    "legendLabel": "Klasy pochodzenia",
    "exampleBadge": "Przykład",
    "exampleLines": [
      "Zaobserwowano w powtarzanych zapytaniach",
      "Wartości zweryfikowane względem danych",
      "Potwierdzone przez zespół"
    ],
    "exampleCaption": "Wtedy ponowne użycie nie wymaga wywołania modelu."
  },
  "investigate": {
    "id": "investigate",
    "title": "Badaj,",
    "accent": "nie tylko generuj SQL.",
    "lede": "Zapytanie to jeden ruch w śledztwie. DataTug jest zbudowany wokół całości: pytania, drogi, którą przeszedłeś, dowodów i tego, czego się po drodze nauczyłeś.",
    "lanesLabel": "Trzy sposoby pracy z danymi",
    "lanes": [
      {
        "name": "Klient bazy danych",
        "flow": [
          "Ty",
          "SQL",
          "Baza danych"
        ]
      },
      {
        "name": "Klient bazy danych z AI",
        "flow": [
          "Ty lub agent",
          "Wygenerowany SQL",
          "Baza danych"
        ]
      },
      {
        "name": "DataTug",
        "flow": [
          "Ty + AI",
          "Śledztwo",
          "Znaczenie",
          "Połączone dane",
          "Dowody",
          "Wiedza wielokrotnego użytku"
        ]
      }
    ],
    "waysTitle": "Sposoby wejścia",
    "ways": [
      "Język naturalny",
      "SQL",
      "TugQL",
      "Nawigacja",
      "Siatki",
      "Wykresy",
      "CLI",
      "TUI",
      "Agenci"
    ],
    "waysText": "Uzupełniają się nawzajem. Użyj tego, co najszybsze dla następnego kroku, niezależnie od tego, czy piszesz SQL.",
    "differsTitle": "Co jest inne",
    "differs": {
      "meaning": {
        "title": "Agent widzi znaczenie",
        "text": "Nie tylko nazwy tabel i kolumn, ale to, co one oznaczają."
      },
      "sources": {
        "title": "Działa między źródłami",
        "text": "Połącz bazę danych z zewnętrznym zbiorem danych w jednym zapytaniu."
      },
      "memory": {
        "title": "Pamięta między sesjami",
        "text": "To, co potwierdziłeś, jest tam następnym razem, wraz z dowodami."
      },
      "session": {
        "title": "Jedna sesja, trzy interfejsy",
        "text": "Web, terminal UI i CLI działają na tej samej sesji."
      }
    }
  },
  "data": {
    "id": "data",
    "title": "Nie każ AI zgadywać",
    "accent": "tego, co może sprawdzić.",
    "lede": "Chinook mówi \"USA\", dane o populacji mówią \"us\", a ISO nazywa ten sam kraj USA i \"United States\". To fakt do sprawdzenia, a nie coś, co model ma wypracowywać od nowa przy każdym pytaniu. Więc trzymaj to jako tabelę: zapisaną raz, wersjonowaną, przeglądaną jak kod.",
    "mapTitle": "Dane referencyjne: country_aliases",
    "mapBadge": "Prawdziwe dane demo",
    "mapColumns": [
      "alias",
      "kraj",
      "sposób dopasowania"
    ],
    "matchExact": "równa się nazwie ISO",
    "matchManual": "dopasowane ręcznie",
    "mapCaption": "Trzy nazwy, które wymagały człowieka, i jedna, która nie. Mapowanie jest danymi pierwszej klasy, a nie czymś, co model wnioskuje od nowa przy każdym pytaniu.",
    "fileTitle": "Ten sam wiersz, jako plik w Git",
    "fileBadge": "Prawdziwy plik",
    "note": "do przeglądu w pull requeście",
    "kindsTitle": "Cztery rodzaje trwałych danych śledztwa",
    "kinds": [
      {
        "name": "Dane referencyjne",
        "text": "Kraje, waluty, wewnętrzne identyfikatory i standardy, mapowania statusów, tabele wyszukiwania."
      },
      {
        "name": "Migawki",
        "text": "Kopie z danego momentu na potrzeby incydentów, niepowodzeń testów, prób migracji i danych regresyjnych."
      },
      {
        "name": "Dane z pamięci podręcznej",
        "text": "Dane zewnętrzne lub kosztowne, przechowywane, aby pobierać je raz, a nie przy każdym uruchomieniu."
      },
      {
        "name": "Dane sesji",
        "text": "Wybrane rekordy, podejrzane transakcje, pośrednie złączenia i tymczasowe mapowania."
      }
    ],
    "homesTitle": "Gdzie mieszkają",
    "homes": {
      "ingitdb": {
        "text": "inGitDB działa już dziś: czytelne dla człowieka pliki w Git, które można rozgałęziać, przeglądać w pull requeście i odtwarzać w CI. Zarządzanie danymi projektu w ten sposób z poziomu DataTug jest planowane."
      },
      "ovdb": {
        "text": "OVDB i jego publiczny Directory działają już dziś, zapewniając wspólny sposób odkrywania i opisywania bardzo różnych źródeł baz danych. Automatyczne odkrywanie źródeł w DataTug przez Directory jest planowane."
      }
    }
  },
  "interfaces": {
    "id": "interfaces",
    "title": "Jedna inteligencja,",
    "accent": "wiele interfejsów.",
    "lede": "Sesja należy do DataTug, a nie do interfejsu. Zacznij w terminalu, otwórz siatkę w przeglądarce i wróć z tym samym kontekstem. Albo odwrotnie.",
    "termTitle": "Terminal",
    "webTitle": "DataTug.app",
    "illustrative": "Poglądowe",
    "term": {
      "session": "Sesja",
      "synced": "zsynchronizowana",
      "done": "Połączono Chinook z danymi o populacji Banku Światowego.",
      "open": "o  otwórz siatkę w przeglądarce"
    },
    "web": {
      "session": "Sesja",
      "resumed": "Kontynuacja z terminala",
      "back": "Wróć do terminala w dowolnym momencie; to ta sama sesja."
    },
    "note": "ta sama sesja, oba miejsca",
    "channelsTitle": "Skrypty i widoki osadzone",
    "channels": {
      "cli": {
        "name": "CLI",
        "text": "Jednorazowe polecenia do potoków i skryptów, z wbudowanym zarządzanym AI."
      },
      "embeds": {
        "name": "Osadzenia",
        "text": "Umieść działającą siatkę lub wykres na dowolnej stronie."
      }
    },
    "modelsTitle": "Twój model albo nasz.",
    "modelsText": "DataTug AI nie jest przywiązany do jednego dostawcy.",
    "models": {
      "byok": {
        "name": "Wnieś własny klucz",
        "text": "Użyj własnego klucza API u dostawcy, któremu już ufasz, w przeglądarce lub CLI."
      },
      "managed": {
        "name": "Zarządzane AI",
        "text": "AI zarządzane przez DataTug bez konfigurowania klucza: w CLI i aplikacji webowej. Twoje prompty, schemat i tekst zapytania trafiają do chmury. Wartości wierszy nie."
      }
    }
  },
  "bubbles": {
    "id": "bubbles",
    "title": "Gdy odpowiedź wymaga czegoś więcej niż tekstu,",
    "accent": "wywołaj Bubble.",
    "lede": "Bubble to niewielka interaktywna powierzchnia, taka jak siatka, wykres lub inspektor, która pojawia się w rozmowie i łączy się z innymi, tworząc bogatsze narzędzia. UIBubbles to otwarty standard dla nich.",
    "frameTitle": "Czat z Bubble",
    "badge": "Koncepcja",
    "user1": "Pokaż najważniejsze kraje jako siatkę.",
    "user2": "Przedstaw to na wykresie.",
    "user3": "Dlaczego {name} mapuje się na {iso3}?",
    "ai1": "Oto kraje posortowane według sprzedaży na milion mieszkańców.",
    "ai2": "Przedstawiono na wykresie i powiązano z siatką.",
    "ai3": "Oto dowody dla tego mapowania.",
    "pop": "Wywołaj Bubble",
    "bubbleNames": {
      "grid": "Siatka",
      "chart": "Wykres",
      "inspector": "Inspektor"
    },
    "gridHead": [
      "Kraj",
      "Na milion"
    ],
    "inspectorLines": [
      "Zmapowano z \"{name}\" poprzez dane referencyjne projektu",
      "Sprawdzone nazwy: {n}. Rozwiązano: {n}."
    ],
    "note": "To ręcznie zbudowana koncepcja doświadczenia. Środowisko uruchomieniowe Bubble jest planowane.",
    "link": "O UIBubbles"
  },
  "lifecycle": {
    "id": "lifecycle",
    "title": "Wiedza nie powinna się resetować",
    "accent": "na żadnym etapie rozwoju.",
    "lede": "To, czego jeden etap dowie się o danych, powinno być dostępne dla następnego. Celem DataTug i MeaningGraph jest przenoszenie tej wiedzy od pierwszego pomysłu aż po codzienne wsparcie.",
    "stagesLabel": "Etapy rozwoju oprogramowania",
    "stages": [
      {
        "name": "Wizja",
        "text": "Odkrywaj dane i wiedzę dziedzinową, które już istnieją."
      },
      {
        "name": "Projekt",
        "text": "Definiuj encje, znaczenia, identyfikatory, relacje i mapowania."
      },
      {
        "name": "Rozwój",
        "text": "Deweloperzy i agenci korzystają z tego, co wiadomo, i przekazują odkrycia z powrotem."
      },
      {
        "name": "Test",
        "text": "Badaj awarie, porównuj środowiska, zachowuj napotkane przypadki brzegowe."
      },
      {
        "name": "Eksploatacja",
        "text": "Wsparcie i agenci badają rzeczywiste zachowanie z całą dotychczasową wiedzą."
      }
    ],
    "incidentTitle": "Incydent to stan, a nie szósty etap.",
    "incidentText": "Może wystąpić podczas rozwoju, testów, na stagingu lub na produkcji. Wczesny incydent to dar: pokazuje problem, zanim zrobią to klienci, gdy naprawa jest jeszcze tania.",
    "incidentMark": "Możliwy incydent",
    "incidentFlow": "Każdy z nich rozpoczyna ukierunkowane dochodzenie, a to, czego uczy, wpływa z powrotem na przyszłą pracę.",
    "saying": "Najlepszy incydent produkcyjny to ten, który został już wychwycony w testach."
  },
  "incidentius": {
    "id": "incidentius",
    "title": "Presja ujawnia prawdę.",
    "accent": "Zachowaj ją.",
    "quote": "Incydenty to momenty wysokiej presji, w których wychodzą na jaw ważne prawdy o systemach i danych. Zachowaj te prawdy, zamiast tracić je, gdy incydent się kończy.",
    "roles": [
      {
        "name": "DataTug",
        "text": "Pomaga prowadzić dochodzenie, gdy incydent trwa."
      },
      {
        "name": "MeaningGraph",
        "text": "Zachowuje to, co ustalono: znaczenia, relacje i wiedzę diagnostyczną."
      },
      {
        "name": "Incidentius",
        "text": "Przechowuje sam incydent: zdarzenie, kontekst i reakcję."
      }
    ],
    "reuse": "Idea: odkrycia zachowują powiązanie z incydentem, który ich nauczył, i wracają w przyszłych incydentach, podczas developmentu, w testach regresyjnych i w profilaktyce.",
    "cta": "Odwiedź Incidentius.com"
  },
  "safety": {
    "id": "safety",
    "title": "Kontrola",
    "accent": "przede wszystkim.",
    "lede": "Kierowanie AI na dane produkcyjne powinno być bezpieczne z założenia. To dokładnie to, co obowiązuje dziś i co wciąż przed nami, twierdzenie po twierdzeniu.",
    "listLabel": "Możliwości bezpieczeństwa i ich status",
    "items": {
      "local-execution": "Uruchamiaj DataTug na własnej maszynie, obok swoich danych: zapytania wykonują się lokalnie. W przypadku zarządzanego AI Twoje prompty, schemat i treść zapytania trafiają do chmury. Wartości wierszy nie.",
      "access-policies": "Ogranicz to, co rola może odczytywać, przez zapisane zapytania egzekwowane politykami, dziś w źródłach SQLite i inGitDB. Gdy nie ustawiono żadnej polityki, dostęp jest nieograniczony, a terminalowa przeglądarka bazy danych jeszcze nie stosuje polityk.",
      "readonly-connections": "Połącz się ze źródłem w trybie tylko do odczytu, aby dochodzenie nie mogło go zmienić.",
      "approval-gates": "Zatwierdź krok dochodzenia przed jego uruchomieniem, zamiast ufać całemu planowi naraz.",
      "meaning-masking": "Maskuj wrażliwe wartości po stronie serwera, kierując się znaczeniem pola, a nie jego nazwą.",
      "model-data-controls": "Decyduj, co trafia do zewnętrznego modelu, aż do poziomu pola.",
      "audit-trail": "Ścieżka audytu, która jest tym samym zapisem co pochodzenie: kto lub co to zrobił i na podstawie jakich dowodów."
    }
  },
  "ecosystem": {
    "id": "ecosystem",
    "title": "Jak elementy",
    "accent": "do siebie pasują.",
    "lede": "Poznałeś je po kolei powyżej. Każdy ma jedno zadanie i żaden z nich nie jest wymagany na start.",
    "youAreHere": "Obszar roboczy",
    "visit": "Odwiedź {name}"
  },
  "fit": {
    "id": "fit",
    "title": "Dla kogo to jest już dziś,",
    "accent": "a kto powinien jeszcze poczekać.",
    "lede": "DataTug jest na wczesnym etapie. Oto komu już dobrze służy, a kto powinien poczekać.",
    "bestTitle": "Najlepszy wybór na dziś",
    "best": [
      "Analizujesz dane, które znajdują się w więcej niż jednym miejscu.",
      "Przełączasz się między terminalem a przeglądarką i chcesz mieć tę samą sesję w obu.",
      "Chcesz użyć własnego klucza do modelu lub skorzystać z zarządzanej AI w CLI albo przeglądarce.",
      "Lubisz narzędzia, które możesz przejrzeć, oskryptować i uruchomić samodzielnie.",
      "Wolisz wspólnie z nami kształtować znaczenie i pochodzenie danych, niż na nie czekać."
    ],
    "notDemo": {
      "live": "Potrzebujesz zachować i udostępnić analizę w aplikacji już dziś. Zachowywanie analiz i klonowanie projektu demo są planowane.",
      "preview": "Potrzebujesz ścieżki dowodowej krok po kroku w aplikacji już dziś. Jest w opracowaniu; ta strona pokazuje prototyp."
    },
    "notTitle": "Jeszcze nie najlepszy wybór",
    "not": [
      "Potrzebujesz AI, które już wie, co oznaczają Twoje pola. Integracja z MeaningGraph jest planowana.",
      "Potrzebujesz kreatora dashboardów dla wielu zespołów. DataTug służy do analizy, to nie pakiet BI.",
      "Chcesz konfiguracji każdego agenta jednym kliknięciem. Lokalny serwer MCP wymaga działającego demona DataTug i konfiguracji klienta stdio.",
      "Potrzebujesz maskowania po stronie serwera i bramek zatwierdzania dla danych produkcyjnych. Oba rozwiązania są planowane."
    ]
  },
  "status": {
    "id": "status",
    "title": "Co działa dziś,",
    "accent": "a co jest jeszcze przed nami.",
    "lede": "Ta lista śledzi status możliwości DataTug. Dostępność projektów ekosystemu opisano osobno.",
    "legendTitle": "Co oznaczają etykiety",
    "legend": {
      "available": "Wdrożone. Możesz używać już dziś.",
      "preview": "Działa od początku do końca, ale jeszcze nie wszędzie.",
      "in-development": "W trakcie budowy. Nie planuj na tym na razie.",
      "planned": "Zaprojektowane i zaplanowane, nie rozpoczęte.",
      "exploring": "Pomysł, który testujemy. Może się zmienić lub zostać porzucony."
    }
  },
  "install": {
    "copy": "Skopiuj instrukcję instalacji",
    "copiedButton": "Skopiowano",
    "copied": "Skopiowano. Wklej to swojemu agentowi AI.",
    "failed": "Przeglądarka nie pozwoliła na kopiowanie. Zdanie poniżej jest zaznaczone: skopiuj je przez Ctrl+C lub Cmd+C.",
    "fallback": "Wklej to swojemu agentowi AI:",
    "copiesHint": "Kopiuje instrukcje dla Twojego agenta AI.",
    "prompt": {
      "skills": "Przeczytaj {url} i postępuj zgodnie z tą instrukcją, aby skonfigurować dla mnie DataTug. Zapytaj mnie, zanim cokolwiek zainstalujesz lub zmienisz jakiekolwiek ustawienia.",
      "perimeter": "Przeczytaj {url} i postępuj zgodnie z tą instrukcją, aby skonfigurować dla mnie DataTug Perimeter. Zapytaj mnie, zanim cokolwiek zainstalujesz lub zmienisz jakiekolwiek ustawienia."
    },
    "read": "Przeczytaj przewodnik, który dostaje Twój agent",
    "works": "Przetestowane z Claude Code i DeepSeek Harness; działa z każdym agentem, który potrafi czytać strony internetowe. Przewodnik każe agentowi pytać przed każdą zmianą i nigdy nie prosić o hasła do baz danych."
  },
  "problems": {
    "id": "ai-problems",
    "title": "Trzy problemy,",
    "accent": "na które natrafia każdy zespół z agentami AI.",
    "lede": "DataTug odpowiada na każdy z nich inną częścią tej samej platformy. Razem są silniejsze.",
    "label": "Trzy problemy agentów AI z danymi",
    "items": {
      "access": {
        "kicker": "Niekontrolowany dostęp",
        "title": "Agent z hasłem do Twojej bazy może zrobić wszystko.",
        "text": "Perimeter powstaje, by postawić granicę między agentem a danymi: dostęp ograniczony do tego, czego potrzebuje zadanie, zamaskowane wrażliwe pola i zmiany dopiero po Twoim zatwierdzeniu.",
        "link": "Jak działa Perimeter",
        "artAlt": "Namalowany falochron portowy: holownik przepływa przez jedną otwartą bramę, a pozostałe kanały są zagrodzone bojami."
      },
      "meaning": {
        "kicker": "Brak zrozumienia",
        "title": "Agenci nie wiedzą, co znaczą Twoje dane.",
        "text": "MeaningGraph jest budowany, aby zapisywać, co znaczą tabele i kolumny oraz jak się łączą. Umiejętności DataTug już teraz uczą agenta poleceń, które odczytują Twoje dane.",
        "link": "Jak działa znaczenie",
        "artAlt": "Nawigator studiuje mapę morską, na której wyspy łączą cienkie niebieskie nici."
      },
      "investigate": {
        "kicker": "Zgubione badania",
        "title": "Agenci mają trudność ze śledzeniem sprawy przez kilka systemów.",
        "text": "Detective jest budowany, aby prowadzić akta sprawy: prześledzone rekordy, wykonane zapytania i to, co znaleziono, aby Ty i agent pracowali na tych samych dowodach. Umiejętności dają agentowi polecenia.",
        "link": "Jak działają badania",
        "artAlt": "O zmierzchu reflektor holownika wyłapuje jeden stos kontenerów spośród wielu na nabrzeżu."
      }
    },
    "meetTitle": "Gdzie się spotykają",
    "meet": [
      "Perimeter decyduje, co może odczytać każda umiejętność i każdy krok badania.",
      "MeaningGraph podpowiada Detective, jak łączą się rekordy w różnych systemach.",
      "Umiejętności to droga, którą Twój agent dociera do całej trójki."
    ]
  },
  "perimeterPage": {
    "meta": {
      "title": "DataTug Perimeter: kontrolowany dostęp agentów AI do danych | DataTug.ai",
      "description": "DataTug Perimeter powstaje, by dawać agentom AI ograniczony dostęp do danych, maskować wrażliwe pola, zanim dotrą do agenta, i wykonywać zmiany dopiero po Twoim zatwierdzeniu. Co działa dziś i jak zacząć."
    },
    "eyebrow": "DataTug Perimeter",
    "title": "Ustaw perymetr",
    "accent": "dla swoich agentów AI.",
    "lede": "Pozwól agentowi pracować z Twoimi bazami danych, nie oddając mu kluczy. Perimeter powstaje, by decydować, co agent może czytać, ukrywać to, czego widzieć nie powinien, i pytać Cię, zanim cokolwiek się zmieni.",
    "cta": "Ustaw perymetr dla swoich agentów",
    "skillsLink": "Chcesz tylko umiejętności? Zobacz stronę umiejętności",
    "pillars": {
      "id": "perimeter-pillars",
      "title": "Trzy mechanizmy kontroli",
      "accent": "między agentem a Twoimi danymi.",
      "lede": "Każdy mówi, co działa dziś, a co jest jeszcze przed nami.",
      "items": {
        "access": {
          "title": "Kontroluj dostęp",
          "text": "Decyduj, które bazy, tabele, wiersze i pola agent może czytać. Dziś: domyślnie tylko do odczytu oraz polityki dostępu w plikach lokalnych, które `datatug query run` stosuje, zanim odczyta choćby jeden wiersz; polityka może zabronić wszystkiego, na co jej reguły nie pozwalają.",
          "artAlt": "Namalowany falochron portowy: holownik przepływa przez jedną otwartą bramę, a pozostałe kanały są zagrodzone bojami."
        },
        "mask": {
          "title": "Maskuj wrażliwe pola",
          "text": "E-maile, numery telefonów, tokeny i inne wrażliwe wartości mają być maskowane, zanim trafią do agenta, aby nigdy nie znalazły się w jego kontekście ani u dostawcy jego modelu. Dziś lokalna polityka może pomijać pola za pomocą listy dozwolonych pól.",
          "artAlt": "Kontenerowiec DATA jest holowany przez bramę portu, a część jego kontenerów przykryto brezentem."
        },
        "approve": {
          "title": "Zatwierdzaj zmiany",
          "text": "Agent będzie prosił o jedną konkretną zmianę, z uzasadnieniem i limitem czasu. Ty ją zatwierdzasz i wykonuje się tylko ta operacja. Dziś agenci nie mogą zapisywać danych przez DataTug.",
          "artAlt": "Portowa wieża sygnałowa pokazuje jedno zielone światło, gdy holownik przekracza linię boi."
        }
      }
    },
    "story": {
      "id": "perimeter-story",
      "label": "Scenariusz poglądowy",
      "title": "Klient nie może się zalogować.",
      "accent": "Jak agent to naprawi w granicach perymetru.",
      "lede": "Przykład kierunku, w którym zmierza Perimeter, a nie zapis prawdziwego przebiegu. Maskowanie, ograniczone zatwierdzanie i zapis audytu są planowane.",
      "stepsLabel": "Scenariusz krok po kroku",
      "artAlt": "W nocy holownik stoi przy małym biurze na molo z jednym oświetlonym oknem i otwartym dziennikiem pokładowym na relingu.",
      "steps": {
        "ask": {
          "title": "Prosisz agenta",
          "text": "Klient 4182 mówi, że nie może się zalogować. Dowiedz się dlaczego."
        },
        "read": {
          "title": "Czyta w swoim zakresie",
          "text": "Może czytać tabelę kont, i to tylko wiersz tego klienta."
        },
        "mask": {
          "title": "Wrażliwe wartości docierają zamaskowane",
          "text": "Widzi, że konto zostało zablokowane po pięciu nieudanych próbach. E-mail i numer telefonu docierają do niego zamaskowane."
        },
        "request": {
          "title": "Prosi o jedną zmianę",
          "text": "Odblokuj konto 4182: jeden wiersz, jedno pole, na 15 minut, z uzasadnieniem."
        },
        "approve": {
          "title": "Zatwierdzasz",
          "text": "Widzisz dokładnie, co się zmieni i dlaczego, i zatwierdzasz."
        },
        "run": {
          "title": "Wykonuje się tylko ta operacja",
          "text": "Odblokowanie zostaje wykonane. Wszystko inne, co agent spróbuje zrobić, jest odrzucane."
        },
        "audit": {
          "title": "Jest to w zapisie",
          "text": "Kto poprosił, kto zatwierdził, co się wykonało i kiedy, w jednym zapisie audytu."
        }
      }
    },
    "trust": {
      "id": "perimeter-trust",
      "title": "Co Perimeter może obiecać,",
      "accent": "a czego nie.",
      "items": {
        "local": {
          "title": "Lokalny DataTug to nie AI offline",
          "text": "DataTug działa na Twoim komputerze, obok danych. Model Twojego agenta niekoniecznie: to, co agent odczyta, trafia do dostawcy jego modelu, chyba że używasz modelu lokalnego."
        },
        "before": {
          "title": "Maskowanie musi nastąpić przed agentem",
          "text": "Gdy wartość trafi do kontekstu agenta, nic jej stamtąd nie cofnie. Dlatego Perimeter jest projektowany tak, by maskować po drodze do agenta, a nie po fakcie."
        },
        "bypass": {
          "title": "Działa tylko wtedy, gdy agent nie może go obejść",
          "text": "Jeśli agent ma też hasło do bazy, ciąg połączenia w swoim środowisku albo inną drogę do danych, Perimeter go nie powstrzyma. Daj agentowi DataTug, a nie swoje dane uwierzytelniające."
        },
        "today": {
          "title": "Co działa dziś",
          "text": "Domyślnie dostęp tylko do odczytu, lista dozwolonych tabel do odczytu co do nazwy i lokalne polityki dostępu, które stosuje samo CLI. Te polityki utrzymują uczciwego agenta w granicach, ale nie są barierą dla agenta, który może uruchamiać inne polecenia."
        }
      },
      "docs": "Polityki dostępu w dokumentacji",
      "mcpDocs": "Lokalny MCP: konfiguracja i prywatność"
    },
    "closing": {
      "title": "Zacznij od jednej bazy.",
      "accent": "Klucze zostaw przy sobie.",
      "text": "Twój agent skonfiguruje CLI i umiejętności DataTug, wyjaśni, co Perimeter potrafi dziś na Twoim komputerze, i zapyta przed każdą zmianą.",
      "pricing": "Zobacz plany i ceny"
    }
  },
  "start": {
    "id": "start",
    "title": "Zobacz najpierw.",
    "accent": "Zainstaluj, gdy się przekonasz.",
    "live": {
      "lede": "Demo nie wymaga konta ani instalacji. Zadaj pytanie, zobacz odpowiedź jako tabelę i wykres oraz otwórz kroki, które za nią stoją.",
      "ask": {
        "name": "Zapytaj",
        "text": "Uruchom pytanie w demo na żywo, bez rejestracji."
      }
    },
    "preview": {
      "lede": "Demo na żywo jest w opracowaniu. Dziś możesz przejść przez prototyp na tej stronie lub zainstalować CLI i samodzielnie uruchomić prawdziwe zapytanie.",
      "ask": {
        "name": "Zapytaj",
        "text": "Wkrótce: uruchom pytanie w demo na żywo, bez rejestracji. Dziś: prototyp na tej stronie."
      }
    },
    "install": "Zainstaluj CLI",
    "docs": "Przeczytaj dokumentację",
    "journeyTitle": "Co dalej",
    "journey": {
      "inspect": {
        "name": "Sprawdź",
        "text": "Otwórz dowolny krok analizy i zobacz wynik jako tabelę i wykres."
      },
      "keep": {
        "name": "Zachowaj",
        "text": "Zachowywanie analizy, klonowanie projektu demo i podłączanie własnych danych są planowane."
      }
    },
    "free": "CLI jest darmowy do użytku osobistego i biznesowego w ramach limitów planu Free.",
    "freeLink": "Zobacz cennik",
    "skills": "Umiejętności AI są open source (MIT).",
    "skillsLink": "Umiejętności na GitHubie"
  }
};
