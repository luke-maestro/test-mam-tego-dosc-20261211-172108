<!-- IMPL-REVIEW-REPORT -->
# Implementation Review: Lista treningów na stronie

- **Plan**: context/changes/lista-treningow/plan.md
- **Scope**: Phase 1 of 1
- **Date**: 2026-12-11
- **Verdict**: APPROVED
- **Findings**: 0 critical, 0 warnings, 1 observation

Punkty przeglądu dodane przez krok:
- Sekrety w CI: gałąź nie dodaje ani nie zmienia plików w `.github/workflows/` ani w `context/changes/lista-treningow/chronione/.github/workflows/`; sekrety nie są użyte w CI, punkt przechodzi.
- Migracje bazy: gałąź nie dodaje migracji bazy (strona nie ma bazy, lista to stała `TRENINGI`); punkt przechodzi.

Weryfikacja: `node --test` przyjęte z O1 (`context/changes/lista-treningow/runs/2026-12-11-172500-goal-implement.md`), commit 440969d. Kryteria C1, C2 (polecenie `node --test`) i C3 (weryfikator: `CLAUDE.md` ma linię `strona` z `node narzedzia/na_zywo.js`, `narzedzia/na_zywo.js:24` ocenia status 200 i tekst z listą) spełnione.

## Findings

### F1 — Powód „nie przeszło” nie mówi, że zabrakło listy

- **Severity**: 👁 OBSERVATION
- **Location**: narzedzia/na_zywo.js:26
- **Detail**: Gdy status to 200, a strona nie ma `id="treningi"` albo `<li>`, pole `powod` brzmi „strona odpowiada HTTP 200”. Nie podaje, że zabrakło listy; wynik „nie przeszło” jest poprawny, myląca jest tylko diagnostyka.
- **Fix**: Rozdzielić powód: osobny komunikat dla statusu innego niż 200 i dla braku listy treningów.
- **Decision**: AUTO-SKIP (styl): Wynik „nie przeszło” jest poprawny i różni się tylko tekst diagnostyczny w `powod`, bez wpływu na kryteria C1–C3. To opis, a nie błąd przy normalnym używaniu, więc poprawka nie jest potrzebna.
