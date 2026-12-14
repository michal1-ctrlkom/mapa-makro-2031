# mapa-makro-2031

Typ: kod

Types: arch | film | kod. Folders and naming follow the global AGENTS.md, section Projects.

## Purpose
Interaktywna, publikowalna mapa przyczynowo-skutkowa makroekonomii i geopolityki (2026–2031). Oddziela rozmowę i naukę w czacie od ultra-czystej syntezy w przeglądarce (`03_skrypty/index.html` + `03_skrypty/data.js`).

## Map
- `03_skrypty/index.html` — interaktywny widok grafu (SVG: D3.js + `dagre`, estetyka e-ink, Znakowany Warunkowy Graf Przyczynowy z 4 glifami, końcówkami T-bar `┤`, 3 planami kontrastu i kartami skutków).
- `03_skrypty/data.js` — **jedyne źródło prawdy** dla mapy (`role`: `fact | mechanism | gate | outcome`; `kind`: `drives | blocks | branch | feedback`). Każdy wynik (`outcome`) ma `family` (`usa_ai` = scenariusze wykluczające się, `ue` = druga rodzina, też wykluczająca się wewnątrz; obie rodziny mogą zajść równolegle) Sygnały (ile „objawów” scenariusza widać w bieżących danych; **nigdy nie nazywamy tego prawdopodobieństwem**) **nie są w `data.js`**: generuje je `03_skrypty/sygnaly.py` do `03_skrypty/signals.js` (`window.MAP_SIGNALS`, nie edytować ręcznie). Każdy sygnał ma `state`, `kind` (`trend | koniunktura`), `base` (odsetek miesięcy od 2000 r., w których się świecił), `src` (link do serii) i własny tekst `en`; scenariusz ma `hist` (jak często świeciło się tyle samo lub więcej). Progi i nowe sygnały zmieniamy w `sygnaly.py`. **Trending News** też nie są w `data.js`: generuje je `03_skrypty/media.py` do `03_skrypty/media.js` (`window.MAP_MEDIA`: przyrost czytań angielskiej Wikipedii, 7 dni vs 4 tygodnie; każde hasło należy do jednego węzła). Nowy węzeł → dopisz mu hasła w liście `H` w `media.py` albo `None`. Aktualizacja na prośbę „zaktualizuj dane” / „zaktualizuj sygnały” / „zaktualizuj newsy”: `python 03_skrypty/sygnaly.py` i/lub `python 03_skrypty/media.py` → `node 03_skrypty/validate.js` → commit `signals.js` / `media.js` i push na `main` (zgoda użytkownika zawarta w tej prośbie).
- **Prognozy (`forecasts.items` w `data.js`)** zasilają okno „Twoje prognozy” na stronie: pytanie TAK/NIE, `resolve: { date, source, url }`, `now`, dwie neutralne podpowiedzi (`hintBase` = jak często, `hintTrend` = kierunek danych), `node` (węzeł mapy, który wspiera TAK), `claude` (1–99), `market` (`null` albo `{ p, note }`), `outcome` (`null` → po rozstrzygnięciu `1`/`0`). Podpowiedzi przepisujemy ze „Stanu dziś”, nie z pamięci. Rozliczenie = wpisać `outcome` w `data.js` i wiersz w `DZIENNIK_PROGNOZ.md`. Okno otwiera się na liczbach Claude’a; tryb „Kalibruj” pozwala zapisywać i zmieniać własne odpowiedzi do terminu rozstrzygnięcia. Odpowiedzi odwiedzających zostają w ich przeglądarce (localStorage), nic nie jest wysyłane.
- **Znak pętli (`polarity` przy `kind: "feedback"`)** to znak **całej pętli**, nie pojedynczej krawędzi: `+1` = pętla wzmacniająca (efekt nakręca sam siebie), `-1` = pętla równoważąca (efekt sam się hamuje). Policz go jako iloczyn znaków wszystkich krawędzi w cyklu (`drives`/`branch` = +, `blocks` = −, plus kierunek wpływu samej krawędzi zwrotnej).
- **Siła strzałki (`strength`, audyt B6):** każda krawędź `drives`, `blocks` i `feedback` ma `strength: silna | umiarkowana | hipoteza` (gałęzie bramek `branch` nie mają — to odpowiedź, nie siła). W widoku: hipoteza = linia włoskowata, silna = tylko trochę grubsza od zwykłej. `silna` = mechanizm potwierdzony danymi lub historią; `hipoteza` = wiarygodny, ale bez twardego dowodu.
- **Jedna strzałka na czynnik przy parze wykluczających się wyników (audyt błędów 2026-12-14):** jeśli dwa wyniki się wykluczają (rodzina z 2 wynikami albo dwie odpowiedzi tej samej bramki), „pcha A” już znaczy „hamuje B”. Czynnik dostaje jedną strzałkę — do wyniku, który wspiera; walidator ostrzega „Lustrzane strzałki”. Gdy fakt jest w istocie skutkiem innego faktu, zmień jego rolę na `mechanism` i dodaj tę strzałkę zamiast równoległej drogi do tej samej bramki lub wyniku.
- **Bramki: wyzwalacz albo przechył, nigdy oba (audyt 2026-12-14):** do bramki (`→ gate_*`) wchodzi tylko to, co *wymusza decyzję* i nie przesądza kierunku (np. krach CapEx, szok podażowy) — w widoku wspiera wszystkie odpowiedzi bramki. Presja *kierunkowa* (przechyla decyzję w jedną stronę, np. koszt długu → dodruk, lepka inflacja → recesja) idzie prosto do wyniku, który wspiera (`drives`), albo hamuje przeciwny (`blocks`). Ten sam czynnik nie może jednocześnie wchodzić do bramki i napędzać jej wyniku — walidator ostrzega „Podwójne liczenie”.
- **Plik „Dla AI” (`data_en.js` + `en_sync.js`):** przycisk „Dla AI” składa w przeglądarce plik `.md` w całości po angielsku. Tłumaczenia są w `03_skrypty/data_en.js` (słownik: pełny tekst PL → EN, generowany przez `en_sync.js`, nie edytować ręcznie). Zmiana zdania w `data.js` unieważnia jego tłumaczenie — walidator ostrzega, a w pliku pojawi się `[PL]`. Po edycji `data.js`: `node 03_skrypty/en_sync.js` pokazuje brakujące teksty jako JSON `{klucz: tekst PL}`; przetłumacz je do pliku `{klucz: tekst EN}` i uruchom `node 03_skrypty/en_sync.js merge plik.json`. Liczby w notacji angielskiej (`bln` = tn, `mld` = bn).
- `03_skrypty/validate.js` — automatyczny walidator 7 niezmienników logicznych oraz kontraktów wyników i prognoz (obowiązkowy po każdej zmianie `data.js`; opcjonalnie `node validate.js <kopia_data.js>` do testu zmodyfikowanej kopii).
- `MAPA.md` — krótka kolejka tematów do omówienia i bieżący status (bez dublowania grafu).
- Opcjonalne notatki `.md` (np. `01_technologia_i_ai.md`) — wyłącznie głębokie zaplecze badawcze, niewidoczne dla odbiorcy końcowego mapy.

## Run and test
- Run: Otwórz dwuklikiem `C:\Projekty\mapa-makro-2031\03_skrypty\index.html` w przeglądarce.
- Test: `node C:\Projekty\mapa-makro-2031\03_skrypty\validate.js` (obowiązkowe po każdej edycji `data.js`; ostrzeżenie o tłumaczeniach EN → `en_sync.js`) + `audyt` + wizualne sprawdzenie w przeglądarce.

## Do not touch
- `00_wejscie` — oryginalne raporty i źródła (nie edytować).

## Project-specific rules (redakcja i wzrost organiczny)
1. **Jedno źródło prawdy (`03_skrypty/data.js`):** nie używamy Obsidian Canvas ani zdublowanego Mermaida w `MAPA.md`. AI po każdej turze dopisuje wyłącznie rekordy semantyczne do `data.js` (zero ręcznych współrzędnych `x/y`).
2. **Pętla 3 kroków na każdą turę:** (1) Rozmowa, nauka i weryfikacja faktów w czacie → (2) Wspólna decyzja, jakie nowe węzły/relacje dodać → (3) Atomowa aktualizacja `03_skrypty/data.js` i `MAPA.md`.
3. **Twarde limity czytelności (styl FT Visual Journalism):**
   - Etykieta węzła (`label`): **max 3–5 słów**, bez kodów typu `2B-2` i bez nawiasów.
   - Etykieta strzałki (`edge.label`): **max 2–3 słowa**.
   - Tooltip po najechaniu (`hover` / `edge.logic`): **1 zdanie** (na strzałce w formie wynikowej: *„Przyjmując, że [warunek] → [skutek]”*).
   - Pełne uzasadnienie, liczby, kontrargument i klikalne źródła: wyłącznie w panelu bocznym po kliknięciu (`details`, `metrics`, `counterargument`, `sources`).
4. **Zakaz pustych plików i przedwczesnych scenariuszy:** nowe węzły dopisujemy dopiero wtedy, gdy wynikną ze wspólnej analizy.
5. **Weryfikacja źródeł:** każda twarda liczba w `metrics` musi pochodzić ze sprawdzonego źródła (z linkiem w `sources`) albo być jawnie oznaczona jako szacunek / do sprawdzenia.
6. **Lista kontrolna sensu (8 soczewek, 2026-12-14):** walidator sprawdza logikę, nie sens. Przy każdym nowym lub zmienianym węźle i strzałce zadaj pytania:
   1. **Miara ≠ nazwa:** co sygnał naprawdę mierzy, a co sugeruje etykieta (np. produkcja ≠ dobrobyt)?
   2. **Worek:** czy węzeł nie łączy dwóch różnych rzeczy (np. wojsko + infrastruktura)?
   3. **Ukryta ocena:** czy nazwa nie sugeruje „dobrze” / „źle” bez uzasadnienia?
   4. **Kto płaci:** skąd pieniądze (dług, podatki, inflacja, import) i kto traci?
   5. **Co potem:** co zostaje po 2031, czy efekt się odwraca?
   6. **Skala:** czy efekt jest dość duży, żeby miał znaczenie (policz, nie zgaduj)?
   7. **Kogo brakuje:** jaki aktor lub region jest pominięty?
   8. **Precedens:** czy to już się zdarzyło i jak się skończyło?
   Wynik soczewki trafia do `details` lub `counterargument`; nowy węzeł dopiero po wspólnej decyzji (reguła 4).
