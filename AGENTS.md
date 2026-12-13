# mapa-makro-2031

Typ: kod

Types: arch | film | kod. Folders and naming follow the global AGENTS.md, section Projects.

## Purpose
Organicznie rosnąca mapa przyczynowo-skutkowa makroekonomii i geopolityki globalnej na horyzoncie 5 lat (2026–2031). Służy do wspólnej nauki i wypracowania scenariuszy krok po kroku, bez narzucania gotowych wniosków przed analizą.

## Map
- `MAPA.md` — krótki spis stanu wiedzy, otwartych pytań i lista opracowanych węzłów (bez dublowania grafu).
- `mapa.canvas` — jedyny graf połączeń w Obsidianie (węzły, krótkie hasła, strzałki).
- Pliki węzłów (np. `01_demografia.md`) — powstają **dopiero po wspólnym omówieniu danego tematu**.

## Run and test
- Run: Otwórz `C:\Projekty\mapa-makro-2031` jako skarbiec (Vault) w Obsidianie i zacznij od `MAPA.md` oraz `mapa.canvas`.
- Test: `audyt` (w PowerShell) — projekt ma przechodzić bez błędów struktury.

## Do not touch
- `00_wejscie` — oryginalne raporty i źródła (nie edytować).

## Project-specific rules (wzrost organiczny)
1. **Zakaz pustych plików „na zapas” (Just-in-Time):** nie wolno tworzyć pliku węzła `.md` przed omówieniem go w rozmowie. Nowy plik powstaje dopiero wtedy, gdy realna wiedza nie mieści się już w 2 zdaniach na mapie.
2. **Pętla 3 kroków na każdy temat:** (1) Nauka i dyskusja w czacie (mechanizm + źródła + kontrargument) → (2) Wspólna decyzja, co wchodzi na mapę i jakie strzałki się zmieniają → (3) Zapis gotowego węzła i aktualizacja `mapa.canvas` + `MAPA.md`.
3. **Scenariusze wynikają z analizy:** zakaz wpisywania gotowych scenariuszy przed przerobieniem kluczowych sił. Osie rozwidlenia i scenariusze dopisujemy dopiero wtedy, gdy same wynikną z materiału.
4. **Zero duplikowania:** `mapa.canvas` trzyma graf i strzałki; `MAPA.md` trzyma tylko krótki spis, postęp i otwarte pytania.
5. **Warstwa „na 30 sekund” w każdym pliku węzła:** każdy plik węzła zaczyna się od 3 zdań podsumowania i 1 zdania „jak to rusza resztę mapy”; dopiero niżej idzie głębokie opracowanie (tło historyczne, tabele z datą i źródłem, `[FAKT]` vs `[ZAŁOŻENIE]`, kontrargumenty).
6. **Zasady czytelności `mapa.canvas`:** karty tekstowe (`type: "text"`) z klikalnym linkiem `[[plik|Tytuł]]` (gdy plik już istnieje), max 3 krótkie punkty; kolumny w ramkach (`type: "group"`), odstęp między kolumnami min. 200 px, zero krzyżujących się strzałek.
7. **Git:** pliki `.canvas` w katalogu głównym są śledzone przez git (wyjątek `!/*.canvas` w `.gitignore`).
8. **Styl logiczno-wynikowy (budowanie mapy mentalnej):** każda teza, gałąź i odwołanie do scenariusza musi mieć pełną, jawną przesłankę w formie zdania wynikowego: *„Przyjmując, że [pełny warunek / wariant] → wtedy [konsekwencja 1] → co prowadzi do [konsekwencja 2]”*. Nigdy nie odwoływać się skrótowo (np. „wariant 2”) bez przypomnienia jego treści.
