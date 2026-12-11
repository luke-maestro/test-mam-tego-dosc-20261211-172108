---
change_id: lista-treningow
title: Lista treningów na stronie
status: archived
created: 2026-12-11
updated: 2026-12-11
archived_at: 2026-12-11T17:26:03Z
---

## Notes

**Problem.** Ania zapisuje treningi w notatkach i nie ma ich w jednym miejscu. Strona z listą treningów jest jej pierwszym widokiem na własne treningi.

| Problem | Przyczyna | Dowód | Czym załatwiona |
|---|---|---|---|
| Treningi Ani są rozrzucone po notatkach | nie ma strony, która pokazuje je razem | „Chcę widzieć swoje treningi na jednej stronie i dopisywać nowe.” (context/foundation/start.md:19) | krok 1 · C1 · C2 |
| Ania chce dopisywać nowe treningi | pierwsza wersja z PRD ma tylko odczyt listy | „dopisywać nowe” (context/foundation/start.md:19) | nie zbuduję, bo PRD pierwszej wersji (US-01, FR-001) obejmuje samą listę, a roadmapa nie ma pozycji z dopisywaniem |
| Ania nie widzi sumy minut | suma minut to osobne wymaganie US-02 | „Czy pod listą widać sumę minut wszystkich treningów?” (context/foundation/prd.md:24) | nie zbuduję, bo suma minut to krok 2 PRD i US-02, poza pozycją S-01 |

**Oczekiwany efekt.**
- Strona `/` pokazuje listę treningów, każdy z datą, rodzajem i liczbą minut.
- Punkt `/zdrowie` odpowiada `ok`.

**Scenariusz człowieka.**
1. Ania otwiera adres aplikacji i widzi listę swoich treningów: przy każdym datę, rodzaj i liczbę minut.
   - Sprawdzenie: strona · stan końcowy: strona odpowiada 200 z listą treningów · sprzątanie: nic nie tworzy

**Kogo dotyczy.** Ania, właścicielka dziennika, na komputerze i telefonie w przeglądarce. Pierwsza publikacja idzie za flagą, więc do jej „tak” stronę widzi tylko robot Factory i Ania z jednorazowego linku.

**Ograniczenia.**
- Jeden Worker w `src/index.js`, bez frameworka; testy to `node --test`.
- Ochrona pierwszej publikacji (flaga `/wejscie`, pole `ochrona` w `## Wdrożenie`) i `## Wdrożenie` w `CLAUDE.md` zostają bez zmian.
- Dane to stała lista `TRENINGI` w kodzie; żadna usługa ani baza.

**Czego nie robimy.**
- Dopisywania nowych treningów i sumy minut (US-02).
- Zdejmowania flagi z pierwszej publikacji: to osobna decyzja Ani.

**Decyzje z góry.**
- Lista pochodzi ze stałej `TRENINGI` w kodzie. Źródło: agent — start projektu, `src/index.js` (technika)

**Kryteria akceptacji.**

- **C1.** `strona(TRENINGI)` zwraca HTML, w którym każdy trening z `TRENINGI` ma wiersz „data · rodzaj · minuty min”.
  - Sprawdzenie: polecenie `node --test`
- **C2.** Zapytanie `GET /` do Workera z nagłówkiem obejścia ochrony daje status 200 i listę treningów, a `GET /zdrowie` daje `ok`; test jest w `test/` i w poleceniu z `## Testy w CI`.
  - Sprawdzenie: polecenie `node --test`
  - Zakres testów: bez ekranów
- **C3.** Sprawdzenie na żywo `strona` z kroku 1 ma linię w `## Sprawdzenie na żywo` w `CLAUDE.md` i jego starter zapisuje „przeszło” tylko przy statusie 200 i treści z listą.
  - Sprawdzenie: weryfikator — `CLAUDE.md` ma linię `strona` z poleceniem `node narzedzia/na_zywo.js`, a `narzedzia/na_zywo.js` ocenia status 200 i tekst strony

**Ryzyko.** Niskie. Zmiana dodaje testy do istniejącej, już pokrytej listy i nie dotyka danych, logowania, zależności ani publicznego API.

**Zgodność z piramidą.**
- Po co: pozycja S-01 roadmapy: Ania widzi listę swoich treningów w jednym miejscu zamiast w notatkach.
- Zakłady: wzmacnia pierwszą wersję z PRD (US-01, FR-001); nie rusza sumy minut (US-02) ani dopisywania treningów.
- Granice:
  - Instalacja: nic
  - Pieniądze: nic
  - Dane: nic nie wychodzi poza serwer; lista to stała w kodzie
  - Terminal człowieka: nic
  - Nieodwracalne przed akceptacją: nic; strona zostaje za flagą do „tak” Ani
  - Tymczasowe na stałe: nic
  - Odrzucone prostsze warianty: (a) sama strona bez testu odpowiedzi Workera — krok scenariusza wymaga testu; (b) lista w pliku danych — stała w kodzie wystarcza na pierwszą wersję
- Najbliżej konfliktu: pierwsza publikacja za flagą, przechodzi, bo zmiana nie rusza ochrony ani `## Wdrożenie`.
- Niezależny przegląd: brak konfliktów

## Decyzje triage

### context/changes/lista-treningow/reviews/impl-review.md

- F1 — Powód „nie przeszło” nie mówi, że zabrakło listy (OBSERVATION, narzedzia/na_zywo.js:26): AUTO-SKIP (styl): Wynik „nie przeszło” jest poprawny i różni się tylko tekst diagnostyczny w `powod`, bez wpływu na kryteria C1–C3. To opis, a nie błąd przy normalnym używaniu, więc poprawka nie jest potrzebna.
