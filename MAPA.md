# MAPA MAKRO 2026–2031 — Kolejka tematów

> **Interaktywna mapa (otwórz dwuklikiem w przeglądarce):** `03_skrypty/index.html`
> **Jedyne źródło danych grafu:** `03_skrypty/data.js`

## Gdzie jesteśmy teraz
- **Wersja 2.0 (na `main`, opublikowana):** 10 faktów, 10 mechanizmów, 4 bramki (`gate_roi`, `gate_chiny`, `gate_tajwan`, `gate_fed`), 6 scenariuszy i 5 pętli zwrotnych → **30 węzłów, 52 relacje** w `03_skrypty/data.js`, `validate.js` 7/7 OK.
- **Raport spójności (2026-12-13):** [`raport_spojnosci_2026-12-13.md`](raport_spojnosci_2026-12-13.md) — weryfikacja faktów, logiki i warstwy pomiaru oraz plan napraw w 6 etapach (lista zadań w sekcji 6 raportu).
- **Etap 0 i 1 zrobione i opublikowane (merge do `main`, 2026-12-13):** poprawione fakty i źródła, `prob` zastąpione polem `signals` (sygnały dziś, nie prawdopodobieństwo) i polem `family` (USA wyklucza się / UE / Tempo), sygnały przeliczone na nowych definicjach.
- **Etap 2 zrobiony (gałąź `naprawy/etap-2`):** dług, demografia i szok chipowy wchodzą do bramki `gate_fed` zamiast bezpośrednio do `dodruk_usd` → recesja i dodruk mają po 18 węzłów w stożku przyczyn (było 17 vs 18, a dodruk omijał bramkę). Usunięty dubel `protesty_nimby ┤ skok_produktywnosci` → **30 węzłów, 51 relacji**.
- **📍 Następny krok:** merge Etapu 2 po przeglądzie, potem Etap 4 (`DZIENNIK_PROGNOZ.md`) i Etap 3 (ostrzeżenia walidatora o źródłach i etykietach). Otwarte pytanie: czy `spowolnienie` potrzebuje własnej bramki.

## Kolejka pozostałych tematów (otwieramy dopiero, gdy wynikną z grafu)
- **Polityka wewnętrzna** *(granice możliwych reform w USA i UE)*
