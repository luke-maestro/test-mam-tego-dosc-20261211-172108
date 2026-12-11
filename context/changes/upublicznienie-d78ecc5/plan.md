# Upublicznienie strony po zgodzie właściciela Implementation Plan

## Overview

Usuwamy z `src/index.js` cały kod flagi pierwszej publikacji, żeby `GET /` i `GET /zdrowie` odpowiadały każdemu, a w `CLAUDE.md` poprawiamy opis na górze. Problem, kryteria C1–C3 i decyzja „ochrona znika całkowicie” są w `change.md`; mapa kodu jest w `research.md`.

**Co usuwa albo zastępuje.** Usuwa kod flagi w Workerze (`WAZNOSC_S`, `podpis`, `wazny`, `ciasteczko`, trasy `/wejscie`, odczyt `OBEJSCIE` i `X-Obejscie`, bramę 404), test z obejściem w `test/strona.test.js` i zdanie „pierwsza publikacja idzie za flagą” w `CLAUDE.md`; test zastępuje nowy test `GET /` bez nagłówka i ciasteczka.

## Części

- Worker — `src/index.js`
- Testy strony — `test/strona.test.js`
- Opis projektu — `CLAUDE.md`

Zmienia układ: nie

## Current State Analysis

Stan kodu i miejsca zmian (`file:line`) są w `research.md` (sekcje „Worker”, „Testy”, „`CLAUDE.md`”). Dodatkowo z kodu: `BRAK()` (`src/index.js:19`) jest jeszcze potrzebne, bo nieznane ścieżki, w tym `/wejscie`, dalej mają dawać 404. `narzedzia/na_zywo.js` przechodzi też bez nagłówka (research, „Narzędzia pomocnicze”), więc nazwa sprawdzenia `strona` i jego wynik się nie zmieniają.

## Desired End State

`src/index.js` ma tylko `TRENINGI`, `strona()`, `/zdrowie` → `ok`, `/` → lista, 404 dla reszty; `node --test` przechodzi z testem `GET /` bez nagłówka i ciasteczka; `CLAUDE.md:3` nie mówi o fladze. Weryfikacja: kryteria każdej fazy niżej.

### Key Discoveries:

- Kryterium C1 jest sprawdzane szukaniem słów (`wejscie`, `OBEJSCIE`, `x-obejscie`, `flaga`) w `src/index.js` (`research.md`, „Architecture Insights”), więc znikają także z komentarza na górze (`src/index.js:2-4`) i z nazw zmiennych (`robot`, `sekret`).
- `## Wdrożenie` w `CLAUDE.md` ma już bez `ochrona` i zostaje nietknięte, razem z polem `obejście ochrony` (C3: pozostałe pola bez zmian względem 08b57d6).

## Decyzje planu

| Decyzja | Wybór | Uzasadnienie |
|---|---|---|
| Komentarz historii w `src/index.js:2-4` | skrócić do jednej linii opisu pliku, bez słów z listy C1 | C1 dopuszcza ślady tylko w komentarzu o historii, ale weryfikator może go zliczyć; historia jest w gicie |
| `CLAUDE.md:22` (opis `OBEJSCIE`/`X-Obejscie` w starterach) | zostaje bez zmian | `narzedzia/` dalej przekazuje `OBEJSCIE`, więc zdanie opisuje startery prawdziwie; C3 i „Ograniczenia” tego nie wymagają |
| Parametr `env` w `fetch` | usunąć, `fetch(request)` | po zmianie nic go nie czyta; Cloudflare i tak przekazuje dodatkowe argumenty, a `narzedzia/lokalnie.js` dalej może je podawać |
| Nowy test | jeden test `GET /` bez nagłówka i bez ciasteczka zastępuje test z obejściem | jeden krok scenariusza, jeden test; testy `strona pokazuje każdy trening` i `/zdrowie` zostają |
| Zdanie na górze `CLAUDE.md:3` | usunąć zdanie „Aplikacja nie była jeszcze opublikowana…”, bez zastępnika | C3 wymaga tylko braku „za flagą”; zdanie o stanie publikacji szybko się starzeje, a stan jest w `## Wdrożenie` |
| Pliki `narzedzia/`, workflow, `context/foundation/*` | bez zmian | poza kryteriami i `Ograniczeniami`; research wprost je wymienia jako działające dalej |

## What We're NOT Doing

- Sumy minut (US-02), dopisywania treningów.
- Zmian w `## Wdrożenie`, `## Dostępy`, `.github/workflows/`, sekrecie `OBEJSCIE` w hostingu.
- Czyszczenia `narzedzia/lokalnie.js`, `narzedzia/na_zywo.js` ani dokumentów `context/foundation/`.
- Testu 404 na `/wejscie` (świadomie poza zakresem w `change.md`).
- Wdrożenia: wgranie i włączenie robią workflow po akceptacji, nie ta zmiana.

## Implementation Approach

Zmiana to odjęcie kodu. Faza 1 usuwa flagę z Workera i podmienia test (C1, C2); faza 2 poprawia opis w `CLAUDE.md` (C3) i uruchamia pełny zestaw.

## Phase 1: Worker bez flagi i test strony publicznej

**Criteria**: C1, C2

### Overview

`GET /` daje listę każdemu, `/zdrowie` daje `ok`, reszta 404; w `src/index.js` nie ma śladów flagi.

### Changes Required:

#### 1. Worker

**File**: `src/index.js`

**Intent**: Usunąć cały kod flagi i skrócić komentarz na górze do opisu pliku bez słów `flaga`, `wejscie`, `OBEJSCIE`, `X-Obejscie`.

**Contract**: Zostają `TRENINGI`, `strona()`, `BRAK`, import `html`. `fetch(request)`: `/zdrowie` → 200 `ok` (text/plain), `/` → `html(strona(TRENINGI))`, inne ścieżki → `BRAK()`. Znikają `WAZNOSC_S`, `podpis`, `wazny`, `ciasteczko`, `sekret`, `robot`, trasy `/wejscie` i `/wejscie/…`, brama przed `/`.

#### 2. Test strony

**File**: `test/strona.test.js`

**Intent**: Zastąpić test „GET / z obejściem ochrony…” testem `GET /` bez nagłówka i bez ciasteczka (status 200, każdy trening z `TRENINGI` w treści).

**Contract**: Nowy test nazywa się „GET / bez nagłówka i bez ciasteczka daje 200 i listę treningów”; wywołuje `worker.fetch(new Request("https://przyklad.invalid/"))` bez drugiego argumentu. Testy `strona pokazuje każdy trening` i `punkt zdrowia odpowiada ok` bez zmian.

### Success Criteria:

#### Automated Verification:

- Przypadki tej fazy przechodzą i wszystkie trzy się uruchomiły (`strona pokazuje każdy trening`, `GET / bez nagłówka i bez ciasteczka daje 200 i listę treningów`, `punkt zdrowia odpowiada ok`): `node --test --test-name-pattern='strona pokazuje|GET / bez nagłówka|punkt zdrowia' test/strona.test.js`
- W `src/index.js` nie ma śladów flagi: `grep -inE 'wejscie|obejscie|flaga|cookie|crypto' src/index.js` nic nie zwraca (exit 1)

---

## Phase 2: Opis w CLAUDE.md i pełny zestaw

**Criteria**: C3

### Overview

Opis na górze `CLAUDE.md` nie mówi o fladze; reszta pliku bez zmian.

### Changes Required:

#### 1. Opis projektu

**File**: `CLAUDE.md`

**Intent**: Usunąć z akapitu na górze (`CLAUDE.md:3`) zdanie „Aplikacja nie była jeszcze opublikowana: pierwsza publikacja idzie za flagą (pole „ochrona”).”.

**Contract**: Zmiana tylko w linii 3. `## Wdrożenie` (pola, w tym `obejście ochrony`), `## Dostępy`, `## Uruchomienie lokalne` bez zmian.

### Success Criteria:

#### Automated Verification:

- W `CLAUDE.md` nie ma „za flagą” ani linii `- ochrona:`: `grep -nE 'za flagą|^- ochrona:' CLAUDE.md` nic nie zwraca (exit 1)
- Pełny zestaw testów przechodzi: `node --test`

---

## Plan Changes

> Append-only. One entry per departure from the plan, written in the same commit as the phase. See `references/progress-format.md`.

## Progress

> Convention: `- [ ]` pending, `- [x]` done. Append ` — <commit sha>` when a step lands. Do not rename step titles. See `references/progress-format.md`.

### Phase 1: Worker bez flagi i test strony publicznej

#### Automated

- [x] 1.1 Przypadki tej fazy przechodzą i wszystkie trzy się uruchomiły — a3a2818
- [x] 1.2 W `src/index.js` nie ma śladów flagi — a3a2818

### Phase 2: Opis w CLAUDE.md i pełny zestaw

#### Automated

- [x] 2.1 W `CLAUDE.md` nie ma „za flagą” ani linii `- ochrona:` — b893aa8
- [x] 2.2 Pełny zestaw testów przechodzi — b893aa8
