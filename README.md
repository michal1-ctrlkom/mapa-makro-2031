# mapa-makro-2031

Interaktywna mapa przyczynowo-skutkowa makroekonomii i geopolityki (2026–2031) w estetyce minimalistycznego e-ink. Typ: kod.

**👉 Zobacz mapę:** https://michal1-ctrlkom.github.io/mapa-makro-2031/03_skrypty/ (działa w przeglądarce na komputerze i telefonie; przy pierwszej wizycie otwiera się krótka instrukcja „Jak czytać tę mapę”, później pod przyciskiem `?`).

- **Stan na 2026-12-14:** 38 węzłów (12 faktów, 16 mechanizmów, 4 bramki `◇`, 6 scenariuszy), 63 relacje, 3 pętle zwrotne, 12 prognoz TAK/NIE (`validate.js` 7/7 OK).

## Uruchomienie, testy i publikacja
- **Lokalnie:** otwórz dwuklikiem `03_skrypty\index.html` w przeglądarce (działa z `file://`, bez serwera; przycisk `↻ Odśwież` lub klawisz `R` przeładowuje dane).
- **Walidacja logiki grafu (obowiązkowa po każdej edycji `data.js`):**
  ```powershell
  node 03_skrypty\validate.js
  ```
- **Publikacja:** wypchnięcie na gałąź `main` automatycznie aktualizuje GitHub Pages (`/03_skrypty/`). Większe zmiany robić na gałęzi i mergować do `main` po przeglądzie wizualnym.
- **Jak czytać i nawigować:**
  - Kliknij dowolny scenariusz (kropkę `◎` lub kafelek po prawej) — podświetla się ścieżka napędzająca (`──→`), hamulce (`- -┤`) i zamknięte pętle zwrotne (`↺+`/`↺−`). Klik w puste tło lub `Esc` odznacza wszystko.
  - Ciemniejszy monochromatyczny kafelek = wyższa zgodność bieżących wskaźników (`FRED / Kalshi / Eurostat`, pomiar `2026-12-13`) ze scenariuszem — nie prognoza na 2031.
  - Przycisk **`Prognozy`** otwiera okno z pytaniami TAK/NIE (liczba z `data.js`): najpierw liczby Claude’a i rynku z uzasadnieniem, a w trybie **Kalibruj** własny suwak 1–99% (zmienialny do terminu rozstrzygnięcia) i wynik Briera po rozstrzygnięciu. Odpowiedzi zostają w przeglądarce (eksport/wczytanie pliku JSON).
  - Przycisk **`?`** otwiera „Jak czytać tę mapę” (otwiera się sam przy pierwszej wizycie; flaga w localStorage).
  - Przycisk **`Dla AI`** pobiera plik `.md` z całą mapą do rozmowy z własną AI (ChatGPT, Claude, Gemini): cały po angielsku (język, który modele czytają najpewniej): streszczenie projektu, instrukcja dla modelu (jak cytować źródła, czym są sygnały), obraz całości, łańcuchy przyczyn do każdego scenariusza, wszystkie węzły z danymi, kontrargumentami i linkami do źródeł, prognozy, pełna lista strzałek i pytania na start. Plik powstaje w przeglądarce z `data.js` + `data_en.js` (tłumaczenia pilnowane przez `en_sync.js` i walidator), nic nie jest wysyłane; własne odpowiedzi z trybu Kalibruj nie są dołączane.
  - Przycisk **`Trending News`** u góry podświetla do 8 tematów, o których ludzie czytają teraz wyraźnie więcej niż zwykle (angielska Wikipedia, tylko ludzie: ostatnie 7 dni wobec średniej z 4 poprzednich tygodni, próg 1,15×). To uwaga, nie ważność. Liczy `03_skrypty/media.py` → `media.js`.
  - Kliknięcie scenariusza podświetla jego drogi i od razu otwiera prawą szufladę; kliknięcie węzła lub linii też z opisem, metrykami, kontrargumentem i źródłami. Skróty: `1`–`6` (scenariusze), `0` (całość), `+`/`-` (zoom), `←`/`→` (przesuw), `Esc`, `R`.

## Przekazanie projektu (dla osoby przejmującej)
1. **Zacznij od przeczytania:** `MAPA.md` (bieżący status i kolejka), `DECYZJE.md` (historia decyzji, najnowsze na górze) oraz `raport_spojnosci_2026-12-13.md` (plan poprawek w etapach 0–5: korekty faktów/źródeł, rozdzielenie `signals` i `family`, przepięcia do `gate_fed`, dziennik prognoz `DZIENNIK_PROGNOZ.md`).
2. **Jedyne źródło prawdy grafu:** `03_skrypty/data.js` (zero ręcznych współrzędnych `x/y`; układ liczy Dagre w `03_skrypty/index.html`).
3. **Sygnały scenariuszy:** liczy je `03_skrypty/sygnaly.py` i zapisuje `03_skrypty/signals.js` (nie edytować ręcznie). Instrukcja niżej. Stary jednorazowy prototyp pomiaru (z GDELT i Wikipedią do podświetleń medialnych) leży w `02_robocze/pomiar_tygodnia/2026-12-13/`.

## Aktualizacja danych: sygnały i Trending News (ręcznie, np. raz w tygodniu)

1. Dwuklik `03_skrypty\aktualizuj_dane.bat` (ok. 4–5 minut). Po kolei:
   - `python 03_skrypty/sygnaly.py` — pobiera FRED, Eurostat i Kalshi do `02_robocze/sygnaly/<data>/` (poza gitem), liczy sygnały na dziś i na historii od 2000 r., wypisuje, co się zmieniło;
   - `python 03_skrypty/media.py` — pobiera czytania angielskiej Wikipedii do `02_robocze/media/<data>/`, liczy przyrost uwagi dla każdego węzła z hasłem (lista haseł `H` w skrypcie; nowy węzeł = dopisz mu hasła albo `None`);
   - `node 03_skrypty/validate.js`.
2. Opublikuj: `git add 03_skrypty/signals.js 03_skrypty/media.js`, commit, push na `main` (albo powiedz Claude'owi „zaktualizuj dane”).
3. Strona pokazuje datę pomiaru sygnałów przy legendzie; po 45 dniach oznacza je jako nieaktualne. Walidator przypomina o odświeżeniu sygnałów po 45 dniach, a newsów po 14.

**Jak to wytłumaczyć komuś:** sygnał to objaw, który powinno być widać w danych, gdyby scenariusz nadchodził (np. „bezrobocie rośnie”). Kwadraciki „sygnały ■■□ 2/3” mówią, ile objawów widać dziś: pełny = objaw jest, pusty = brak, obok liczba. Uwaga „blisko progu” w panelu nie liczy się do wyniku. Czyli: ile objawów widać dziś. Przy każdym objawie strona podaje, jak często świecił się w przeszłości (od 2000 r.): objaw, który świeci się w 60% miesięcy, mówi mało; taki, który świeci się w 5%, mówi dużo. To nie jest prawdopodobieństwo.

**Ograniczenia:** progi ustaliliśmy z góry, nie dopasowane do historii; historia liczona na danych po rewizjach (nieco zbyt ładna); spread HY w FRED sięga tylko 3 lata wstecz, a rynek Kalshi nie ma historii — te sygnały są oznaczone. Sygnały z etykietą „koniunktura” zmienia jedno półrocze; „trend” jest bliżej sensu scenariusza na 2031 r.

## Foldery

| Folder | Co zawiera |
|---|---|
| `00_wejscie` | pobrane raporty zewnętrzne; nie edytować |
| `01_referencje` | wykresy, artykuły, zrzuty ekranu |
| `02_robocze` | robocze szkice i prototyp pomiaru tygodnia (`pomiar_tygodnia/`) — w `.gitignore` |
| `03_skrypty` | `index.html` (widok grafu), `data.js` (jedyne źródło danych), `validate.js` (walidator 7 niezmienników) — śledzone przez git |
| `04_wyniki` | wyeksportowane paczki publikacyjne: `rrrr-mm-dd_odbiorca_co\` |
