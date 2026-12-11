# Research: upublicznienie strony

## Detailed Findings

### Worker (`src/index.js`) — C1, C2

- Cały kod flagi jest w jednym pliku: stała `WAZNOSC_S` i `BRAK` (`src/index.js:18-19`), `podpis` HMAC (`:21-27`), `wazny` (`:29-32`), `ciasteczko` (`:34-37`) oraz gałęzie w `fetch` (`:45-59`): odczyt `env.OBEJSCIE` i `x-obejscie`, trasy `/wejscie` i `/wejscie/…`, brama `if (!robot && !wazny(...)) return BRAK()`.
- Komentarz o historii na górze (`:2-4`) zawiera słowa `flaga`, `X-Obejscie`, `OBEJSCIE`, `/wejscie`. C1 dopuszcza ślady „poza komentarzem o historii”, ale weryfikator może go zliczyć. Najbezpieczniej skrócić go do jednej linii bez tych słów.
- Do zostawienia: `TRENINGI` (`:7-10`), `strona()` (`:12-16`), `/zdrowie` → `ok` (`:42-44`), `/` → `html(strona(TRENINGI))` (`:60-62`), `BRAK()` dla innych ścieżek (`:63`). `BRAK` jest jeszcze potrzebny, bo nieznane ścieżki dalej dają 404 (to także dotyczy `/wejscie`, zgodnie z „Decyzje z góry”).
- `fetch(request, env = {})`: po zmianie `env` jest nieużywane. Parametr można usunąć albo zostawić, bo to nie ślad flagi.
- `html` z `src/odpowiedz.js` zostaje bez zmian (importowany w `:5`).

### Testy (`test/strona.test.js`) — C2

- `test/strona.test.js:11-20` to jedyny test flagi: wysyła `x-obejscie` i `env.OBEJSCIE`. Do usunięcia albo przepisania na `GET /` bez nagłówka i bez ciasteczka, z asercją 200 i każdym treningiem z `TRENINGI`.
- Test `strona pokazuje każdy trening` (`:5-9`) i `/zdrowie` (`:22-26`) zostają. `/zdrowie` jest już sprawdzane bez nagłówka.
- Nie ma testu 404 flagi ani testów `/wejscie`. `change.md` świadomie nie dodaje testu 404 na `/wejscie`.
- `node --test` obejmuje `test/*.test.js` i jest poleceniem z `## Testy w CI` w `CLAUDE.md`, więc nowy test w `test/` spełnia „w poleceniu z `## Testy w CI`” bez zmian konfiguracji.

### `CLAUDE.md` — C3

- `## Wdrożenie` (`CLAUDE.md:34-43`) już nie ma linii `- ochrona:` (usunięta w 08b57d6). Zostało pole `- obejście ochrony: X-Obejscie obejscie` (`:43`). To inne pole i `change.md` każe zostawić `## Wdrożenie` bez zmian, więc go nie ruszać.
- Do zmiany zostaje opis na górze: `CLAUDE.md:3`, zdanie „Aplikacja nie była jeszcze opublikowana: pierwsza publikacja idzie za flagą (pole „ochrona”).” — trzeba je usunąć albo przepisać bez „za flagą”.
- `CLAUDE.md:22` (`## Uruchomienie lokalne`) mówi o losowym sekrecie `OBEJSCIE` i nagłówku `X-Obejscie` w starterach. Po zmianie tekst będzie nieprawdziwy, ale C3 go nie wymienia, a `## Dostępy` (`:28`) ma ścieżkę pliku sekretu i ma zostać.

### Narzędzia pomocnicze i workflow

- `narzedzia/lokalnie.js:2,30` przekazuje `OBEJSCIE` z `process.env` do `worker.fetch`. Po zmianie nieszkodliwe (Worker go ignoruje).
- `narzedzia/na_zywo.js:3-5,10-17`: starter z `PORT` wstawia losowy `OBEJSCIE` i nagłówek `X-Obejscie`; opcjonalne `NA_ZYWO_OBEJSCIE_NAGLOWEK` i `NA_ZYWO_CIASTECZKO`. Sprawdzenie przechodzi także bez nagłówka (200, `id="treningi"`, `<li>`), więc nazwa kroku `strona` i jego wynik się nie zmienią. Czyszczenie tych narzędzi nie jest w kryteriach, a „Uwagi ze szkicu” wprost uznają grep po `narzedzia/` za zbędny.
- `.github/workflows/wgranie.yml:25,28` przekazuje `OBEJSCIE` z sekretu jako `--var`. Zostaje bez zmian (Ograniczenia, „Czego nie robimy”). Zmienna będzie w hostingu, ale Worker jej nie czyta.

### Dokumenty fundamentu (poza kryteriami)

- `context/foundation/infrastructure.md:6` („Ochrona pierwszej publikacji: flaga w kodzie…”), `context/foundation/test-plan.md:15` („Treść za flagą widoczna bez ciasteczka”) i `context/foundation/roadmap.md:39,43` opisują flagę. `change.md` nie każe ich zmieniać; roadmapa S-02 to cel tej zmiany.

## Code References

- `src/index.js:2-4` — komentarz o historii flagi
- `src/index.js:18-37` — `WAZNOSC_S`, `BRAK`, `podpis`, `wazny`, `ciasteczko` (do usunięcia, `BRAK` zostaje)
- `src/index.js:45-59` — sekret, robot, trasy `/wejscie`, brama 404 (do usunięcia)
- `src/index.js:42-44,60-63` — `/zdrowie`, `/`, 404 (zostają)
- `test/strona.test.js:11-20` — test z obejściem (do zastąpienia testem bez nagłówka)
- `CLAUDE.md:3` — zdanie o publikacji za flagą (do zmiany)
- `CLAUDE.md:34-43` — `## Wdrożenie` bez `ochrona`, z `obejście ochrony` (bez zmian)
- `CLAUDE.md:22` — opis startera z `OBEJSCIE`/`X-Obejscie` (nieaktualny po zmianie, poza C3)
- `narzedzia/na_zywo.js:10-17`, `narzedzia/lokalnie.js:30` — przekazują `OBEJSCIE`, działają dalej
- `.github/workflows/wgranie.yml:25,28` — `--var OBEJSCIE` (bez zmian)

## Architecture Insights

- Jeden Worker bez frameworka, ES modules, `fetch(request, env)`; zmiana to usunięcie kodu, nie dodanie. Nie ma nowych zależności ani plików poza ewentualnym nowym testem.
- Kryterium C1 jest sprawdzane szukaniem tekstu (`wejscie`, `OBEJSCIE`, `x-obejscie`, `flaga`) w `src/index.js`, więc plan powinien usunąć te słowa także z komentarza i nazw zmiennych (np. `robot`).
- Kryterium C3 porównuje `CLAUDE.md` z 08b57d6: poza zdaniem na górze nic w `## Wdrożenie` się nie zmienia. Edycja linii 22 (poza `## Wdrożenie`) jest dozwolona, ale niewymagana.
- Wdrożenie jest za zgodą w `## Wdrożenie`; nowa wersja nie potrzebuje zmian workflow ani sekretów.

## Wcześniejsze zmiany tego problemu

- `lista-treningow` — wprowadziła stronę z listą i kod flagi pierwszej publikacji (ślad w `context/przebiegi/lista-treningow.md`); to ta sama funkcja, a nie nieudana próba usunięcia flagi.

## Open Questions

- Czy `CLAUDE.md:22` (opis `OBEJSCIE`/`X-Obejscie` w starterach) ma być poprawiony razem z `:3`? Kod `narzedzia/` dalej przekazuje `OBEJSCIE`, więc zdanie jest prawdziwe jako opis startera, tylko Worker go ignoruje. Rekomendacja: zostawić, bo C3 i „Ograniczenia” tego nie wymagają.
- Czy komentarz historii w `src/index.js` zostaje? Rekomendacja: skrócić do jednej linii bez słów z listy C1.
