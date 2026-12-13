# mapa-makro-2031

Typ: kod

Types: arch | film | kod. Folders and naming follow the global AGENTS.md, section Projects.

## Purpose
Interaktywna mapa przyczynowo-skutkowa i drzewo scenariuszy makroekonomiczno-geopolitycznych na horyzoncie 5 lat (2026–2031). Służy do pogłębionej nauki i kolaboracyjnego budowania spójnego modelu świata (węzeł po węźle), z twardym rozdzieleniem faktów od założeń. Działa, gdy każdy z 6 węzłów ma zweryfikowane dane ze źródeł, kontrargumenty, jawne połączenia i mierzalne sygnały ostrzegawcze prowadzące do 3–4 scenariuszy.

## Map
- `00_mapa_sil.md` — Warstwa 1: 6 głównych sił napędowych, tabela połączeń przyczynowo-skutkowych i diagram Mermaid.
- `00_drzewo_scenariuszy.md` — Warstwa 2: 3 osie rozwidlenia („Jeśli X → to Y”), 4 robocze scenariusze na 2031 r. i tablica sygnałów ostrzegawczych.
- `mapa.canvas` — wizualny graf połączeń do otwarcia w Obsidianie.
- `01_demografia.md` .. `06_klimat_i_lancuchy_dostaw.md` — głębokie opracowania badawcze poszczególnych węzłów (budowane krok po kroku w Fazie 2).

## Run and test
- Run: Otwórz `C:\Projekty\mapa-makro-2031` jako skarbiec (Vault) w Obsidianie i zacznij od `00_mapa_sil.md` lub `mapa.canvas`.
- Test: `audyt` (w PowerShell) — projekt ma przechodzić bez błędów struktury.

## Do not touch
- `00_wejscie` — oryginalne raporty i źródła (nie edytować).

## Project-specific rules
- Praca w 3 fazach: (1) szkielet logiczny → (2) edukacja i głębokie opracowanie węzeł po węźle (1 węzeł naraz, w dialogu) → (3) synteza i weryfikacja spójności (w tym recenzja EGM).
- W każdym węźle obowiązkowo rozdzielać `[FAKT / TREND]` (z datą i źródłem) od `[ZAŁOŻENIE / RYZYKO]` oraz dopisywać sekcję „Kontrargumenty”.
- Nie wpisywać niezweryfikowanych statystyk z pamięci — każda liczba w Fazie 2 musi mieć źródło (IMF, IEA, ONZ, OECD, BIS itp.) albo wyraźne oznaczenie `[do weryfikacji]`.
- Pliki `.canvas` w katalogu głównym są śledzone przez git (wyjątek w `.gitignore`).
