# Dziennik prognoz

> **Po co:** mapa porządkuje myślenie, ale sama niczego nie przewiduje. Dziennik sprawdza, czy umiemy przewidywać: zapisujemy prawdopodobieństwo **zanim** znamy wynik, a potem je rozliczamy.
> **Rozliczanie:** co kwartał (najbliższe: **2027-03-31**), wynikiem Briera.
> **Plan:** Etap 4 z `raport_spojnosci_2026-12-13.md`. Skrypt do liczenia dopiero po 2–3 rozliczeniach ręcznych.
> **Okno na stronie (od 2026-12-14):** te same pytania są w `03_skrypty/data.js` (`forecasts`) i w oknie „Twoje prognozy” na mapie. Przy rozliczeniu wpisz wynik w obu miejscach: `outcome: 1/0` w `data.js` i wiersz w tabeli „Rozliczenia” poniżej.

## Zasady
1. Każde pytanie jest TAK/NIE, ma datę rozstrzygnięcia i źródło, które jednoznacznie je rozstrzyga.
2. **Raz zapisanego prawdopodobieństwa nie poprawiamy.** Zmiana zdania = nowy wiersz z nową datą w sekcji „Aktualizacje”.
3. Prawdopodobieństwo w procentach, od 1 do 99 (0 i 100 nie istnieją w prognozach).
4. Trzech prognozujących: **Ty**, **Claude** i — gdzie istnieje — **rynek** (Kalshi, środek bid/ask). Porównanie pokaże, czy któryś z nas jest lepszy od rynku.
5. Każde pytanie wskazuje scenariusz mapy, który wspiera odpowiedź TAK. Po rozliczeniu widać, które scenariusze się „zapalały”, a które były przesadzone.

## Jak liczyć wynik Briera
Dla każdego rozstrzygniętego pytania: `(p − wynik)²`, gdzie `p` to prawdopodobieństwo jako ułamek (np. 0,30), a `wynik` = 1 dla TAK, 0 dla NIE. Średnia ze wszystkich pytań to Twój wynik.
- **0** = ideał, **0,25** = zawsze mówić 50%, im niżej, tym lepiej.
- Przykład: 30% na TAK, wyszło NIE → (0,30 − 0)² = 0,09. Wyszło TAK → (0,30 − 1)² = 0,49.

## Pytania (wpis 2026-12-13)

Stan wyjściowy z pomiaru `02_robocze/pomiar_tygodnia/2026-12-13/` (FRED, Kalshi, Eurostat).

| # | Pytanie (TAK/NIE) | Rozstrzygnięcie: kiedy i skąd | Stan dziś | Wspiera scenariusz | Rynek | Claude | Ty |
|---|---|---|---|---|---|---|---|
| 1 | Czy stopa bezrobocia w USA za którykolwiek miesiąc od XII 2026 do VI 2027 wyniesie **≥ 4,5%**? | 2027-07-15 · BLS, FRED `UNRATE` | 4,0% (XI 2026), −0,3 pkt w 6 mies. | `recesja_oczyszczenie` | — | 15% | 15% |
| 2 | Czy spread obligacji śmieciowych USA zamknie dowolny dzień **powyżej 5,0%** przed 2027-12-31? | 2028-01-05 · FRED `BAMLH0A0HYM2` | 3,76% (+1,06 pkt w 3 mies.) | `recesja_oczyszczenie` (kredyt) | — | 25% | 40% |
| 3 | Czy górna granica stóp Fed po posiedzeniu w czerwcu 2027 będzie **wyższa niż 4,25%**? | 2027-06-30 · FRED `DFEDTARU` | 4,25% (+0,50 pkt w 12 mies.) | `recesja_oczyszczenie` (Fed broni dolara) | ~76% (Kalshi KXFED-27JUN, mało płynny: bid 65 / ask 88) | 65% | 70% |
| 4 | Czy bilans Fed w ostatnim odczycie 2027 r. będzie **wyższy niż 7 080 mld USD** (+5% wobec 6 743 mld z 2026-12-09)? | 2028-01-05 · FRED `WALCL` | 6 743 mld USD (+3,2% r/r) | `dodruk_usd` | — | 20% | 15% |
| 5 | Czy 10-letnie oczekiwania inflacyjne rynku przekroczą **2,6%** w dowolnym dniu przed 2027-12-31? | 2028-01-05 · FRED `T10YIE` | 2,09% (−0,27 pkt w 3 mies.) | `dodruk_usd` | — | 10% | 5% |
| 6 | Czy indeks S&P 500 zamknie dowolny dzień 2027 r. **co najmniej 20% poniżej** swojego najwyższego zamknięcia? | 2028-01-05 · dowolne notowania dzienne S&P 500 | VIX 26,2 | `krach_capex` → `gate_fed` | — | 25% | 35% |
| 7 | Czy łączny CapEx na 2027 zapowiedziany przez Amazon, Microsoft, Alphabet i Meta (po wynikach za Q4 2026) będzie **wyższy niż na 2026** (~700–725 mld USD)? | 2027-02-28 · raporty kwartalne spółek / zestawienia FT lub Bloomberg | ~700–725 mld USD w 2026 | `boom_gpu` trwa (przeciw `krach_capex`) | — | 85% | 50% |
| 8 | Czy wzrost produktywności pracy w USA r/r w danych za **Q3 2027** przekroczy **2,5%**? | 2027-12-15 · BLS, FRED `OPHNFB` (r/r) | 2,4% (Q3 2026) | `ai_splaca_dlug` | — | 30% | 15% |
| 9 | Czy produkcja przemysłowa Niemiec za **VI 2027** będzie **niższa r/r** (spadek)? | 2027-09-15 · Eurostat, produkcja przemysłowa DE | −2,6% r/r (X 2026) | `deindustrializacja_ue` (przeciw: `zbrojenia_ue`) | — | 55% | 70% |
| 10 | Czy Chiny **przywrócą** zaostrzenia eksportu metali ziem rzadkich z X 2025 (bez kolejnego zawieszenia) przed 2027-03-31? | 2027-03-31 · komunikaty MOFCOM, Reuters | zawieszone do 2027-01-10 (komunikat 58/2026) | `surowce_krytyczne` → `deindustrializacja_ue` | — | 20% | 20% |
| 11 | Czy Chiny ogłoszą **blokadę lub kwarantannę** Tajwanu (oficjalne zatrzymywanie statków handlowych) przed 2027-12-31? | 2028-01-05 · Reuters, AP | brak; szara strefa | `gate_tajwan` TAK → `szok_chipow` | — | 3% | 1% |
| 12 | Czy w dowolnych 12 miesiącach kończących się do 31 XII 2027 najwyższy wynik w indeksie **Epoch ECI** wzrośnie o **≥ 30 pkt** („szybki rok” AI)? *(dodane 2026-12-14)* | 2028-01-31 · Epoch AI, `eci_scores.csv` (czołówka wg daty wydania modelu) | 172,4 (XI 2026), +15,0 pkt w 12 mies.; rekord od 2023: ok. 24 pkt | `gate_roi` TAK → `utrata_etatow_biurowych` | — | 20% | |

**Jak wypełnić kolumnę „Ty”:** wpisz swoje prawdopodobieństwo **zanim** przeczytasz uzasadnienie Claude’a poniżej. Wpisz je jeszcze dziś, żeby pytania miały tę samą datę startu.

## Uzasadnienie liczb Claude’a (2026-12-13)
Szacunki z oceny, nie z modelu. Kotwice: stan danych dziś i częstość podobnych zdarzeń w przeszłości.
1. **Bezrobocie ≥ 4,5%:** w ciągu 6 mies. potrzebny skok o 0,5 pkt przy spadającym bezrobociu i regule Sahm −0,03; takie skoki zdarzają się zwykle tylko na starcie recesji, a rynek wycenia recesję w 2027 na ~28% na cały rok.
2. **HY > 5%:** szybki wzrost spreadu (+1 pkt w 3 mies.) to sygnał ostrzegawczy, ale poziom wyjściowy jest niski; przebicie 5% zdarzało się w latach stresu (2020, 2022).
3. **Stopy w VI 2027 > 4,25%:** rynek daje ~77% na podwyżkę w styczniu, ale po podwyżce może przyjść obniżka do czerwca; biorę mniej niż rynek z powodu szerokiego spreadu i bezrobocia, które nie rośnie.
4. **Bilans Fed +5%:** rośnie dziś ~3% rocznie; +5% wymagałoby wyraźnego skupu (QE), którego nic dziś nie zapowiada.
5. **Breakeven > 2,6%:** wymaga +0,5 pkt przy spadającym trendzie — tylko przy szoku inflacyjnym lub utracie wiary w niezależność Fed.
6. **Bessa S&P 500:** spadek o 20% od szczytu zdarza się mniej więcej w co 4–5 roku (przybliżenie z historii po 1950 r.); podwyższony VIX i koncentracja na AI lekko podbijają szansę.
7. **CapEx 2027 > 2026:** firmy w II poł. 2026 jeszcze podnosiły plany; cięcie w ciągu jednego kwartału wymagałoby szoku.
8. **Produktywność > 2,5%:** blisko progu, ale produktywność jest zmienna i ma tendencję do powrotu do średniej (~1,5–2%).
9. **Niemcy na minusie r/r:** trend jest spadkowy, ale niska baza i zamówienia zbrojeniowe mogą dać dodatni odczyt; prawie rzut monetą.
10. **REE wracają:** poprzedni termin zawieszenia (XI 2026) został przedłużony, a rozmowy USA–Chiny trwają.
11. **Blokada Tajwanu:** zdarzenie skrajne o ogromnych kosztach dla samych Chin; najbardziej prawdopodobna jest dalsza szara strefa.
12. **Szybki rok AI (dodane 2026-12-14):** trzeba podwoić zeszłoroczne tempo (+15 pkt). Przyspieszenie badań widać w laboratoriach (METR: ok. 1,9× w Anthropic), ale nie w publicznych danych; przegląd Forecasting Research Institute daje 12% (model trendu) do 36% (zespół modeli AI). Epoch przelicza wyniki wstecz — rozstrzygamy na danych z dnia rozliczenia.

## Aktualizacje
*(nowe wiersze: data · nr pytania · nowe prawdopodobieństwo · kto · dlaczego)*

- 2026-12-14 · kolumna „Ty” wypełniona (P1–P11) · Ty · wpis pierwotny, po dwóch neutralnych podpowiedziach („jak często” + „kierunek danych”), przed przeczytaniem uzasadnienia Claude’a. Uwaga do podpowiedzi: przy P3 rynek Kalshi dotyczy stóp po czerwcu 2027 (nie podwyżki w styczniu), a przy P9 ostatni odczyt to −2,6% r/r (podpowiedź „lekkie odbicie” była nieprecyzyjna). Liczb nie poprawiamy — to część uczciwego zapisu.

## Rozliczenia
*(po dacie rozstrzygnięcia: nr · wynik TAK/NIE · źródło · Brier Ty · Brier Claude · Brier rynek)*

| Kwartał | Rozstrzygnięte | Brier Ty | Brier Claude | Brier rynek | Wniosek dla mapy |
|---|---|---|---|---|---|
| 2027-Q1 | | | | | |
