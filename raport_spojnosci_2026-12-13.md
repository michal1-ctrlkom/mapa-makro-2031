# Raport spójności i plan napraw (2026-12-13)

> **Zakres:** cały projekt — `03_skrypty/data.js` (30 węzłów, 52 relacje, 5 pętli), `validate.js`, `index.html` (warstwa „prawdopodobieństwa” i Trending News), pomiar `02_robocze/pomiar_tygodnia/2026-12-13/`, dokumenty `.md`.
> **Metoda:** (1) kontrola wewnętrzna skryptem (arytmetyka, powtarzające się liczby, reguły z `AGENTS.md`), (2) weryfikacja kluczowych liczb w źródłach (wyszukiwanie 2026-12-13), (3) przegląd logiki krawędzi i sygnałów, (4) `node validate.js` → 7/7 OK, 4 ostrzeżenia o gęstości.
> **Granice:** nie sprawdzałem wszystkich ~60 metryk; poniżej wyraźnie rozdzielam: ✅ potwierdzone źródłem, ❌ błąd, ⚠️ niezweryfikowane / do sprawdzenia.
> **Status (2026-12-13):** Etapy 0, 1 i 2 opublikowane na `main`; Etap 4 założony (`DZIENNIK_PROGNOZ.md`, 11 pytań, pierwsze rozliczenie 2027-03-31). Czekają Etap 3 (ostrzeżenia o źródłach i etykietach) i 5 (porządki).

---

## 1. Główne wnioski (dla pośpiesznych)

1. **Szkielet jest dobry i zostaje.** Role węzłów, znaki krawędzi, bramki, pętle, kontrargumenty i walidator to mocna, rzadka rama. Plan niczego nie burzy — dokłada uczciwość pomiaru i dyscyplinę źródeł.
2. **Największy błąd to warstwa „prawdopodobieństwa”.** `raport.md` sam mówi, że wynik to *zgodność bieżących danych*, a strona pokazuje go jako „~80% prawd.”. Wykluczające się scenariusze USA sumują się do **193%**; recesja „70%” przy rynku Kalshi **28%**.
3. **Struktura grafu nadal przechyla wnioski ku katastrofie.** `dodruk_usd` ma 3 bezpośrednie napędy omijające bramkę Fed i 0 hamulców; `recesja_oczyszczenie` tylko 1 wejście; `plaska_dekada` 1 napęd i 1 hamulec. Bramka `gate_fed` jest więc dla dodruku dekoracją.
4. **Fakty są w większości trafne, ale z kilkoma realnymi błędami:** arytmetyka CapEx/PKB, „8–12 lat” paradoksu Solowa (w historii: dekady), PIT ≠ podatek od pracy, dwie etykiety mieszające kategorie, jedna liczba bez pokrycia (34% private credit).
5. **Źródła są słabym punktem.** 27 z 45 linków to strony główne instytucji — reguła 5 z `AGENTS.md` jest łamana, choć same liczby często da się potwierdzić.
6. **Do przewidywania potrzebny jest dziennik prognoz.** Bez zapisanych, rozliczalnych prognoz nie da się sprawdzić, czy mapa cokolwiek przewiduje.

---

## 2. Weryfikacja faktów

### 2a. ❌ Błędy do poprawy

| Węzeł / krawędź | Jest | Problem | Poprawka |
|---|---|---|---|
| `boom_gpu` | „730–900 mld USD/rok (1,4–2,2% PKB)” | Arytmetyka: PKB nominalny USA ≈ 33 bln USD (BEA, Q3 2026) → 730–900 mld to **2,2–2,7%**, nie 1,4–2,2%. Wielka czwórka 2026: ~700–725 mld (Amazon ~200, Alphabet 180–190, Microsoft ~190, Meta 130–145). | „~700–725 mld USD (wielka czwórka, 2026) ≈ 2,1–2,2% PKB; z Oracle/CoreWeave więcej”. Ta sama liczba w `hover`, `metrics` i `logic` krawędzi `boom_gpu → kredyt_prywatny`. |
| `skok_produktywnosci` (kontrargument), `gate_roi → luka_roi` | „między przełomem a skokiem PKB mijało 8–12 lat” | P. David (1990), David i Wright: elektryfikacja → ok. **3 dekady** pauzy produktywności w przemyśle USA; komputery → ok. 20 lat (1970–1995). | „historycznie 15–30 lat (elektryfikacja, komputery)”; gałąź NIE: „adopcja zajmie ponad dekadę”. |
| `erozja_podatkow_pracy` + krawędź `skok_produktywnosci → erozja_podatkow_pracy` | „~80% wpływów z opodatkowania pracy (PIT/payroll)”, „przesuwa dochód z płac (wysoki PIT) na zyski (niski CIT)” | PIT obejmuje też dywidendy i zyski kapitałowe — to nie jest czysty podatek od pracy. Zysk firmy po CIT trafia do akcjonariuszy, którzy płacą PIT. Kierunek prawdopodobny, skala przesadzona. | „~85% wpływów to PIT + składki od płac (CBO, do potwierdzenia); zastępowanie płac zyskami kapitałowymi obniża efektywną stawkę (składki, odroczenie, zagraniczni akcjonariusze)”. |
| krawędź `demografia_klincz → dodruk_usd` | etykieta „sztywny deficyt 75–80%” | 75–80% to udział wydatków obowiązkowych + odsetek w **budżecie**, nie deficyt. | „sztywne 75–80% budżetu”. |
| krawędź `zbrojenia_ue ┤ deindustrializacja_ue` | „impuls zbrojeniowy 650+ mld” | 500 mld EUR to niemiecki fundusz **infrastrukturalny** (12 lat, w tym 100 mld na klimat), a nie zbrojeniowy; 150 mld SAFE to pożyczki. Sumowanie różnych kategorii. | „impuls fiskalny UE”. Liczby zostają w `metrics`, osobno. |
| `kredyt_prywatny` | „~34% globalnego rynku private credit” (hover: „~34% globalnych umów”) | Dwie różne miary w dwóch polach; żadne źródło nie potwierdza 34%. Potwierdzone jest: >120 mld USD w SPV (Bloomberg, BIS QR III 2026) i ~125 mld USD umów finansowania centrów danych w 2025 (UBS). | Usunąć 34%. Wstawić „>120 mld USD w SPV (BIS, III 2026)”. |
| `lobbing_agi` | dowód: „Anthropic RSP” | Źródło opisuje dobrowolne zobowiązania firmy, a nie lobbing za licencjami. Źródło nie wspiera tezy. | Oznaczyć węzeł jako **hipotezę** (pole `confidence: "hipoteza"`) albo podać źródło o lobbingu. Decyzja użytkownika (zgodnie z planem wdrożeń, pkt 5). |
| `drogi_prad_ue` | „0,18–0,20 vs 0,075 EUR/kWh (~2–2,5×)” | Podane liczby dają 2,4–2,7×. BNEF 2025: Niemcy 226 vs USA 110 USD/MWh ≈ 2,05×; IEA: hurt UE ≈ 2× USA, ~50% powyżej Chin. | Zostawić „~2×” z BNEF/IEA, usunąć niespójne kwoty EUR albo podać ich źródło. |
| `surowce_krytyczne` | „1 MW hali AI wymaga 27–47 ton miedzi” | Najczęstszy benchmark: **27 t/MW** (studium Microsoft Chicago); Bloomberg Intelligence 27–33; zakres 20–35. Górna granica 47 bez źródła. | „~20–35 t/MW (najczęściej ~27)”. |
| `blokada_asml` (details) | „w odróżnieniu od amerykańskiego projektu Terafab FEL-EUV Muska” | Niezweryfikowane i niepotrzebne dla mapy (Terafab to planowana fabryka chipów; FEL-EUV to inna inicjatywa). | Usunąć dopisek. |

### 2b. ⚠️ Prawda, ale nieaktualne lub niejednoznaczne

| Węzeł | Uwaga | Poprawka |
|---|---|---|
| `surowce_krytyczne` | Licencje z IV 2025 (7 metali REE) **nadal obowiązują**. Zaostrzenia z X 2025 zawieszono — MOFCOM (komunikat 58/2026, 9 XI 2026) przedłużył zawieszenie tylko **do 10 I 2027**. | Wpisać datę. To tykający termin: dobry sygnał do śledzenia i kandydat do dziennika prognoz. |
| `pulapka_dlugu` (kontrargument) | „~76% długu trzymają podmioty krajowe i Fed” | Doprecyzować bazę: ~76% długu **brutto**; z długu w rękach publicznych zagranica ma ok. 30%. |
| `pulapka_dlugu` | TIC: XII'25 1185,5 i II'26 1239,3 ✅; VIII'26 1068,3 ✅; IX'26 1,063 bln — nie znalazłem tej publikacji. | Zostawić, dodać głęboki link do tabeli TIC (slt_table5). |
| `pulapka_dlugu` | „słaby jen (>160/USD)” | Kurs bieżący niesprawdzony. | Sprawdzić przed publikacją albo napisać „okresowo >160”. |
| `bariera_energii` | „Chiny mają ~60% światowych mocy transformatorów” | Liczba powtarzana szeroko, przypisywana IEA, ale w wynikach tylko ze źródeł chińskich. Czas oczekiwania w USA: NERC 2024 80–210 tyg., średnio ~120 ✅. | Oznaczyć jako szacunek, dopóki nie ma dokumentu IEA. |
| `wojna_open_weight` | „cięcia cen API o 50–80%” | Tylko link do strony głównej OpenRouter. | Dodać konkretne źródło albo oznaczyć jako szacunek. |
| `01_technologia_i_ai.md` | „3,2–4% PKB, 900 mld–1,2 bln USD”, link `[[mapa.canvas]]` | Sprzeczne z `data.js` i nieaktualne. | Dodać na górze notkę „liczby nieaktualne, obowiązuje `data.js`” albo zaktualizować. |

### 2c. ✅ Potwierdzone (źródła do wpisania jako głębokie linki)

- **OASI:** wyczerpanie w IV kw. 2032, łącznie OASDI III kw. 2034 — [Raport Powierników SSA 2026](https://www.ssa.gov/oact/TR/2026/II_A_highlights.html).
- **Deficyt FY2026:** ~2,0 bln USD (Treasury 1,992 bln); wpływy ~5,4 bln, więc odsetki 1,05–1,10 bln ≈ 19–20% wpływów — [CBO Monthly Budget Review FY2026](https://www.cbo.gov/publication/61986). Ostatecznych odsetek netto za FY2026 nie znalazłem.
- **PKB nominalny Q3 2026:** ~33,0 bln USD (szacunek wstępny), realny wzrost 4,3% ann. (drugi szacunek) — [BEA](https://www.bea.gov/news/2026/gdp-second-estimate-and-corporate-profits-3rd-quarter-2026).
- **CapEx wielkiej czwórki 2026:** ~700–725 mld USD — [Yahoo Finance / FT](https://finance.yahoo.com/markets/article/magnificent-7-earnings-rush-reveals-ai-spending-surge-with-hyperscaler-capex-set-to-reach-725-billion-in-2026-224901707.html).
- **SPV >120 mld USD:** [BIS Quarterly Review, III 2026](https://www.bis.org/publ/qtrpdf/r_qt2603u.htm), [Bloomberg](https://www.bloomberg.com/news/articles/2026-03-16/ai-hyperscalers-shadow-borrowing-bolsters-private-credit-risks).
- **Japonia w TIC:** [Treasury TIC, tabela 5](https://ticdata.treasury.gov/resource-center/data-chart-center/tic/Documents/slt_table5.html).
- **REE, zawieszenie do 10 I 2027:** [US News / Reuters, 9 XI 2026](https://www.usnews.com/news/world/articles/2026-11-09/china-extends-suspension-of-new-rare-earth-controls-until-january).
- **Miedź 27 t/MW:** [Bloomberg Professional](https://www.bloomberg.com/professional/insights/commodities/copper-demand-is-set-for-data-center-boost).
- **Ceny prądu ~2× USA:** [IEA Electricity 2026 – Prices](https://iea.org/reports/electricity-2026/prices), [BNEF](https://about.bnef.com/insights/finance/us-consumers-still-pay-less-for-power-than-europe-despite-price-hike-headlines/).
- **Paradoks Solowa / dynamo:** [P. David 1990, „The Dynamo and the Computer” (PDF)](https://www.gwern.net/doc/economics/automation/1990-david.pdf).
- **Bez zmian (zgodne z wcześniejszym audytem):** IEA 415 → ~945 TWh (2024 → 2030), TSMC ~90%, REE 91% / magnesy 94%, Reuters o chińskim prototypie EUV, NATO 5%, niemiecka reforma hamulca długu, SAFE 150 mld EUR.

### 2d. Źródła ogólnie
27 z 45 linków prowadzi na stronę główną (`cbo.gov`, `bis.org`, `rand.org`…). Tego nie da się sprawdzić. Każda liczba w `metrics` potrzebuje głębokiego linku albo dopisku „szacunek”.

---

## 3. Logika grafu

### 3a. ❌ Asymetria, która przesądza wnioski
| Wynik | Wejścia (bez pętli) |
|---|---|
| `dodruk_usd` | `pulapka_dlugu` (napęd), `demografia_klincz` (napęd), `szok_chipow` (napęd), `gate_fed` RATUNEK — **0 hamulców** |
| `recesja_oczyszczenie` | tylko `gate_fed` RECESJA |
| `plaska_dekada` | `gate_roi` CZĘŚCIOWO + hamulec `pulapka_dlugu` |
| `ai_splaca_dlug` | 1 napęd + **4 hamulce** |

Dodruk jest osiągalny z pominięciem decyzji Fed, więc bramka nie działa jako bramka. W widoku scenariusza dodruk dostaje 18 węzłów, a płaska dekada 3. Wizualna „waga” jest odwrotna niż własny pomiar sygnałów.

**Naprawa bez burzenia struktury:** trzy bezpośrednie napędy `→ dodruk_usd` przepiąć na `→ gate_fed` (to presje na decyzję Fed, nie jej wynik). Dodać hamulec `niezaleznosc_fed` ┤ `dodruk_usd`, ale dopiero jeśli wyniknie z rozmowy (reguła 4). Wtedy oba wyniki Fed mają tę samą drogę.

### 3b. Mniejsze niespójności
- `protesty_nimby ┤ skok_produktywnosci` — `logic` mówi o „zwrocie z inwestycji”, a ten wpływ jest już w `protesty_nimby → luka_roi`. Krawędź dubluje sens → usunąć albo przepisać.
- `bariera_energii` napędza naraz `spowolnienie` (rzadkość chroni marże) i `luka_roi` (koszty rosną). To ukryte rozwidlenie zgłoszone już w audycie i nadal nie rozwiązane. Na razie dopisać to w `details`, bramkę dodać tylko, gdy temat wróci.
- `gate_chiny` — gałąź NIE (open-weight) jest już faktem z 2025. Bramka pyta o przyszłość, a jedna gałąź się już wydarzyła. Doprecyzować `hover`: pytanie dotyczy **kolejnej generacji** (2027–2029).
- `polarity` pętli — nadal nie wiadomo, czy to znak krawędzi, czy całej pętli (audyt P2-2). Zapisać definicję w `AGENTS.md`.
- Wyniki nie są pogrupowane. Rodzina USA–AI (4 wyniki z bramek `gate_roi` / `gate_fed`) wyklucza się nawzajem, `deindustrializacja_ue` jest regionalna, a `spowolnienie` to osobna oś. Bez grup żadna liczba przy wynikach nie ma sensu (audyt P2-3).

### 3c. Reguły czytelności z `AGENTS.md`
- 4 etykiety węzłów łamią regułę „bez nawiasów / max 5 słów”: `blokada_asml`, `surowce_krytyczne`, `erozja_podatkow_pracy`, `ucieczka_kapitalu_ue` (6 słów).
- 23 z 52 etykiet krawędzi mają 4–5 słów (limit 2–3).
- Walidator tego nie sprawdza → dodać ostrzeżenia, nie błędy.

---

## 4. Warstwa pomiaru (sygnały i Trending News)

### 4a. ❌ „Prawdopodobieństwo”
- `data.js` zapisuje `prob`; `index.html` pokazuje „~X% prawd.” i legendę „ciemniejszy = wyższe prawd.”.
- Rodzina USA sumuje się do 1,93. `deindustrializacja_ue: 1.00` mierzy trend trwający od ~2018, a nie stan w 2030.

### 4b. ❌ Definicje sygnałów
| Sygnał | Problem |
|---|---|
| „Fed zacieśnia **mimo słabnącego rynku pracy**” | Test nie sprawdza rynku pracy; bezrobocie spadło o 0,3 pkt w 6 mies. Nazwa obiecuje więcej, niż test mierzy. |
| „Brak krachu”, „Brak cudu produktywności” | Sygnały-zaprzeczenia: zapalają się, gdy nic się nie dzieje → płaska dekada prawie zawsze wysoko. |
| Dolar +5,5% | Liczy się na plus dla recesji i na minus dla dodruku → te same dane policzone podwójnie. |
| Brak NFCI | Warunki finansowe są **luźne** (NFCI −0,42), co przeczy recesji — dane są pobrane, ale niewykorzystane. |
| Kalshi recesja 28% | Najlepsza dostępna kotwica rynkowa, a ma tę samą wagę co każdy inny sygnał. |
| `signalNote` | `plaska_dekada` wymienia „CPI 3,7%”, czyli sygnał **zgaszony**; `recesja` pomija Kalshi 28%. |

### 4c. Trending News
Mierzy uwagę (wyświetlenia Wikipedii), nie wagę przyczynową — to uczciwe, jeśli tak jest opisane. Część przypisań haseł jest chybiona: `plaska_dekada` ↔ „Stagflation” (to inne zjawisko), `szok_chipow` ↔ „DRAM” (boom cen pamięci ≠ blokada Tajwanu), `zbrojenia_ue` ↔ „NATO” (cały sojusz). Poprawić przypisania przy następnym pomiarze.

---

## 5. Dokumenty
- `MAPA.md`: „51 relacji” (jest 52) i „gałąź audyt/… → po akceptacji merge” (v2.0 jest już na `main`).
- `audyt_2026-12-13.md` i `plan_wdrozen_2026-12-13.md`: status „nic nie jest wdrożone” — nieaktualny, Etapy 0–2 weszły w v2.0.
- `01_technologia_i_ai.md`: patrz 2b.

---

## 6. Plan napraw (od najtańszego; każdy etap kończy się `node 03_skrypty/validate.js` i podglądem w przeglądarce)

### Etap 0 — Fakty i teksty (tylko `data.js`, zero zmian struktury)
- [x] 0.1 Poprawki z tabeli 2a (10 pozycji).
- [x] 0.2 Aktualizacje z 2b (REE do 10 I 2027, baza 76%, transformatory jako szacunek).
- [~] 0.3 Głębokie linki z 2c w miejsce stron głównych; brak linku → dopisek „(szacunek)” w metryce. *Zrobione dla zweryfikowanych liczb (8 węzłów); pozostałe strony główne wypisze ostrzeżenie walidatora z Etapu 3.*
- [x] 0.4 Etykiety: 4 węzły bez nawiasów i ≤5 słów; skrócić najdłuższe etykiety krawędzi do 2–3 słów (pełna treść zostaje w `logic`). *Etykiety gałęzi bramek (`condition`) bez zmian; `spowolnienie` → „Kontrolowane spowolnienie AI” (miejsce na znacznik rodziny na kafelku).*

### Etap 1 — Uczciwy pomiar (droga A; `data.js` + `index.html` + skrypt sygnałów)
- [x] 1.1 Pole `prob` → `signals: { score, of, date }`. Strona pokazuje „sygnały dziś: 4/5 (2026-12-13)”, bez procentów i bez słowa „prawdopodobieństwo”. Legenda: „ciemniejszy = więcej zapalonych sygnałów dziś”. Wygląd kafelków bez zmian.
- [x] 1.2 Pole `family` przy wynikach: `usa_ai` (wykluczające się), `ue` (regionalny), `tempo` (`spowolnienie`). Na kartach mała etykieta rodziny.
- [x] 1.3 Naprawić sygnały z 4b: nazwa = test, dodać NFCI, dolar tylko raz, sygnały-zaprzeczenia zastąpić warunkami dodatnimi (np. „wzrost 1–2,5% **przez 4 kwartały**”), `signalNote` generowany ze skryptu zamiast ręcznie.
- [x] 1.4 Kalshi „recesja 2027” jako osobna kotwica rynkowa na karcie recesji („rynek: 28%”), nie jako 1/5 punktów.

### Etap 2 — Logika grafu (małe przepięcia, ta sama rama)
- [x] 2.1 Przepiąć `pulapka_dlugu`, `demografia_klincz`, `szok_chipow` z `→ dodruk_usd` na `→ gate_fed` (3a).
- [x] 2.2 Usunąć albo przepisać `protesty_nimby ┤ skok_produktywnosci`. *Usunięta (dubel `protesty_nimby → luka_roi`).*
- [x] 2.3 Doprecyzować `gate_chiny` (kolejna generacja 2027–2029) i opis rozwidlenia w `bariera_energii`.
- [x] 2.4 Zdefiniować `polarity` w `AGENTS.md` (proponuję: znak całej pętli). *Wszystkie 5 pętli jest zgodnych z tą definicją; panel boczny pisze „pętla wzmacniająca / równoważąca”.*

### Etap 3 — Walidator jako strażnik jakości (`validate.js`, tylko ostrzeżenia)
- [x] 3.1 Ostrzeżenie: etykieta węzła z nawiasem lub >5 słów; krawędź >3 słów. *Zrobione 2026-12-14 (audyt holistyczny).*
- [x] 3.2 Ostrzeżenie: źródło będące stroną główną; metryka z liczbą bez źródła i bez „(szacunek)”. *Zrobione 2026-12-14 dla stron głównych; metryk bez źródła obecnie brak (sprawdzone skryptem).*
- [x] 3.3 Błąd: wynik bez `family`; ostrzeżenie: wynik ma bezpośredni napęd, który omija bramkę tej samej rodziny. *Zrobione przy Etapach 1–2. Ostrzeżenie zostaje dla `spowolnienie` (`bariera_energii`, `lobbing_agi` → bez bramki) — do decyzji, czy to niezależne drogi (LUB), czy potrzebna bramka tempa.*
- [ ] 3.4 (później) audyt P2-1: niezmiennik 6 dopuszczający wynik odporny na bramkę.

### Etap 4 — Dziennik prognoz (droga C; najpierw prototyp w `.md`, bez kodu)
- [x] 4.1 `DZIENNIK_PROGNOZ.md`: 8–10 pytań TAK/NIE z datą rozstrzygnięcia i źródłem rozstrzygnięcia, Twoje prawdopodobieństwo i data wpisu. Przykłady: „Czy Chiny przywrócą zaostrzenia REE z X 2025 przed 2027-03-31?”, „Czy spread HY przekroczy 5% przed 2027-12-31?”, „Czy NBER ogłosi recesję zaczynającą się w 2027?”, „Czy bilans Fed wzrośnie o >5% r/r przed 2028?”.
- [x] 4.2 Każde pytanie przypisane do scenariusza (który wynik wspiera).
- [ ] 4.3 Rozliczanie co kwartał wynikiem Briera. Skrypt dopiero po 2–3 rozliczeniach ręcznych (twarda bramka prototypu z globalnego `AGENTS.md`).

### Etap 5 — Porządki dokumentów
- [ ] 5.1 `MAPA.md`, statusy `audyt_…` i `plan_wdrozen_…`, notka w `01_technologia_i_ai.md`.

**Kolejność:** 0 → 1 → 2 → 3 na jednej gałęzi, każdy etap osobnym commitem; 4 niezależnie (sam plik `.md`); merge do `main` (i publikacja) dopiero po Twoim przeglądzie wizualnym.

## 7. Ryzyka
1. **Etap 1 zmienia to, co widzi odbiorca opublikowanej strony.** Trzeba zachować jakość kafelków (ten sam monochromatyczny gradient, tylko inne znaczenie i podpis). Test: wizualny podgląd przed merge.
2. **Dziennik prognoz działa tylko z dyscypliną.** Nierozliczane pytania nic nie dają; dlatego najpierw 8–10 pytań i kwartalny rytm, bez automatyzacji.
