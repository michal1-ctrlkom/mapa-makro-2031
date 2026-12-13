# mapa-makro-2031

Interaktywna mapa przyczynowo-skutkowa makroekonomii i geopolityki (2026–2031). Typ: kod.

## Uruchomienie, testy i publikacja
- **Lokalnie:** otwórz dwuklikiem `03_skrypty\index.html` w dowolnej przeglądarce (działa z dysku `file://`, bez serwera; przycisk `↻ Odśwież` / klawisz `R` przeładowuje dane).
- **Walidacja logiki grafu (obowiązkowa po edycji `data.js`):**
  ```powershell
  node 03_skrypty\validate.js
  ```
- **Publikacja (GitHub Pages / Netlify):** wrzuć folder `03_skrypty` (albo włącz GitHub Pages z pliku `index.html` w repozytorium).
- **Jak czytać:** kliknij dowolny scenariusz (lub jego kafelek po prawej), aby zobaczyć pełną ścieżkę napędzającą (`──→`), hamulce (`- -┤`) i pętle zwrotne (`↺+`/`↺−`); kliknij dowolny aktywny węzeł lub linię po szczegóły i źródła.

## Foldery

| Folder | Co zawiera |
|---|---|
| `00_wejscie` | pobrane raporty zewnętrzne; nie edytować |
| `01_referencje` | wykresy, artykuły, zrzuty ekranu |
| `02_robocze` | robocze szkice |
| `03_skrypty` | `index.html` (widok grafu) i `data.js` (jedyne źródło danych) — śledzone przez git |
| `04_wyniki` | wyeksportowane paczki publikacyjne: `rrrr-mm-dd_odbiorca_co\` |
