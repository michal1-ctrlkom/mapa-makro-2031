# MAPA MAKRO 2026–2031 — Kolejka tematów

> **Interaktywna mapa (otwórz dwuklikiem w przeglądarce):** `03_skrypty/index.html`
> **Jedyne źródło danych grafu:** `03_skrypty/data.js`

## Gdzie jesteśmy teraz
- **Audyt błędów, część 2 (2026-12-14, gałąź `mapa/tajwan-kredyt`):** bramka Tajwanu z trzecią odpowiedzią „szara strefa”, kredyt prywatny podzielony na skalę dźwigni i stres → **38 węzłów, 63 relacje**.
- **Audyt błędów, część 1 (2026-12-14):** [`audyt_bledow_2026-12-14.md`](audyt_bledow_2026-12-14.md) — usunięte lustrzane strzałki, presja na Fed i lepka inflacja jako mechanizmy, precedens Volckera zamiast 2000 r., 3 nowe kanały Chin → **36 węzłów, 60 relacji**.
- **Chiny jako bramka (2026-12-14, gałąź `mapa/praca-biurowa`):** „Dokąd trafi nadmiar Chin?” — eksport / twarde lądowanie / konsumpcja, z faktem o kryzysie nieruchomości i samorządów; zaplecze w [`02_chiny_ryzyka_i_sygnaly.md`](02_chiny_ryzyka_i_sygnaly.md) → **36 węzłów, 62 relacje, 4 bramki**.
- **Audyt holistyczny (2026-12-14, gałąź `mapa/praca-biurowa`):** [`audyt_holistyczny_2026-12-14.md`](audyt_holistyczny_2026-12-14.md) — szok naftowy (wojna z Iranem, Ormuz), konkretne źródła zamiast stron głównych + ostrzeżenia walidatora (Etap 3), przyczyny płaskiej dekady → **32 węzły, 56 relacji**.
- **Rynek pracy biurowej + prognoza P12 (2026-12-14, gałąź `mapa/praca-biurowa`):** mechanizm „Utrata etatów biurowych” (skok produktywności → utrata → erozja podatków), wątek krajów zaplecza biurowego (Indie, Filipiny, Europa Środkowo-Wschodnia); prognoza „szybki rok AI” (Epoch ECI) → **31 węzłów, 52 relacje, 12 prognoz**.
- **Kanał USA → przemysł UE (2026-12-14, na `main`):** nowy fakt „Cła USA na towary z UE” i mechanizm „Słabszy eksport UE do USA” (cła, recesja w USA, kurs dolara) → **30 węzłów, 51 relacji**; scenariusze USA i UE łączą się teraz przez graf, nie ręczną parę.
- **Wersja 2.2 (po audycie B1–B6, na `main`, opublikowana 2026-12-14):** 12 faktów, 7 mechanizmów, 3 bramki (`gate_roi`, `gate_tajwan`, `gate_fed`), 6 scenariuszy (4 USA + 2 UE, bez osi Tempo) i 3 pętle zwrotne → **28 węzłów, 45 relacji** (po K2: presja polityczna na Fed) w `03_skrypty/data.js`; każda strzałka ma siłę (silna / umiarkowana / hipoteza); `validate.js` 7/7 OK.
- **Raport spójności (2026-12-13):** [`raport_spojnosci_2026-12-13.md`](raport_spojnosci_2026-12-13.md) — weryfikacja faktów, logiki i warstwy pomiaru oraz plan napraw w 6 etapach (lista zadań w sekcji 6 raportu).
- **Etap 0 i 1 zrobione i opublikowane (merge do `main`, 2026-12-13):** poprawione fakty i źródła, `prob` zastąpione polem `signals` (sygnały dziś, nie prawdopodobieństwo) i polem `family` (USA wyklucza się / UE / Tempo), sygnały przeliczone na nowych definicjach.
- **Etap 2 zrobiony i opublikowany (merge do `main`, 2026-12-13):** dług, demografia i szok chipowy wchodzą do bramki `gate_fed` zamiast bezpośrednio do `dodruk_usd` → recesja i dodruk mają po 18 węzłów w stożku przyczyn (było 17 vs 18, a dodruk omijał bramkę). Usunięty dubel `protesty_nimby ┤ skok_produktywnosci` → **30 węzłów, 51 relacji**.
- **Dziennik prognoz założony:** [`DZIENNIK_PROGNOZ.md`](DZIENNIK_PROGNOZ.md) — 11 pytań TAK/NIE z datami i źródłami, prognozy rynku i Claude’a; **do uzupełnienia kolumna „Ty”**. Pierwsze rozliczenie: 2027-03-31.
- **Twoje prognozy wpisane (2026-12-14)** w kolumnie „Ty”.
- **Okno „Twoje prognozy” (na `main`, opublikowane 2026-12-14):** pytania z dziennika w `data.js` (`forecasts`), panel na stronie z suwakiem, odsłanianiem Claude’a i rynku po zapisie oraz wynikiem Briera.
- **Okno prognoz „najpierw Claude” + ostre granice pasów (na `main`, opublikowane 2026-12-14).**
- **Audyt połączeń (2026-12-14):** [`audyt_polaczen_2026-12-14.md`](audyt_polaczen_2026-12-14.md) — niezależna recenzja (Gemini 4 Neon) + weryfikacja Claude’a: 6 błędów potwierdzonych (A1–A6, **wdrożone**) i 6 decyzji (B1–B6, **wdrożone**).
- **Przegląd soczewkami sensu (2026-12-14):** [`przeglad_soczewki_2026-12-14.md`](przeglad_soczewki_2026-12-14.md) — porządki po audytach zrobione; 10 kandydatów (K1–K10) do wspólnej decyzji.
- **Opór wobec centrów danych (2026-12-14):** nowy mechanizm między boomem GPU a luką ROI (moratoria, kto płaci za prąd); zastępuje usunięte „protesty NIMBY” w sprawdzalnej formie.
- **Sygnały przebudowane (2026-12-14):** `03_skrypty/sygnaly.py` → `signals.js`, historia od 2000 r. przy każdym sygnale, kropki zamiast ciemnego kafelka; aktualizacja: dwuklik `03_skrypty/aktualizuj_dane.bat` (sygnały + Trending News).
- **Wersja do pokazania (2026-12-14):** okno „Jak czytać tę mapę” przy pierwszej wizycie, Senat jako hamulec presji na Fed. Link do wysłania: https://michal1-ctrlkom.github.io/mapa-makro-2031/03_skrypty/
- **Research luk z audytu (2026-12-14):** [`03_luki_polska_ets2_ukraina_usa.md`](03_luki_polska_ets2_ukraina_usa.md) — Demokraci przejęli Kongres (hamulec presji na Fed), klif po KPO, ETS2 od 2028 pod presją przesunięcia, odbudowa Ukrainy ~588 mld USD.
- **📍 Następny krok:** decyzje z notatki 03 — prognozy P13 (ETS2) i P14 (zawieszenie broni) razem z węzłami, które je wspierają; odłożone z audytu: fakt „EBC i koszt kapitału”, ważenie sygnałów (czy „trend” liczy się mocniej niż „koniunktura”). Potem prognozy dla „Płaskiej dekady”, „Adaptacji UE” i otwarcia cieśniny Ormuz; ewentualne pogrupowanie nacisków na deindustrializację UE (7 wejść). Etap 3 zrobiony w audycie holistycznym. (Pytanie o bramkę dla `spowolnienie` zamknięte: oś Tempo usunięta w B1.)

## Kolejka pozostałych tematów (otwieramy dopiero, gdy wynikną z grafu)
- **Polityka wewnętrzna** *(granice możliwych reform w USA i UE)*
- **Rynek pracy i gospodarstwa domowe** *(częściowo: węzeł „Utrata etatów biurowych” od 2026-12-14; brak płac, konsumpcji i polityki socjalnej)*
- **Polska i fundusze UE** *(KPO, fundusze spójności, mieszkania i budownictwo; z audytu błędów 2026-12-14 — research i notatka przed zmianą mapy — research w notatce 03)*
- **ETS2 i ceny energii w UE** *(handel emisjami dla budynków i transportu: termin i wpływ na rachunki; z audytu błędów — research w notatce 03)*
- **Rosja i Ukraina** *(zawieszenie broni lub odbudowa: popyt na stal, cement, maszyny w regionie; z audytu błędów — research w notatce 03)*
- **Wybory w USA 2028** *(cła, Fed i budżet po zmianie władzy; z audytu błędów — research w notatce 03)*
- **Polska i warstwa „Architekt 2031”** *(osobna mała mapa: kanały makro → rynek architektoniczny; pomysł z rozmowy 2026-12-14)*
