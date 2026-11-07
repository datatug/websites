import type { KitStrings } from '../strings';

type Deep<T> = { [K in keyof T]?: T[K] extends object ? Deep<T[K]> : T[K] };

export const pl: Deep<KitStrings> = {
  "chrome": {
    "skipToContent": "Przejdź do treści",
    "primaryNav": "Nawigacja główna",
    "menuOpen": "Otwórz menu",
    "menuClose": "Zamknij menu",
    "themeToDark": "Przełącz na ciemny motyw",
    "themeToLight": "Przełącz na jasny motyw",
    "language": "Zmień język",
    "doors": {
      "io": "Platforma",
      "ai": "AI",
      "app": "Aplikacja",
      "docs": "Dokumentacja",
      "pricing": "Cennik"
    },
    "skills": "Skille",
    "perimeter": "Perimeter",
    "getStarted": "Zacznij"
  },
  "github": {
    "star": "Gwiazdka na GitHubie",
    "stars": "gwiazdek",
    "dismiss": "Odrzuć"
  },
  "footer": {
    "tagline": "Złożone dane. Spokojny interfejs.",
    "product": "DataTug",
    "ecosystem": "Ekosystem",
    "resources": "Zasoby",
    "legal": "Informacje prawne",
    "install": "Zainstaluj CLI",
    "docs": "Dokumentacja",
    "skills": "Wtyczka skilli",
    "github": "GitHub",
    "privacy": "Prywatność",
    "terms": "Regulamin",
    "note": "Stworzone ze starannością.",
    "languages": "Języki"
  },
  "analytics": {
    "label": "Wybór dotyczący analityki",
    "text": "Chcielibyśmy używać Google Analytics, aby mierzyć odwiedziny i wiedzieć, które strony pomagają. Pliki cookie są zapisywane tylko po wyrażeniu zgody.",
    "accept": "Akceptuję analitykę",
    "reject": "Odrzuć",
    "privacy": "Polityka prywatności",
    "choices": "Ustawienia analityki"
  },
  "status": {
    "available": "Dostępne",
    "preview": "Wersja zapoznawcza",
    "in-development": "W przygotowaniu",
    "planned": "Planowane",
    "exploring": "W fazie analizy",
    "concept": "Koncepcja"
  },
  "statusTitle": "Status",
  "platform": {
    "id": "platform",
    "title": "Jedna platforma,",
    "accent": "trzy sposoby pracy.",
    "lede": "Eksploruj i rozmawiaj w przeglądarce, pracuj w terminalu lub połącz agenta AI. Status każdej funkcji jest widoczny poniżej.",
    "label": "Elementy DataTug",
    "statusLabel": "Status",
    "mcpGuide": "Skonfiguruj MCP i explorer →",
    "whole": {
      "label": "Cała platforma:",
      "link": "datatug.io"
    },
    "parts": {
      "app": {
        "name": "DataTug.app",
        "line": "Przeglądaj, odpytuj i rozmawiaj o danych bezpośrednio w przeglądarce.",
        "chips": [
          "Aplikacja webowa",
          "Czat AI",
          "Zarządzane AI"
        ]
      },
      "terminal": {
        "name": "UI terminala i CLI",
        "line": "Eksploruj projekty, uruchamiaj TugQL, korzystaj z czatu AI lub automatyzuj zadania skryptami.",
        "chips": [
          "Aplikacja terminalowa",
          "Czat AI",
          "Zarządzane AI"
        ]
      },
      "agent": {
        "name": "Zintegrowane z Twoim agentem AI",
        "line": "Korzystaj ze skilli w Claude Code, łącz narzędzia MCP lub przeglądaj wyniki SQLite w MCP Apps explorer.",
        "chips": [
          "Wtyczka skilli",
          "Serwer MCP",
          "MCP Apps explorer"
        ]
      }
    }
  },
  "provenance": {
    "schema": {
      "name": "Znane ze schematu",
      "blurb": "Zadeklarowane bezpośrednio przez bazę danych: typy, klucze, ograniczenia."
    },
    "declared": {
      "name": "Zadeklarowane",
      "blurb": "Zapisane przez człowieka lub w opisie API."
    },
    "confirmed": {
      "name": "Potwierdzone przez człowieka",
      "blurb": "Sprawdzone i zaakceptowane przez kogoś z zespołu."
    },
    "verified": {
      "name": "Zweryfikowane",
      "blurb": "Deterministycznie sprawdzone na rzeczywistych danych."
    },
    "observed": {
      "name": "Zaobserwowane",
      "blurb": "Wielokrotnie spotkane w zapytaniach i nawigacji."
    },
    "inferred": {
      "name": "Wywnioskowane z danych",
      "blurb": "Wskazują na to regularności i wzorce w wartościach."
    },
    "ai": {
      "name": "Zasugerowane przez AI",
      "blurb": "Zaproponowane przez model. Wymaga weryfikacji."
    },
    "hypothesis": {
      "name": "Hipoteza",
      "blurb": "Przypuszczenie warte sprawdzenia, nigdy niewykorzystywane bez wiedzy użytkownika."
    }
  },
  "tiers": {
    "authoritative": {
      "name": "Autorytatywne",
      "blurb": "Używane bez pytania."
    },
    "corroborated": {
      "name": "Potwierdzone",
      "blurb": "Używane z widocznymi dowodami."
    },
    "suggested": {
      "name": "Sugerowane",
      "blurb": "Prezentowane, nigdy nieprzyjmowane automatycznie."
    }
  },
  "ecosystem": {
    "datatug": {
      "job": "Badać i uczyć się",
      "blurb": "Przestrzeń, w której Ty i AI analizujecie powiązane dane."
    },
    "meaninggraph": {
      "job": "Rozumieć",
      "blurb": "Co oznaczają pola, wartości i relacje, wraz z dowodami."
    },
    "ovdb": {
      "job": "Udostępniać i integrować",
      "blurb": "Jednolity sposób dotarcia do zróżnicowanych źródeł danych i ich publikacji."
    },
    "ingitdb": {
      "job": "Utrwalać i wersjonować dane",
      "blurb": "Dane referencyjne i migawki jako czytelne pliki w repozytorium Git."
    },
    "uibubbles": {
      "job": "Wchodzić w interakcję",
      "blurb": "Tabele, wykresy i inspektory pojawiające się bezpośrednio w odpowiedzi."
    },
    "incidentius": {
      "job": "Zachowywać wnioski z incydentów",
      "blurb": "Kontekst incydentów i reakcji, by wiedza przetrwała po zakończeniu problemu."
    }
  },
  "ask": {
    "label": "Zapytaj o sklep muzyczny Chinook",
    "placeholder": "Zadaj pytanie dotyczące tych danych",
    "suggestions": "Lub zacznij od jednego z tych przykładów",
    "empty": "Najpierw wpisz pytanie.",
    "live": {
      "cta": "Zapytaj DataTug",
      "note": "Otwiera demo na żywo w DataTug.app z Twoim pytaniem. Bez rejestracji.",
      "bar": "Demo na żywo, bez konta"
    },
    "preview": {
      "cta": "Zobacz, jak odpowiada DataTug",
      "note": "Demo na żywo w DataTug.app jest w trakcie budowy. Otwiera prototyp analizy.",
      "bar": "Demo w budowie"
    },
    "scenarios": {
      "countries-music-per-capita": {
        "label": "Sprzedaż na mieszkańca",
        "q": "Które kraje kupują najwięcej muzyki w przeliczeniu na mieszkańca?",
        "shows": "Łączy sprzedaż z Chinook z danymi Banku Światowego o populacji przez tabelę nazw państw."
      },
      "jazz-artists": {
        "label": "Słuchacze jazzu",
        "q": "Którzy wykonawcy cieszą się największą popularnością wśród kupujących jazz?",
        "shows": "Dobiera odpowiednie tabele i ścieżki łączenia, a w razie wątpliwości pyta o uściślenie."
      },
      "customer-artist-path": {
        "label": "Jak łączą się dane",
        "q": "Jak w tych danych powiązany jest klient z artystą?",
        "shows": "Objaśnia ścieżkę Customer, Invoice, InvoiceLine, Track, Album, Artist oraz znaczenie każdej relacji."
      }
    },
    "answer": {
      "label": "Podgląd odpowiedzi",
      "title": "Sprzedaż na milion mieszkańców",
      "unit": "USD na milion mieszkańców",
      "realBadge": "Rzeczywiste uruchomienie demo",
      "preparedBadge": "Przygotowana ilustracja",
      "insight": "USA kupuje łącznie najwięcej, lecz w przeliczeniu na osobę zajmuje {rank}. miejsce.",
      "jazzTitle": "Artyści popularni wśród kupujących jazz",
      "jazzUnit": "klientów",
      "pathTitle": "Od klienta do artysty",
      "pathLinks": [
        "składa",
        "zawiera",
        "dotyczy",
        "należy do",
        "jest autorstwa"
      ]
    }
  },
  "countries": {
    "IRL": "Irlandia",
    "CZE": "Czechy",
    "FIN": "Finlandia",
    "CAN": "Kanada",
    "PRT": "Portugalia",
    "NOR": "Norwegia",
    "DNK": "Dania",
    "HUN": "Węgry",
    "AUT": "Austria",
    "SWE": "Szwecja",
    "BEL": "Belgia",
    "FRA": "Francja",
    "CHL": "Chile",
    "NLD": "Holandia",
    "DEU": "Niemcy",
    "GBR": "Wielka Brytania",
    "USA": "USA",
    "AUS": "Australia",
    "POL": "Polska",
    "BRA": "Brazylia",
    "ARG": "Argentyna",
    "ESP": "Hiszpania",
    "ITA": "Włochy",
    "IND": "Indie"
  },
  "perimeter": {
    "id": "perimeter",
    "kicker": "DataTug Perimeter",
    "chip": "Szybko się rozwija",
    "title": "Kto ma dostęp do twoich danych",
    "accent": "i dlaczego?",
    "lede": {
      "app": "Dostęp do twoich danych jest rozproszony między uprawnienia w bazach, grupy i role, i nikt nie widzi całości. Perimeter zbiera go w jednym miejscu, obok danych, które eksplorujesz w DataTug.",
      "ai": "Zanim więcej osób i agentów AI zacznie odpytywać twoje dane, musisz wiedzieć, kto ma do nich dostęp. Perimeter pokazuje pełny obraz: dostęp jest przyznawany i audytowany świadomie, a nie na wyczucie.",
      "io": "Perimeter to jeden widok dostępu do wszystkich twoich baz: zbudowany z bezpośrednich uprawnień, grup i natywnych ról bazy danych, z zapisem każdego dostępu tymczasowego i każdej akcji."
    },
    "pointsLabel": "Do czego służy Perimeter",
    "points": [
      "Zobacz, kto ma dostęp do jakich danych i dlaczego: bezpośrednie uprawnienia, grupy i natywne role bazy danych.",
      "Przyznawaj dostęp tymczasowy, z zatwierdzeniem.",
      "Sprawdzaj, kto co zrobił i kiedy."
    ],
    "film": {
      "title": "Obejrzyj film o Perimeter",
      "play": "Odtwórz film o DataTug Perimeter",
      "player": "Film o DataTug Perimeter",
      "close": "Zamknij wideo"
    },
    "shortFilm": {
      "title": "Obejrzyj krótką wersję",
      "play": "Odtwórz krótki film o DataTug Perimeter",
      "player": "DataTug Perimeter, krótki film"
    },
    "agentsFilm": {
      "title": "Obejrzyj film o agentach AI",
      "play": "Odtwórz film DataTug o agentach AI i twojej bazie danych",
      "player": "Film DataTug o agentach AI"
    },
    "status": "Perimeter szybko się rozwija. Pełne możliwości już wkrótce.",
    "inEnglish": "Film jest po angielsku.",
    "englishOnly": "(po angielsku)",
    "videos": "Wszystkie filmy o DataTug"
  },
  "reconcile": {
    "id": "multi-tenant",
    "kicker": "Uzgadnianie wielu tenantów",
    "title": "Jedna aplikacja, wiele baz danych.",
    "accent": "Czy nadal się zgadzają?",
    "lede": "Wiele firm uruchamia jedną aplikację jako wiele baz danych: po jednej na fabrykę, region lub tenanta, każda z kopią produkcyjną i testową. DataTug rozpoznaje, że mają wspólny model danych, i uzgadnia zbiór danych we wszystkich naraz, w jednym przebiegu, oddzielając różnice oczekiwane od nieoczekiwanych.",
    "caption": "Pięć fabryk, produkcyjne bazy danych",
    "datasetHeader": "Dane",
    "instance": "Fabryka {name}",
    "rows": [
      {
        "name": "Kraje",
        "rule": "Muszą się zgadzać"
      },
      {
        "name": "Waluty",
        "rule": "Muszą się zgadzać"
      },
      {
        "name": "Ceny lokalne",
        "rule": "Mogą się różnić"
      }
    ],
    "cells": {
      "same": "Zgodne",
      "unexpected": "Nieoczekiwana różnica",
      "expected": "Oczekiwana różnica",
      "inconclusive": "Brak rozstrzygnięcia"
    },
    "finding": "Fabryka C się wyróżnia: jej lista krajów podaje dla Francji walutę FRF, a A, B i D podają EUR. Bazy fabryki E nie udało się odczytać, więc wynik to brak rozstrzygnięcia, nigdy „zgodne”.",
    "pointsLabel": "Co robi uzgadnianie",
    "points": [
      "Reguły mówią, co musi się zgadzać: dane referencyjne, takie jak kraje i waluty, wszędzie, a cena lokalna może się celowo różnić. AI może zaproponować regułę; obowiązuje dopiero po Twoim potwierdzeniu.",
      "Zobacz, która instancja odstaje, i zejdź do rekordu i pola. Porównuj z instancją wskazaną przez Ciebie jako wzorzec albo zobacz, jak dzielą się instancje, bez zakładania, że większość ma rację.",
      "Każda baza jest odczytywana przez DataTug Perimeter, z Twoimi własnymi uprawnieniami. Baza, której nie możesz odczytać, jest raportowana jako brak rozstrzygnięcia, nigdy jako „zgodne”.",
      "Tylko odczyt: DataTug znajduje i wyjaśnia różnice i nigdy nie zmienia Twoich danych. Zapisz regułę jako Check uruchamiany według harmonogramu."
    ],
    "cliLabel": "Wkrótce w CLI"
  }
};
