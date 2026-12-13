# Plan wdrożeń — synteza 3 audytów modelu (2026-12-13)

> **Źródła:**
> - **A** — `audyt_rd_struktury_makro.md` (Antigravity, runda 1: benchmark, makro, geopolityka, logika warunkowa) — `C:\Users\Lenovo\.gemini\antigravity\brain\9712d05b-...\`
> - **B** — `audyt_rd_gleboki_v2.md` (Antigravity, runda 2: fact-check, zderzenia złożone, adwokat diabła) — ten sam folder
> - **C** — [`audyt_2026-12-13.md`](audyt_2026-12-13.md) (Claude: krytyka, refleksja, P0–P2, test walidatorem)
>
> **Weryfikacja planu:** Etap 1 i Etap 2 zbudowane na kopii `data.js` i sprawdzone `validate.js`:
> - Etap 1 → **26 węzłów, 40 relacji, 2 pętle, 7/7 OK**, 1 ostrzeżenie (`luka_roi` 5 wejść — znika w Etapie 2),
> - Etap 2 → **30 węzłów, 47 relacji, 5 pętli, 7/7 OK**, 1 ostrzeżenie (`deindustrializacja_ue` 5 wejść — akceptowalne, to wynik).
> - Propozycje odrzucone poniżej też przetestowane — błędy walidatora zacytowane.
>
> **Status:** propozycja do zatwierdzenia. Nic nie jest wdrożone w `data.js`.

---

## 1. Porównanie: co wniósł każdy audyt

### 1a. Konsensus (≥2 z 3 audytów → najwyższa pewność)

| Ustalenie | A | B | C | Wniosek |
|---|:-:|:-:|:-:|---|
| Brak „płaskiej dekady" w `gate_roi` (fałszywa dychotomia) | ✓ | ✓¹ | ✓ | **wdrożyć (Etap 1)** |
| `gate_tajwan` NIE → `spowolnienie` to fałszywa przyczynowość | ✓ | | ✓ | **wdrożyć (Etap 1)** |
| Brak kanału private credit / NBFI | ✓ | | ✓ | wdrożyć (Etap 2) |
| Brak chińskiej deflacji i nadwyżki eksportowej | ✓ | | ✓ | wdrożyć (Etap 2) |
| UE bez hamulca (zbrojenia / zwrot fiskalny) | ✓ | ✓ | ✓ | wdrożyć (Etap 2) |
| Pętla `dodruk_usd ↺+ pulapka_dlugu` | ✓ | | ✓ | **wdrożyć (Etap 1)** |
| `ai_splaca_dlug` obiecuje za dużo → „AI stabilizuje dług" | ✓ | | ✓ | **wdrożyć (Etap 0)** |
| `gate_chiny` w połowie rozstrzygnięta (open-weight to już fakt) | ✓ | | ✓ | wdrożyć (Etap 2) |
| `boom_gpu` zawyżone (realnie ~1,4–2,2% PKB) | | ✓ | ✓ | **wdrożyć (Etap 0)** |
| `ucieczka_kapitalu_ue ┤ dodruk_usd` sprzeczna (z kontrargumentem i z danymi 2025) | | ✓ | ✓ | **wdrożyć (Etap 1)** |
| `dodruk_usd` za późno (~2031); interwencja możliwa 2027–28 | | ✓ | ✓ | **wdrożyć (Etap 0)** |
| *Doom-bias*: `dodruk_usd` ma 16/23 węzłów w stożku | ✓ | ✓ | ✓ | Etap 1–2 (nowe wyniki + przeciwwagi) |
| Węzły-worki `luka_roi`, `dodruk_usd` | ✓ | | ✓ | Etap 2 (rozbicie `luka_roi`) |
| Wynik UE jest regionalny, nie wyklucza wyników USA | ✓ | | ✓ | Etap 3 (pole `scope`) |

¹ B jako „sekwencję zamiast XOR": najpierw korekta CapEx, potem adopcja na tanich halach.

### 1b. Wkład unikalny (tylko 1 audyt)

| Audyt | Ustalenie | Decyzja |
|---|---|---|
| **A** | Paradoks podatkowy: ~80% wpływów USA z pracy, AI rośnie przez marże kapitału | tekst w `ai_splaca_dlug` (Etap 0); kandydat na węzeł `erozja_podatkow` |
| **A** | Dwie fazy dolara w krachu (najpierw *dollar squeeze*, potem deprecjacja) | treść bramki `gate_fed` (Etap 1) |
| **A** | Zapomniany dopisek roboczy w `spowolnienie` („do rozwinięcia w turze Chiny") | **usunąć (Etap 0)** |
| **A** | Kapitał Zatoki Perskiej jako bufor CapEx | tekst w `bariera_energii` (Etap 0) |
| **B** | Twarde liczby: IEA ~945 TWh, ~50% przyrostu od AI (nie 75%); dług publiczny ~100% vs brutto >120%; miedź 27–47 t/MW, kopalnia 15–18 lat | **Etap 0** |
| **B** | `wojna_open_weight` napędza też produktywność firm spoza Big Tech (klasyczny finał bańki) | Etap 2 — przez fakt `tania_inferencja` |
| **B** | `szok_chipow → deindustrializacja_ue` | **Etap 1** |
| **B** | ASIC/TPU, destylacja, BESS — spadek kosztu na zapytanie | Etap 2 — fakt `tania_inferencja` |
| **B** | Sklejone zegary w `surowce_krytyczne` (REE: dni, miedź: lata) | Etap 3 (rozbicie, jeśli budżet pozwoli) |
| **B** | Atrybut `lag` na krawędziach | Etap 3 |
| **C** | Bramka reakcji Fed i wynik „recesja" (brak alternatywy dla dodruku) | **Etap 1** |
| **C** | Niezmiennik 6 uniemożliwia wynik odporny na bramkę (logika AND vs OR) | **Etap 3 — klucz do 2 odłożonych propozycji** |
| **C** | Niejasna semantyka `polarity` (krawędź czy cała pętla) | Etap 3 |
| **C** | „Terafab FEL-EUV" to raczej projekt USA (Musk), nie chiński; prototyp EUV w Chinach (Reuters XII 2025) | **Etap 0** |
| **C** | TIC to wartość rynkowa: „portfel spadł", nie „Japonia sprzedała" | **Etap 0** |
| **C** | `lobbing_agi → spowolnienie` to hipoteza o intencjach, sprzeczna z deregulacyjną polityką USA 2025–26 | **decyzja użytkownika** (pkt 5) |
| **C** | „Inferencja musi stać blisko miast" — słabe (argument to suwerenność danych, nie opóźnienie) | Etap 0 (tekst) |
| **C** | `bariera_energii` napędza naraz `spowolnienie` i `luka_roi` (ukryty XOR) | tekst teraz; bramka tylko przy rozbudowie |

---

## 2. Konflikty między audytami i rozstrzygnięcia

| Temat | Stanowiska | Rozstrzygnięcie | Dlaczego |
|---|---|---|---|
| Ormuz / ropa | C: nowy fakt (P1, „pierwszy do cięcia"); A: świadome pominięcie | **tylko tekst** (`counterargument` w `dodruk_usd` i `deindustrializacja_ue`) | 2 z 3 nie priorytetyzują; budżet 30 węzłów |
| Sprzężenie LNG USA–UE | A: P0 krawędź `bariera_energii → drogi_prad_ue` | **odrzucone jako krawędź** | łamie Niezmiennik 4 (test niżej); kierunek niepewny — fala nowych terminali LNG w USA 2026–28 może *obniżać* ceny w UE (szacunek, do sprawdzenia w IEA Gas Market Report) |
| Szara strefa Tajwanu | A: 3. gałąź → `luka_roi` | **odłożone do Etapu 3** | łamie Niezmiennik 6 (test niżej); wymaga reformy walidatora |
| Japonia TIC | B: liczby OK; C: błąd kategorii | **oba prawdziwe** | liczby zostają, zmienić czasownik („portfel spadł", nie „sprzedała") |
| Raport Draghiego | B: OK; C: zła data | **oba prawdziwe** | wartości OK, data to IX 2024 |
| `zbrojenia_ue` | A: mechanizm; C: fakt | **fakt** | mechanizm bez wejścia nie ma przyczyny; decyzje z 2025 (fundusz Niemiec, NATO 5%, SAFE) są faktami; dług Francji i Włoch → `counterargument` |
| Pętle ujemne | A: `krach_capex ↺− boom_gpu` (Minsky); C: `krach_capex ↺− bariera_energii` | **A** | bardziej fundamentalna; wariant C → tekst w `bariera_energii` |
| Pętle dodatnie | A: `ai_splaca_dlug ↺+ boom_gpu`; C: `krach_capex ↺+ luka_roi`, `recesja ↺+ pulapka` | **A + `recesja ↺+ pulapka`** | `krach ↺+ luka` dubluje istniejącą `dodruk ↺+ luka`; limit 5 pętli dla czytelności |
| `pulapka_dlugu → krach_capex` | C: znak niejednoznaczny (ucieczka do obligacji) | **przepiąć przez `kredyt_prywatny`** | droższe rolowanie długu AI szkodzi zawsze, niezależnie od kierunku rentowności obligacji |
| Nazwa `gate_chiny` | A: dystans frontier 2027–29; C: kontrola eksportu chipów | **A** („Czy Chiny dogonią frontier USA?") | wynik eksportu chipów to wejście tej bramki, nie osobne pytanie |

## 3. Propozycje odrzucone lub odłożone (przetestowane walidatorem)

| Propozycja | Źródło | Wynik testu | Co zamiast |
|---|---|---|---|
| `gate_tajwan` SZARA STREFA → `luka_roi` | A | `Niezmiennik 6: wynik 'dodruk_usd' aktywuje >=2 sprzeczne galezie bramki 'gate_tajwan'` | Etap 3: reforma niezmiennika 6, potem gałąź |
| `gate_tajwan` NIE → `gate_roi` (semantycznie najlepsza) | C | to samo — Niezmiennik 6 | Etap 1: NIE → `skok_produktywnosci`; po Etapie 3 przepiąć na `gate_roi` |
| `surowce_krytyczne → bariera_energii` | B | `Niezmiennik 4: fact 'bariera_energii' nie moze miec krawedzi wchodzacych` | tekst w `bariera_energii` (miedź i REE blokują transformatory) |
| `bariera_energii → drogi_prad_ue` (LNG) | A | `Niezmiennik 4: fact 'drogi_prad_ue' ...` | tekst w `drogi_prad_ue` z kontrargumentem o fali LNG |
| `ropa_ciesniny` jako fakt | C | walidator OK, ale budżet | tekst (pkt 2) |
| `erozja_podatkow` jako mechanizm | A | walidator OK, ale 31. węzeł | tekst w `ai_splaca_dlug`; zamiana za inny węzeł, jeśli zechcesz |

---

## 4. Plan wdrożeń (etapy)

Każdy etap = osobna gałąź → `node 03_skrypty/validate.js` → podgląd w przeglądarce → commit → Twoja zgoda na merge do `main`.

### Etap 0 — Higiena faktów (bez zmiany struktury grafu)
Gałąź: `fix/fakty-audyt`. Zmienia tylko teksty (`metrics`, `details`, `hover`, `counterargument`, `horizon`, `label`).

| Węzeł | Zmiana | Do potwierdzenia w źródle |
|---|---|---|
| `boom_gpu` | CapEx Big Tech ~1,4–2,2% PKB USA (szczyt *run-rate* ~2,8%); gorączka kolejowa 1847 ~6–7% PKB — wyższa, nie niższa; „2–3 lata" amortyzacji oznaczyć jako szacunek sporny | 10-K hyperscalerów, BEA |
| `bariera_energii` | ~945 TWh w 2030 (z ~415 TWh w 2024); akceleratory AI ~połowa przyrostu; „blisko miast" → suwerenność danych; Zatoka Perska w kontrargumencie; tekst: miedź i REE blokują transformatory | IEA *Energy and AI* (IV 2025) |
| `pulapka_dlugu` | rozdzielić dług publiczny (~100% PKB, CBO) od brutto (>120%, Treasury); odsetki netto ~1,05–1,10 bln; hover: „portfel Japonii spadł o >120 mld (wartość rynkowa)" | CBO Monthly Budget Review X 2026, TIC |
| `dodruk_usd` | horyzont `~2028` (start interwencji), skutki inflacyjne do 2031; w `details` dwie fazy dolara (A); Ormuz w kontrargumencie | — |
| `blokada_asml` | usunąć „Terafab"; dodać chiński prototyp EUV (Reuters, XII 2025, cel ~2028); zmienność kontroli eksportu (H20, H200) | Reuters, BIS (Commerce) |
| `drogi_prad_ue` | Draghi = IX 2024; tekst o LNG z kontrargumentem | Raport Draghiego |
| `monopol_tsmc` | „~90%" z datą danych (BCG/SIA 2021) | BCG/SIA |
| `surowce_krytyczne` | 27–47 t/MW; kopalnia 15–18 lat; status zawieszenia chińskich kontroli z X 2025 | S&P Global, MOFCOM |
| `spowolnienie` | usunąć metrykę „Status: do rozwinięcia…" i dopisek w `hover` | — |
| `ai_splaca_dlug` | label „AI stabilizuje dług USA", horyzont `~2031`; paradoks podatkowy (A) w kontrargumencie | CBO (wpływ produktywności na deficyt) |
| 3 bramki | uzupełnić `sources: []` | — |

**Kryterium odbioru:** walidator 7/7; każda liczba ma źródło albo dopisek „szacunek".

### Etap 1 — P0: poprawki logiki (23 → 26 węzłów)
Gałąź: `feat/p0-logika`. Przetestowane: 26 węzłów, 40 relacji, 2 pętle, 7/7.

| # | Zmiana | Typ | Logika |
|---|---|---|---|
| 1.1 | `plaska_dekada` „Płaska dekada bez krachu" (`~2031`) + `gate_roi → plaska_dekada` („CZĘŚCIOWO: ROI ≈ koszt kapitału") | outcome + branch | wzrost 1–2%/rok, bez krachu i bez spłaty długu; w `details` sekwencja B (korekta → adopcja na tanich halach) |
| 1.2 | usunąć `gate_tajwan → spowolnienie`; dodać `gate_tajwan → skok_produktywnosci` („NIE: ciągłość dostaw") | branch | status quo to warunek skalowania, nie przyczyna hamowania |
| 1.3 | usunąć `krach_capex → dodruk_usd`; dodać `gate_fed` „Recesja czy ratunek Fed?", `recesja_oczyszczenie` (`~2029`), `krach_capex → gate_fed`, gałęzie RATUNEK → `dodruk_usd`, RECESJA → `recesja_oczyszczenie` | gate + outcome | Fed reaguje na recesję, inflację i presję polityczną; recesja z oczyszczeniem to realna alternatywa |
| 1.4 | usunąć `ucieczka_kapitalu_ue ┤ dodruk_usd` → tekst w kontrargumencie | — | hamulec znika dokładnie w chwili próby (B); w 2025 kapitał płynął odwrotnie (C) |
| 1.5 | `szok_chipow → deindustrializacja_ue` | drives | blokada Tajwanu odcina też elektronikę dla fabryk UE |
| 1.6 | `dodruk_usd ↺+ pulapka_dlugu` | feedback +1 | inflacja → premia terminowa → droższe rolowanie długu |

### Etap 2 — P1: białe plamy i przeciwwaga doom-biasu (26 → 30 węzłów)
Gałąź: `feat/p1-biale-plamy`. Przetestowane: 30 węzłów, 47 relacji, 5 pętli, 7/7.

| # | Zmiana | Typ | Logika |
|---|---|---|---|
| 2.1 | rozbić `luka_roi`: zostaje jako koszty („Drogie hale i opóźnienia": bariera, NIMBY, surowce) + nowy `kompresja_marz` „Kompresja marż AI" (`gate_roi` NIE, `wojna_open_weight`, `gate_chiny` TAK) → `krach_capex` | mechanism | koszty fizyczne ≠ przychody; bez rozbicia `luka_roi` miałaby po Etapie 2 aż 7 wejść (test) |
| 2.2 | `kredyt_prywatny` „Dźwignia private credit AI": `boom_gpu →`, `pulapka_dlugu →` (zamiast `pulapka_dlugu → krach_capex`), `→ krach_capex` | mechanism | SPV i dług zamieniają korektę akcji w zdarzenie kredytowe |
| 2.3 | `wojna_open_weight` mechanism → **fact**; `gate_chiny` → „Czy Chiny dogonią frontier USA?": TAK → `kompresja_marz`, NIE → `spowolnienie` | rola + branch | wojna cenowa już trwa; otwarte jest tylko pytanie o dystans na frontier |
| 2.4 | `nadwyzka_chin` „Chińska nadwyżka eksportowa" → `deindustrializacja_ue` | fact | deflacyjny eksport (EV, stal, chemia) wypiera przemysł UE |
| 2.5 | `zbrojenia_ue` „Fiskalny zwrot zbrojeniowy UE" ┤ `deindustrializacja_ue` | fact, blocks | fundusz Niemiec, NATO 5%, SAFE; dług Francji i Włoch w kontrargumencie |
| 2.6 | `tania_inferencja` „Spadek kosztu inferencji" → `skok_produktywnosci`, ┤ `luka_roi` | fact | ASIC/TPU, destylacja, open-weight tną koszt na zapytanie — jedyna dodatnia siła po stronie podaży |
| 2.7 | usunąć `protesty_nimby ┤ skok_produktywnosci` | — | dubluje kanał przez `luka_roi`; zbija gęstość `skok_produktywnosci` |
| 2.8 | **(decyzja)** usunąć `lobbing_agi` → treść do kontrargumentu `spowolnienie` | — | najsłabsza ścieżka; zwalnia 30. miejsce w budżecie |
| 2.9 | pętle `krach_capex ↺− boom_gpu` (Minsky), `ai_splaca_dlug ↺+ boom_gpu` (Jevons/CapEx), `recesja_oczyszczenie ↺+ pulapka_dlugu` (stabilizatory) | feedback | zamykają realne cykle (sprawdzone) |

**Efekt na doom-bias:** stożek wsparcia `dodruk_usd` spada z 70% do 63% węzłów (16/23 → 19/30). Wyników nie-kryzysowych jest 3 z 6 zamiast 2 z 4. Asymetria zostaje, bo w danych naprawdę jest więcej kanałów kryzysu niż wzrostu. To w porządku, jeśli jest jawne.

### Etap 3 — P2: schemat i walidator (opcjonalnie, po Etapie 2)
Gałąź: `feat/walidator-v2`. Wymaga testów walidatora na celowo błędnych grafach (`03_skrypty/testy/`).

| # | Zmiana | Co odblokowuje |
|---|---|---|
| 3.1 | Niezmiennik 6 → błąd tylko, gdy wynik jest **nieosiągalny** przy każdym przypisaniu gałęzi; widok wyniku liczony per scenariusz bramek | szara strefa Tajwanu (A), `gate_tajwan` NIE → `gate_roi` (C) |
| 3.2 | `polarity` = znak całej pętli (iloczyn znaków); walidator liczy go sam i porównuje z deklaracją | koniec dwuznaczności |
| 3.3 | pole `scope: "global" \| "regional"` na outcome'ach | rozdziela oś USA–AI od skutków dla UE |
| 3.4 | atrybut `lag: "0-1r" \| "2-4l" \| "5-10l"` na krawędziach | błędy sekwencji czasowej (B) |
| 3.5 | rozbić `surowce_krytyczne` na `licencje_ree` i `deficyt_miedzi` (jeśli budżet > 30) | sklejone zegary (B) |

---

## 5. Decyzje do podjęcia (przed Etapem 2)

1. **`lobbing_agi`** — usunąć jako węzeł (treść do kontrargumentu `spowolnienie`) czy zostawić? Zostawienie = 31 węzłów albo rezygnacja z `tania_inferencja`.
2. **`erozja_podatkow`** (A) — tekst czy węzeł w zamian za inny?
3. **Etap 3** — robić reformę walidatora teraz, czy dopiero gdy graf przestanie się mieścić w obecnych regułach?

## 6. Kolejność działania

1. Etap 0 → walidator → podgląd → commit → merge (po Twojej zgodzie).
2. Etap 1 → to samo. Po merge zaktualizować `MAPA.md` i wpisać decyzję do `DECYZJE.md`.
3. Twoje decyzje z pkt 5 → Etap 2.
4. Etap 3 tylko wtedy, gdy chcesz szarej strefy Tajwanu albo prawdopodobieństw scenariuszy.

## 7. Ryzyka

1. **Czytelność przy 30 węzłach** (Etap 2 to górna granica). Jeśli podgląd w przeglądarce się zapcha, pierwszy do cofnięcia jest `kredyt_prywatny` (kanał można opisać w `krach_capex`).
2. **Liczby po VI 2026** (TIC IX 2026, finalne CBO FY2026) podaje tylko B. C nie mógł ich potwierdzić — sprawdzić u źródła przed Etapem 0.
