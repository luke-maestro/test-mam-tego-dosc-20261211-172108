---
change_id: lista-treningow
---

# Plan: Lista treningów na stronie

## Overview

Strona `/` i `/zdrowie` już istnieją w `src/index.js`. Zmiana dodaje test odpowiedzi Workera na `GET /` z nagłówkiem obejścia i zaostrza sprawdzenie na żywo, żeby „przeszło” wymagało listy, a nie samego tytułu.

**Co usuwa albo zastępuje.** Nic, bo zmiana dodaje test i zaostrza warunek w `narzedzia/na_zywo.js` (tytuł strony zastępuje warunek listy).

## Części

- Strona i Worker — `src/index.js` (bez zmian)
- Testy — `test/strona.test.js`
- Sprawdzenie na żywo — `narzedzia/na_zywo.js`

Zmienia układ: nie

## Decyzje planu

- Test `GET /` używa `env` z `OBEJSCIE` i nagłówka `x-obejscie`, bo Worker za flagą nie pokazuje listy bez obejścia; to zgodne z C2.
- Warunek „z listą” w `na_zywo.js` to obecność `id="treningi"` i co najmniej jednego `<li>`, bo tytuł `Dziennik treningów` jest też na stronie bez listy.
- `CLAUDE.md` ma już linię `strona` w `## Sprawdzenie na żywo`, więc go nie zmieniamy (`## Wdrożenie` i ochrona zostają).

## What We're NOT Doing

- Dopisywania treningów i sumy minut (US-02).
- Zdejmowania flagi pierwszej publikacji, zmian w `## Wdrożenie` i w ochronie.
- Zmian w `src/index.js`: kod strony już spełnia C1.

## Phase 1: Test Workera i sprawdzenie na żywo

**Criteria**: C1, C2, C3

### Changes Required:

#### 1. Test odpowiedzi Workera

**File**: `test/strona.test.js`
**Intent**: Jeden test: `GET /` do Workera z nagłówkiem obejścia i sekretem w `env` daje 200 i listę każdego treningu z `TRENINGI` w formie „data · rodzaj · minuty min”. Istniejące testy `strona(TRENINGI)` (C1) i `/zdrowie` zostają.

#### 2. Ocena sprawdzenia na żywo

**File**: `narzedzia/na_zywo.js`
**Intent**: „przeszło” tylko przy statusie 200 i tekście z listą treningów (`id="treningi"` i element `<li>`).

### Success Criteria:

#### Automated Verification:

- [ ] `node --test`

## Plan Changes

> Append-only. One entry per departure from the plan, written in the same commit as the phase. See `references/progress-format.md`.

## Progress

> Convention: `- [ ]` pending, `- [x]` done. Append ` — <commit sha>` when a step lands. Do not rename step titles.

### Phase 1: Test Workera i sprawdzenie na żywo

#### Automated

- [x] 1.1 Test Workera na GET / i zdrowie, sprawdzenie na żywo z listą — 440969d
