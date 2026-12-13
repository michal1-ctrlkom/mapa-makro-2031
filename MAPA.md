# MAPA MAKRO 2026–2031 — Kolejka tematów

> **Interaktywna mapa (otwórz dwuklikiem w przeglądarce):** `03_skrypty/index.html`
> **Jedyne źródło danych grafu:** `03_skrypty/data.js`

## Gdzie jesteśmy teraz
- **Wersja 2.1 (po audycie A1–A6, na `main`, opublikowana 2026-12-14):** 11 faktów, 10 mechanizmów, 4 bramki (`gate_roi`, `gate_chiny`, `gate_tajwan`, `gate_fed`), 6 scenariuszy i 4 pętle zwrotne → **31 węzłów, 52 relacje** w `03_skrypty/data.js`, `validate.js` 7/7 OK.
- **Raport spójności (2026-12-13):** [`raport_spojnosci_2026-12-13.md`](raport_spojnosci_2026-12-13.md) — weryfikacja faktów, logiki i warstwy pomiaru oraz plan napraw w 6 etapach (lista zadań w sekcji 6 raportu).
- **Etap 0 i 1 zrobione i opublikowane (merge do `main`, 2026-12-13):** poprawione fakty i źródła, `prob` zastąpione polem `signals` (sygnały dziś, nie prawdopodobieństwo) i polem `family` (USA wyklucza się / UE / Tempo), sygnały przeliczone na nowych definicjach.
- **Etap 2 zrobiony i opublikowany (merge do `main`, 2026-12-13):** dług, demografia i szok chipowy wchodzą do bramki `gate_fed` zamiast bezpośrednio do `dodruk_usd` → recesja i dodruk mają po 18 węzłów w stożku przyczyn (było 17 vs 18, a dodruk omijał bramkę). Usunięty dubel `protesty_nimby ┤ skok_produktywnosci` → **30 węzłów, 51 relacji**.
- **Dziennik prognoz założony:** [`DZIENNIK_PROGNOZ.md`](DZIENNIK_PROGNOZ.md) — 11 pytań TAK/NIE z datami i źródłami, prognozy rynku i Claude’a; **do uzupełnienia kolumna „Ty”**. Pierwsze rozliczenie: 2027-03-31.
- **Twoje prognozy wpisane (2026-12-14)** w kolumnie „Ty”.
- **Okno „Twoje prognozy” (na `main`, opublikowane 2026-12-14):** pytania z dziennika w `data.js` (`forecasts`), panel na stronie z suwakiem, odsłanianiem Claude’a i rynku po zapisie oraz wynikiem Briera.
- **Okno prognoz „najpierw Claude” + ostre granice pasów (na `main`, opublikowane 2026-12-14).**
- **Audyt połączeń (2026-12-14):** [`audyt_polaczen_2026-12-14.md`](audyt_polaczen_2026-12-14.md) — niezależna recenzja (Gemini 4 Neon) + weryfikacja Claude’a: 6 błędów potwierdzonych (A1–A6, **wdrożone**), 6 decyzji do podjęcia (B1–B6).
- **📍 Następny krok:** Etap 3 (ostrzeżenia walidatora o źródłach i etykietach). Otwarte pytanie: czy `spowolnienie` potrzebuje własnej bramki.

## Kolejka pozostałych tematów (otwieramy dopiero, gdy wynikną z grafu)
- **Polityka wewnętrzna** *(granice możliwych reform w USA i UE)*
