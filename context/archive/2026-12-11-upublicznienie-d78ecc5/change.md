---
change_id: upublicznienie-d78ecc5
title: Upublicznienie strony po zgodzie właściciela
status: archived
created: 2026-12-11
updated: 2026-12-11
archived_at: 2026-12-11T17:36:56Z
---

## Notes

**Problem.** Pierwsza publikacja stoi za flagą: stronę widzi tylko robot z nagłówkiem obejścia i właściciel z jednorazowego linku. Właściciel zgodził się to zdjąć, a kod flagi w Workerze dalej blokuje wszystkich innych.

| Problem | Przyczyna | Dowód | Czym załatwiona |
|---|---|---|---|
| Strona nie jest dostępna dla każdego, kto zna adres | `src/index.js` zwraca 404 każdemu bez nagłówka `X-Obejscie` albo ciasteczka `flaga` | „tak, upublicznij” (zgoda zapisana programem dla commitu d78ecc5); `src/index.js:49` | krok 1 · C1 · C2 |
| Pole `ochrona` w `## Wdrożenie` mówi, że aplikacja jest za flagą | pole z pierwszej publikacji zostało po zgodzie | `CLAUDE.md`, `## Wdrożenie` (pole usunięte w commicie 08b57d6 przed autopilotem) | C3 |
| Opis na górze `CLAUDE.md` mówi, że publikacja idzie za flagą | opis z czasów pierwszej publikacji | `CLAUDE.md:3` | C3 |

**Oczekiwany efekt.**
- `GET /` bez nagłówka obejścia i bez ciasteczka daje 200 z listą treningów; `GET /zdrowie` daje `ok`.
- Worker nie ma tras `/wejscie`, ciasteczka `flaga` ani sprawdzania nagłówka `X-Obejscie`.

**Scenariusz człowieka.**
1. Ania, albo każdy, kto zna adres aplikacji, otwiera go w przeglądarce bez żadnego linku i widzi listę treningów z datą, rodzajem i minutami.
   - Sprawdzenie: strona · stan końcowy: strona odpowiada 200 z listą treningów · sprzątanie: nic nie tworzy

**Kogo dotyczy.** Ania, właścicielka dziennika, i każdy, kto zna adres aplikacji, na komputerze i telefonie w przeglądarce.

**Ograniczenia.**
- `## Wdrożenie`, `## Dostępy` i workflow w `.github/workflows/` zostają bez zmian (pole `ochrona` zdjęto już przed autopilotem).
- Lista treningów, `/zdrowie` i nazwa sprawdzenia na żywo `strona` zostają bez zmian.
- Testy to `node --test`.

**Czego nie robimy.**
- Sumy minut (US-02) ani dopisywania treningów.
- Zmiany sekretu `OBEJSCIE` w hostingu ani pliku w `## Dostępy`.

**Decyzje z góry.**
- Ochrona znika całkowicie, bez żadnego innego ograniczenia dostępu. Źródło: człowiek — odpowiedź „tak, upublicznij” na „Upublicznić?” dla commitu d78ecc5.
  Czego nie będzie: link `/wejscie` przestanie działać i zwróci 404, a nagłówek `X-Obejscie` nie da już żadnej szczególnej odpowiedzi.

**Kryteria akceptacji.**

- **C1.** `src/index.js` nie ma tras `/wejscie`, ciasteczka `flaga`, podpisu HMAC ani odczytu `OBEJSCIE` i `X-Obejscie`; `/` i `/zdrowie` zostają.
  - Sprawdzenie: weryfikator — czyta `src/index.js` i szuka śladów flagi (`wejscie`, `OBEJSCIE`, `x-obejscie`, `flaga`) poza komentarzem o historii
- **C2.** `GET /` bez nagłówka i bez ciasteczka daje 200 z każdym treningiem z `TRENINGI`, `GET /zdrowie` daje `ok`; testy flagi są usunięte, a nowe są w `test/` i w poleceniu z `## Testy w CI`.
  - Sprawdzenie: polecenie `node --test`
  - Zakres testów: bez ekranów
- **C3.** `CLAUDE.md` nie ma pola `ochrona` w `## Wdrożenie`, a opis na górze nie mówi już o publikacji za flagą.
  - Sprawdzenie: weryfikator — czyta `CLAUDE.md`: brak linii `- ochrona:` w `## Wdrożenie`, pozostałe pola bez zmian względem commitu 08b57d6, opis na górze bez „za flagą”

**Ryzyko.** Wysokie. Zmiana dotyka uprawnień: zdejmuje ochronę i od teraz każdy, kto zna adres, widzi stronę.

**Zgodność z piramidą.**
- Po co: pozycja S-02 roadmapy: po „tak” właściciela (roadmapa S-01: „za flagą do „tak” Ani”; odpowiedź przyszła od właściciela przez Maestro) aplikacja jest dostępna pod swoim adresem bez linku, a lista treningów z US-01 i FR-001 jest widoczna bez wchodzenia przez link.
- Zakłady: wzmacnia pierwszą wersję z PRD (US-01, FR-001); nie rusza sumy minut ani dopisywania treningów.
- Granice:
  - Instalacja: nic
  - Pieniądze: nic
  - Dane: nic nie wychodzi poza serwer; strona pokazuje stałą listę przykładowych treningów
  - Terminal człowieka: nic
  - Nieodwracalne przed akceptacją: upublicznienie aplikacji, za zgodą „tak, upublicznij” zapisaną programem dla commitu d78ecc5
  - Tymczasowe na stałe: nic
  - Odrzucone prostsze warianty: (a) zostawić kod flagi i tylko zmienić pole w `## Wdrożenie` — flaga dalej blokowałaby gości; (b) zostawić `/wejscie` jako martwą trasę — martwy kod bez celu
- Najbliżej konfliktu: pierwsza publikacja za flagą do „tak” Ani, przechodzi, bo „tak” padło i jest zapisane programem.
- Niezależny przegląd: 3 słabe uwagi, bez konfliktów do decyzji; poprawione: usunięto kryterium C4, test 404 na `/wejscie` i grep po `narzedzia/` jako zbędne; luka S-02 bez PRD refs w roadmapie zostaje uwagą, nie konfliktem

**Model zagrożenia.**
- Chroni przed: przypadkowym zostawieniem kodu flagi, który blokuje stronę po zgodzie, albo przypadkowym usunięciem listy lub `/zdrowie`.
- Nie chroni przed: celowym ograniczeniem dostępu do strony w hostingu ani ukryciem adresu; po zgodzie każdy, kto zna adres, widzi stronę.

## Pytania do człowieka

- rodzaj: zakres · krok: plan · pytanie: Czy poprawić też CLAUDE.md:22 (opis OBEJSCIE i X-Obejscie w starterach) razem z opisem na górze? (technika) · rekomendacja: zostawić, bo narzedzia/ dalej przekazuje OBEJSCIE, a C3 i Ograniczenia tego nie wymagają · wybór: rekomendacja · rozstrzygnął: agent
- rodzaj: inne · krok: plan · pytanie: Czy komentarz historii na górze src/index.js zostaje? (technika) · rekomendacja: skrócić do jednej linii bez słów flaga, wejscie, OBEJSCIE, X-Obejscie, bo kryterium C1 szuka tych śladów w pliku · wybór: rekomendacja · rozstrzygnął: agent

## Decyzje triage

### context/changes/upublicznienie-d78ecc5/reviews/plan-review.md

- brak ustaleń, więc nic do rozstrzygnięcia; werdykt SOUND

### context/changes/upublicznienie-d78ecc5/reviews/impl-review.md

- F1 — Martwy kod i opis mechanizmu `OBEJSCIE`/`X-Obejscie` poza Workerem (OBSERVATION, narzedzia/lokalnie.js:2,30; narzedzia/na_zywo.js:3,12,15-16; CLAUDE.md:22): AUTO-SKIP (styl): Startery dalej prawdziwie przekazują `OBEJSCIE` i nagłówek, a `CLAUDE.md:22` opisuje to zgodnie ze stanem. Nic się nie psuje przy normalnym używaniu, a plan świadomie zostawił te pliki.
- F2 — Dokumenty `context/foundation/` opisują flagę jako obowiązującą (OBSERVATION, context/foundation/infrastructure.md:6; context/foundation/test-plan.md:15): AUTO-SKIP (styl): Dokumenty opisują stan sprzed zmiany; żadne kryterium C1–C3 ich nie obejmuje, plan wyłączył `context/foundation/` z zakresu, a zachowanie aplikacji się nie zmienia.
