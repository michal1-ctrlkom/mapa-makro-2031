# Decyzje

Najnowsze na górze.

## 2026-12-14 — Nowy węzeł „Opór wobec centrów danych” (wariant A)
- **Pytanie użytkownika:** gdzie zniknęły węzły o strachu ludzi i „rekursywnej AI”? Odpowiedź: `lobbing_agi` (audyt B1: hipoteza o intencjach, źródło nie wspierało tezy) i `protesty_nimby` (B3: dublowały barierę sieci).
- **Decyzja (wspólna, wariant A z dwóch):** jeden wąski mechanizm `opor_wobec_hal` w domenie polityka: `boom_gpu → opór` („więcej hal”) i `opór → luka_roi` („moratoria i opłaty”), obie umiarkowane. Kanał polityczny i prawny (pozwolenia, moratoria, kto płaci za prąd), nie fizyczny — fizyczny niesie `bariera_energii`, z której opisu usunięto zdanie o NIMBY. Odrzucony wariant B (osobny „lęk o pracę”) — groził powrotem worka „opór i lęk”; dane Pew są w metrykach.
- **Dane:** Data Center Watch I kw. 2026: ≥ 75 projektów / ok. 130 mld USD zablokowanych lub opóźnionych (jedna organizacja, wartość zadeklarowana, lista niepublikowana); Reuters/Ipsos 77% obawia się wyższych rachunków; Pew VI 2026: 52% bardziej obawia się AI, 71% spodziewa się mniej pracy.
- **Do pilnowania:** `luka_roi` ma teraz 5 wejść (ostrzeżenie gęstości walidatora).

## 2026-12-14 — Trending News odświeżone i liczone skryptem w repo
- **Prośba użytkownika:** zrewidować newsy, żeby były aktualne. Stare wagi pochodziły z jednorazowego pomiaru 13 XII (prototyp w `02_robocze`), obejmowały węzły już usunięte i pomijały nowe (presja na Fed, stres kredytowy, Chiny).
- **Decyzja:** `03_skrypty/media.py` → `media.js` (jak sygnały): czytania angielskiej Wikipedii, 7 dni vs średnia z 4 tygodni, mediana po hasłach węzła, każde hasło w jednym węźle; podświetlamy tylko tematy ≥ 1,15× zwykłej uwagi (do 8). `data.js` nie ma już `meta.highlights`. Dwuklik `aktualizuj_dane.bat` odświeża sygnały i newsy.
- **Wynik (7–13 XII 2026):** rosną tylko 4 tematy — presja na Fed (Kevin Warsh 6,4×), bramka Fed (stopy 2,9×), eksport nadwyżek Chin (1,3×), produktywność (1,16×). AI jest chłodniejsza niż zwykle (AI bubble 0,47×, Nvidia/centra danych ~0,7×). Dawne węzły „marketing lęku AGI” (`lobbing_agi`) i `protesty_nimby` usunięto wcześniej (audyt B1/B3, wpis niżej) — nie są mierzone.

## 2026-12-14 — Kliknięcie scenariusza od razu otwiera szczegóły
- **Uwaga użytkownika:** osobny przycisk „Szczegóły efektu” był bez sensu — inne węzły otwierają panel od kliknięcia.
- **Decyzja:** kliknięcie scenariusza (kafelka, kropki albo klawisza 1–6) podświetla jego drogi i od razu otwiera panel z boku; przycisk usunięty. Ponowne kliknięcie lub klik w tło zamyka wszystko; Esc zamyka najpierw panel.

## 2026-12-14 — Sygnały jako podpisane kwadraciki; krótsze okno startowe
- **Uwaga użytkownika:** kółka sygnałów wyglądały jak kropki węzłów mapy (sugerowały związek, którego nie ma); okno „Jak czytać” to ściana tekstu.
- **Decyzja:** sygnały to kwadraciki z podpisem „sygnały ■■□■□ 3/5” (kółka zostają tylko dla węzłów). Okno startowe: 5 linijek po jednym zdaniu + jedna linijka zastrzeżenia; szczegóły są w panelu po kliknięciu.

## 2026-12-14 — Sygnały: tylko dwa stany kropek
- **Uwaga użytkownika:** oznaczenia niejasne — nie wiadomo, co znaczy pełna, pół i pusta kropka; do tego czcionka rysowała ● i ○ w różnych rozmiarach.
- **Decyzja:** sygnał jest zapalony albo nie (pełna / pusta kropka rysowana jako jednakowe kółko SVG), obok liczba „3/5”. Dawny stan częściowy (0,5) to teraz tylko uwaga „blisko progu” w panelu i w pliku „Dla AI”; nie liczy się do wyniku ani do historii. Skutek dziś: twarda recesja 2/4 → 1/4, AI stabilizuje dług 0,5/4 → 0/4.

## 2026-12-14 — Sygnały: jeden skrypt w repo, historia od 2000 r., kropki zamiast ciemnego kafelka
- **Problem (pytanie użytkownika „skąd są sygnały i jak to wytłumaczyć”):** sygnały policzono raz (13 XII) skryptem spoza gita i wklejono ręcznie do `data.js`; progów nie sprawdzono na historii, więc „3 z 5” nic nie mówiło; ciemny kafelek wyglądał jak prawdopodobieństwo.
- **Decyzja (wariant B, bez automatu — użytkownik woli ręczną aktualizację raz na jakiś czas):** `03_skrypty/sygnaly.py` pobiera FRED / Eurostat / Kalshi, liczy sygnały na dziś i co miesiąc od 2000 r., zapisuje `signals.js` (PL + EN, z linkiem do serii). `data.js` nie ma już pola `signals`. Dwuklik `aktualizuj_sygnaly.bat`.
- **Na stronie:** kropki ●◐○ na kafelku zamiast cieniowania; w panelu przy każdym sygnale „świecił się w X% miesięcy od 2000 r.”, etykieta trend / koniunktura, link „dane ↗”; zdanie dla scenariusza: jak często świeciło się tyle samo lub więcej. Data pomiaru w legendzie; po 45 dniach ostrzeżenie (strona i walidator).
- **Pierwsze wyniki historii:** „udział przemysłu UE maleje” świecił się w 77% miesięcy (spadek to norma, nie nowość); 3 z 5 sygnałów płaskiej dekady to stan z 26% miesięcy; 4 z 4 deindustrializacji UE — 13% (rzadkie).
- **Odrzucone:** automat w GitHub Actions (użytkownik nie chce); model prawdopodobieństwa (fałszywa precyzja). **Nadal otwarte:** ważenie — czy sygnały „trend” mają liczyć się mocniej niż „koniunktura”.

## 2026-12-14 — Wersja do pokazania innym
- **Prośba użytkownika:** wersja, którą można bezpiecznie wysłać komuś linkiem; najważniejsze zmiany, merge od razu, sprawdzić czytelność.
- **Zmiany:** okno „Jak czytać tę mapę” (sześć punktów + zastrzeżenie „hipotezy, nie porada inwestycyjna”) otwiera się samo przy pierwszej wizycie, później pod `?`; na telefonie `?` siedzi w drugim rzędzie nagłówka. Węzeł „Presja polityczna na Fed”: Senat z większością Demokratów od 2027 r. jako trzeci hamulec (z notatki 03). Zabezpieczenie: `<main>` nie daje się przewinąć w bok (inaczej fokus na ukrytym panelu przesuwał mapę i odsłaniał pusty panel).
- **Bezpieczeństwo linku:** strona to statyczne GitHub Pages; nic nie jest wysyłane, odpowiedzi odwiedzających zostają w ich przeglądarce. Sprawdzone: w opublikowanych plikach nie ma danych osobowych (jedyny ślad to nazwa konta Windows w ścieżce w starym planie).
- **Nie zrobione:** prognozy P13 (ETS2) i P14 (zawieszenie broni) — w mapie nie ma węzła, który wspierałby odpowiedź TAK; dodamy je razem z węzłami.

## 2026-12-14 — Audyt błędów, część 2: szara strefa Tajwanu i podział kredytu prywatnego
- **Decyzja użytkownika (pytania do klikania):** robimy teraz „szarą strefę” i podział kredytu prywatnego; EBC i przeliczenie sygnałów UE na razie nie. Do kolejki researchu: Polska i fundusze UE, ETS2, Rosja i Ukraina, wybory w USA 2028.
- **Tajwan:** nowa odpowiedź bramki „SZARA STREFA” → mechanizm `szara_strefa_tajwan` „Przewlekła szara strefa wokół Tajwanu” → płaska dekada (hipoteza, „droższe chipy”). Dane: Taiwan Security Monitor (66 wtargnięć straży przybrzeżnej Chin w I–X 2026, 232 loty w X, szczyt 274 w V), Asia Society (loty o połowę rzadziej niż w 2025, aktywność morska podobna). Bez strzałki do inflacji ani luki ROI: obie prowadzą (przez bramkę Fed) do wyników, które już zawierają odpowiedź „blokada” — walidator zgłosiłby sprzeczność (niezmiennik 6).
- **Kredyt prywatny:** `kredyt_prywatny` = skala dźwigni (wejście: boom GPU; nowa liczba: Bank Anglii ok. 700 mld USD centrów danych z private credit w 2026–28). Nowy `stres_kredytowy` „Stres w kredycie prywatnym” (wejścia: luka ROI, pułapka odsetek, dźwignia; wyjście: krach CapEx). Dane: Fitch 6,3% niewypłacalności w 12 mies. do VIII 2026 (47% to PIK i odroczenia), Moody’s 4,0% / 5,8%, spread HY 3,76%. Pętla luka ROI ↺ krach dalej wzmacniająca.
- **Stan:** 38 węzłów, 63 relacje; 7/7; tłumaczenia EN 677/677.

## 2026-12-14 — Wdrożenie audytu błędów (część 1: logika, precedens, Chiny)
- **Źródło:** [`audyt_bledow_2026-12-14.md`](audyt_bledow_2026-12-14.md) (zewnętrzna analiza na podstawie pliku „Dla AI”). Fakty z audytu sprawdzone: FRED DFEDTAR — w 2001 r. 11 obniżek z 6,5% do 1,75%; eksport Chin do USA +40,2% w XI 2026 (Investment Executive/AP), ale rok wcześniej −29% (NBC), więc częściowo niska baza; Brent spot 95–102 USD w 1–8 XII (FRED), kontrakty niżej.
- **Lustrzane strzałki (priorytet 1):** usunięte 5 par „pcha A + hamuje B” przy wykluczających się wynikach: drogi prąd, eksport Chin, eksport UE do USA ┤ adaptacja; zbrojenia ┤ deindustrializacja (zostaje zbrojenia → adaptacja, podniesione z hipotezy do umiarkowanej — tej samej oceny, którą miała strzałka hamująca); lepka inflacja ┤ dodruk. Nowe ostrzeżenie walidatora „Lustrzane strzałki”.
- **Ukryte przyczyny (priorytet 2), bez zmiany reguły „fakty bez wejść”:** zamiast strzałek fakt → fakt zmiana roli na mechanizm. `pulapka_dlugu → presja_na_fed` zastępuje równoległe `pulapka_dlugu → dodruk_usd`. `lepka_inflacja` = inflacja bazowa (bez energii); energię niesie szok naftowy jako wyzwalacz bramki Fed, więc nie dodajemy ropa → lepka inflacja (to byłoby to samo liczone dwa razy).
- **Precedens (priorytet 3):** „Fed w 2000 r. pozwolił na oczyszczenie” było błędne → Volcker 1980–82; rok 2001 opisany jako przykład ratunku.
- **Chiny (priorytety 5–6):** `slabosc_chin → gate_tajwan` (wyzwalacz, hipoteza: słabość zmienia motywację Pekinu w obie strony), `nadwyzka_chin ┤ lepka_inflacja` (tani import do USA, hipoteza), `surowce_krytyczne → luka_roi` (miedź, hipoteza).
- **Teksty:** rodzina USA wyklucza się dla stanu ok. 2031 r. i nie jest wyczerpująca; skok produktywności = warunek I dwóch bramek; zastrzeżenia do sygnałów UE (jeden pomiar czytany dwa razy, koniunktura, tylko strefa euro); różnica 97,4% vs 100,6% długu/PKB; „deflacja Chin” usunięta z tekstów.
- **Nie zrobione, do wspólnej decyzji (reguła 4):** trzecia odpowiedź „szara strefa” w bramce Tajwanu, fakt „EBC i koszt kapitału w UE”, podział `kredyt_prywatny` na skalę i stres, przeliczenie sygnałów UE (skrypt w 02_robocze), Chiny jako wierzyciel USA, Polska/fundusze UE, ETS2, Rosja i Ukraina, wybory w USA 2028. Świadomie zostawione: szok chipów ma dwie drogi do bramki Fed — obie to wyzwalacze, nie przechyły, więc nie zawyżają kierunku.
- **Stan:** 36 węzłów, 60 relacji; 7/7; tłumaczenia EN 648/648.

## 2026-12-14 — Plik „Dla AI” w całości po angielsku (v2)
- **Prośba użytkownika:** plik ma być „natywny” dla AI i tak zoptymalizowany, żeby agent po pobraniu od razu całkowicie wiedział, o co chodzi; człowiek nie musi go rozumieć.
- **Decyzja:** całość po angielsku. Rozważone: (a) tłumaczenie w locie — niemożliwe bez AI w przeglądarce; (b) angielskie pola w `data.js` — podwaja plik i utrudnia edycję; (c) **wybrane:** osobny słownik `data_en.js` kluczowany pełnym polskim tekstem. Zaleta: zmiana zdania w `data.js` sama unieważnia tłumaczenie (plik pokaże `[PL]`, walidator ostrzeże), więc tłumaczenie nigdy nie kłamie po cichu. Narzędzie `en_sync.js` raportuje brakujące i scala nowe tłumaczenia.
- **Struktura v2:** streszczenie (czym jest mapa, czym nie jest) → instrukcja dla asystenta (protokół „skąd wiesz?”: dokładny tytuł + URL + typ źródła; sygnały ≠ prawdopodobieństwo; siła ≠ wielkość efektu; zasady walidatora; 8 soczewek) → legenda → obraz całości (scenariusze z sygnałami, bramki z odpowiedziami, pętle) → **łańcuchy przyczyn** od faktów do każdego scenariusza z kierunkiem (+/−), najmocniejsze pierwsze → pełne węzły → prognozy → lista strzałek → warstwa mediów → pytania na start → pochodzenie.
- **Pomiar 2026-12-14:** 646/646 tekstów przetłumaczone, 0 polskich znaków w pliku, 129 linków, ok. 128 tys. znaków (szacunek ~32 tys. tokenów).

## 2026-12-14 — Przycisk „Dla AI”: mapa jako plik do rozmowy z własną AI
- **Prośba użytkownika:** plik do pobrania ze strony, który można podłączyć pod własną AI i z nią rozmawiać; musi mieć źródła z linkami (pytanie „skąd to wiesz?”), ma być pisany dla AI, nie dla człowieka.
- **Decyzja:** generator w `index.html` (`buildAiPack`) składa Markdown w przeglądarce z `data.js` — jedno źródło prawdy, więc plik nigdy się nie rozjedzie z mapą. Szkielet i instrukcje po angielsku (modele czytają go najpewniej), treść węzłów w oryginale po polsku (bez tłumaczenia, które mogłoby zniekształcić liczby).
- **Zawartość:** instrukcja dla AI (data stanu, cytuj konkretne URL-e, nie wymyślaj źródeł, sygnały ≠ prawdopodobieństwo, siła strzałki ≠ wielkość efektu, zasady walidatora, 8 soczewek, AI-laby jako strona zainteresowana) → legenda → scenariusze, bramki, fakty, mechanizmy (każdy z wejściami/wyjściami, danymi, kontrargumentem i źródłami) → pełna lista strzałek z logiką → prognozy P1–P12 → warstwa mediów → pytania na start → pochodzenie pliku. Pomiar 2026-12-14: ok. 102 tys. znaków, 129 linków, 0 węzłów bez źródeł.
- **Prywatność:** odpowiedzi odwiedzającego z trybu Kalibruj nie są dołączane (zostają w jego przeglądarce).

## 2026-12-14 — Chiny jako bramka „Dokąd trafi nadmiar Chin?” (K10)
- **Decyzja użytkownika:** droga A (bramka) zamiast osobnej rodziny wyników. Powód: wyniki w grafie są końcowe (niezmiennik 4), więc rodzina „Chiny” nie mogłaby pokazać skutków dla Europy — a to one są dla mapy najważniejsze.
- **Zmiana:** fakt `slabosc_chin` „Kryzys nieruchomości i samorządów Chin” → bramka `gate_chiny` (wyzwalacz, silna) z trzema odpowiedziami: EKSPORT → `nadwyzka_chin` (dawny fakt, teraz mechanizm „Eksport nadwyżek z Chin”), ZAMKNIĘCIE → `twarde_ladowanie_chin` (┤ adaptacja UE, hipoteza), KONSUMPCJA → `konsumpcja_chin` (→ adaptacja UE, hipoteza).
- **Logika:** twarde lądowanie nie napędza deindustrializacji — walidator na kopii zgłasza niezmiennik 6 (deindustrializacja miałaby w stożku dwie sprzeczne odpowiedzi tej samej bramki). Dlatego jego szkoda dla UE jest pokazana jako hamulec adaptacji.
- **Fakty:** z notatki [`02_chiny_ryzyka_i_sygnaly.md`](02_chiny_ryzyka_i_sygnaly.md) (źródła sprawdzone automatycznie, MFW blokuje automaty — kod 403) + pomiar Eurostatu 2026-12-14: eksport UE do Chin 199,5 mld EUR w 2025 r. (2024: 213,5), import 574,4 mld EUR. Etykieta „Deflacja Chin…” zmieniona, bo CPI +0,6%, PPI +5,3% (XI 2026, głównie ropa).
- **Sygnały odpowiedzi** (licznik, nie prawdopodobieństwo) w opisie bramki: EKSPORT 5/5, ZAMKNIĘCIE 1/5, KONSUMPCJA 0/4.
- **Stan:** 36 węzłów, 62 relacje, 4 bramki; 7/7. Gęstość: adaptacja UE i deindustrializacja UE po 7 wejść.

## 2026-12-14 — Audyt holistyczny: ropa, źródła, płaska dekada
- **Raport:** [`audyt_holistyczny_2026-12-14.md`](audyt_holistyczny_2026-12-14.md). Użytkownik poprosił o audyt i wdrożenie bez pytań przed scaleniem.
- **Ropa (największa luka):** od 28 II 2026 wojna USA i Izraela z Iranem i blokada cieśniny Ormuz; Brent 101 USD (rok wcześniej 63, szczyt 138,2 7 IV 2026, FRED), energia w CPI USA +14,1% r/r, gaz w UE 2,6×. Nowy fakt `szok_naftowy` → `gate_fed` (wyzwalacz, silna: precedensy 1973, 1979, 2008) i → `deindustrializacja_ue` (gaz LNG, silna). „Lepka inflacja” opisana jako w dużej części energetyczna.
- **Źródła:** 16 węzłów miało strony główne zamiast dokumentów → 0. Walidator (Etap 3.1–3.2) ostrzega o stronie głównej, etykiecie >5 słów lub z nawiasem, strzałce >3 słów; stare ostrzeżenie „>6 słów” usunięte (dublowało i było luźniejsze od reguły). Poprawione etykiety: „Cła USA na towary UE”, „AI w niszach”, „RATUNEK: QE, inflacja”.
- **Płaska dekada:** demografia → płaska dekada (umiarkowana, CBO: wzrost potencjalny 2,1% → 1,8%) i bariera energii → płaska dekada (hipoteza).
- **Stan:** 32 węzły, 56 relacji; 7/7. Ostrzeżenia tylko o gęstości (deindustrializacja UE 7 wejść).

## 2026-12-14 — Węzeł „Utrata etatów biurowych” i prognoza P12 (szybki rok AI)
- **Powód:** rozmowa o AI ulepszającej samą siebie (raport Anthropic z 10 XII 2026: AECI > 300 do końca 2028 r. w 69% scenariuszy; przegląd FRI: 12–36% na „szybki rok” do końca 2027). Wniosek: scenariusze zostają, ale ich skala może się zradykalizować — i to nierówno regionalnie. Brakowało kanału AI → rynek pracy (temat z kolejki).
- **Zmiana:** mechanizm `utrata_etatow_biurowych` wstawiony między skok produktywności a erozję podatków od płac (skok → utrata: umiarkowana, utrata → erozja: hipoteza; stara strzałka skok → erozja usunięta). Wątek regionalny jako grupa krajów zaplecza biurowego (Indie, Filipiny, Europa Środkowo-Wschodnia), nie sama Polska — w danych i opisie węzła, bez osobnej rodziny scenariuszy.
- **Fed:** strzałka utrata → bramka Fed odrzucona — walidator na kopii zgłasza niezmiennik 6 (łączyłaby sprzeczne gałęzie „Czy firmy zarobią na AI?” i „Czy dojdzie do blokady Tajwanu?”) i 7. Szok pracy istnieje tylko w świecie „AI działa”, czyli razem z tańszymi kosztami: Fed może obniżać stopy bez fali inflacji.
- **Fakty sprawdzone:** Stanford Digital Economy Lab (VIII 2026): 22–25-latkowie w zawodach narażonych ok. 19% poniżej trendu, brak zwolnień w całej gospodarce; NY Fed III kw. 2026: bezrobocie absolwentów 5,2%; 5 największych firm IT w Indiach −7 389 netto w FY26; Filipiny 2026: przychody +5%, etaty +2,6%; ABSL: ok. 500 tys. w Polsce (do sprawdzenia w pełnym raporcie).
- **P12:** „szybki rok” = wzrost czołówki Epoch ECI o ≥ 30 pkt w 12 mies. (definicja FRI). Pomiar 2026-12-14 z `eci_scores.csv`: czołówka 172,4, +15,0 pkt w 12 mies., rekord od 2023 r. ok. 24 pkt. Claude 20%. Kolumna „Ty” do uzupełnienia.
- **Przy okazji:** liczba pytań w oknie prognoz liczona z `data.js` (było na sztywno „11”).

## 2026-12-14 — Kanał USA → przemysł UE (cła, popyt, kurs dolara)
- **Powód:** pomysł linii między kartą USA a kartą UE. Ręczna para „najbardziej prawdopodobna” zawsze wskazywałaby deindustrializację (4/4 sygnały vs 0/4) i nie miała oparcia w grafie, który prawie nie łączył obu rodzin (soczewka „kogo brakuje”). Wybrana dłuższa droga: brakujący kanał w grafie zamiast linii dla balansu.
- **Zmiana:** fakt `cla_usa_ue` (→ eksport, silna) i mechanizm `eksport_ue_usa`. Do mechanizmu wchodzą: krach CapEx („mniej importu USA”, umiarkowana; precedens: import USA −30,6% w 2008–09, FRED IMPGS), presja na Fed („słabszy dolar”, hipoteza), lepka inflacja ┤ („mocny dolar”, umiarkowana). Z mechanizmu wychodzą: → deindustrializacja UE (umiarkowana) i ┤ adaptacja UE (umiarkowana).
- **Fakty sprawdzone:** eksport UE do USA 554,9 mld EUR = 21% eksportu (Eurostat, 2025); 4 kw. do III kw. 2026: 500 mld EUR, −6,6% wobec 2024 (Eurostat `ext_st_eu27_2020sitc`, pomiar własny); euro 1,084 USD (4 XII 2026), rok wcześniej 1,166 (FRED); wyrok SN USA o IEEPA 20 II 2026; propozycja USTR 15–20% z 25 XI 2026 (przesłuchania od 25 I 2027). Ogólna stawka cła obowiązująca dziś dla UE: źródła się różnią — zostawione jako „do sprawdzenia”.
- **Skala:** dla całej gospodarki UE mała (szacunki 0,1–0,3% PKB), skupiona w stali, autach i farmacji — dlatego bez nowych sygnałów w kartach UE (produkcja już łapie efekt; eksport jest kanałem, nie wynikiem).
- **Skutek w widoku:** stożek przyczyn deindustrializacji rośnie z 6 do 18 węzłów (po kliknięciu podświetla się też łańcuch boomu AI i presja na Fed). Wspólne przyczyny z dodrukiem: 3 → 13, z recesją: 3 → 12. Linii między kartami nie rysujemy — to osobna decyzja.
- **Audyt przy okazji:** poprawione nieaktualne komentarze w `data.js` (3 bramki, 3 pętle). Walidator 7/7; ostrzeżenia gęstości: deindustrializacja 6 wejść, adaptacja 5.

## 2026-12-14 — Mapa działa na telefonie
- **Zmiana (tylko `index.html`):** poniżej 720 px zwarty nagłówek w 2 wierszach; panel szczegółów jako arkusz od dołu (zamiast panelu z boku); start na całej mapie (minimalne powiększenie 12% zamiast 40–45%), dalej przesuwanie i szczypanie palcami (d3.zoom, `touch-action: none`); dymki wyłączone na ekranach dotykowych (szczegóły po stuknięciu); wysokość `100dvh`.
- **Poprawka błędu:** zmiana rozmiaru okna resetowała widok — na telefonie pasek adresu chowa się przy przewijaniu, więc mapa skakała do „Całość”. Teraz widok dopasowuje się tylko przy zmianie szerokości.
- **Ograniczenie:** w pionie cała mapa jest bardzo mała (23%) — to przegląd, czytanie wymaga przybliżenia albo obrócenia telefonu.

## 2026-12-14 — Soczewka K2: presja polityczna na Fed
- **Powód:** bramkę Fed przechylały koszt długu, demografia i inflacja, ale nie polityka — choć to temat TOP 1 w Trending News (soczewka „kogo brakuje”).
- **Fakty sprawdzone przed wpisem:** Warsh szefem Fed od 22 V 2026 (CNBC, Al Jazeera); Sąd Najwyższy, Trump v. Cook (29 VI 2026, 5:4) — odwołanie gubernator nieważne bez przyczyny i wysłuchania (SCOTUSblog); FOMC 9 XII 2026 podniósł stopy do 4,00–4,25% głosami 12:0 (oficjalny komunikat Fed, sprawdzony na federalreserve.gov).
- **Zmiana:** nowy fakt `presja_na_fed` → `dodruk_usd` (`drives`, siła `umiarkowana`: presja realna i z precedensem z lat 70., ale na razie instytucje trzymają — podwyżka 12:0, wyrok w sprawie Cook). Nie wchodzi do bramki (reguła „wyzwalacz albo przechył”). Opis `gate_fed` uzupełniony.
- **Stan:** 28 węzłów, 45 relacji; 7/7. Przegląd soczewkami zamknięty.

## 2026-12-14 — Soczewki K3 i K8: policzona skala zbrojeń i erozji podatków
- **K3 (zbrojenia → Adaptacja UE):** przemysł obronny UE ~148 mld EUR obrotu i ~500 tys. miejsc pracy (EPRS, 2024) = ~1,7% zatrudnienia w przetwórstwie (~30 mln, Eurostat). Wydatki obronne 343 → ~454 mld EUR (2024 → 2026, EDA); ~1/3 to inwestycje, czyli ~35 mld EUR/rok dodatkowego popytu na sprzęt, część z importu. Luka strukturalna (−0,84 pkt udziału przetwórstwa w strefie euro) to ~120 mld EUR/rok. **Wniosek:** zbrojenia pokryją najwyżej ~1/4–1/3 luki → strzałka `zbrojenia → adaptacja` obniżona z `umiarkowana` do `hipoteza`; hamulec `zbrojenia ┤ deindustrializacja` zostaje `umiarkowana` (podtrzymuje część przemysłu). Porównanie łączy dane UE-27 i strefy euro — rząd wielkości, nie dokładna liczba.
- **K8 (erozja podatków od płac):** PIT + składki = ~82% wpływów (CBO, FY 2026: 2 751 + 1 826 z 5 596 mld USD; poprawione z „~85%”). Goldman Sachs: 6–7% pracowników wypchniętych w ~10 lat adopcji, większość wraca do pracy; Yale Budget Lab (IV 2026): brak śladu AI w strukturze zatrudnienia. Szacunek ubytku do 2031: rząd 50–100 mld USD/rok, kilka procent deficytu. **Wniosek:** strzałki zostają `hipoteza`, opis mówi wprost, że efekt jest realny raczej po 2031 r.
- **Uwaga:** cbo.gov blokuje automatyczne sprawdzanie linków (403) — link do raportu CBO trzeba kliknąć ręcznie.

## 2026-12-14 — Soczewki K1 i K4: sygnał strukturalny UE i sygnał długu USA
- **K1:** oba scenariusze UE dostały sygnał strukturalny — udział przetwórstwa w wartości dodanej strefy euro (Eurostat `namq_10_a10`, ceny bieżące), średnia 4 kw. vs 4 kw. sprzed 5 lat: **15,6% vs 16,4% (−0,84 pkt)**. Progi symetryczne: deindustrializacja pełny przy spadku ≥ 0,5 pkt; adaptacja pełny przy braku spadku, częściowy przy spadku < 0,5 pkt. Sygnały produkcji r/r przemianowane na „(r/r, koniunktura)”. Wynik: deindustrializacja 4/4, adaptacja 0/4.
- **K4:** „AI stabilizuje dług” dostało sygnał samego długu — FRED `FYGFGDQ188S` (dług w rękach publicznych / PKB): **97,4% w II kw. 2026, +2,8 pkt r/r** → zgaszony; wynik 0,5/4. W metrykach: sygnał produktywności nie mówi, ile wzrostu pochodzi z AI.
- **Ograniczenia:** udział w cenach bieżących zależy też od cen (energia, chemia); dane długu mają ~2 kwartały opóźnienia. Nowe serie pobrane 2026-12-14; data partii sygnałów pozostaje 2026-12-13.

## 2026-12-14 — Przegląd soczewkami: teksty K5, K6, K7, K9 i kolejka K10
- **K5 ukryta ocena:** „Twarda recesja i oczyszczenie” → „…i delewarowanie” (oczyszczenie to język inwestora, dla pracownika to zwolnienia); w konsekwencjach „AI stabilizuje dług” zamiast „Przewaga USA i silny dolar” → „Mniej etatów biurowych”.
- **K6 precedens dodruku:** USA 1942–1951 (Treasury–Fed Accord) i presja polityczna w latach 70., ze źródłami Federal Reserve History.
- **K7:** opis pułapki długu rozdziela kanał budżetowy i popytu zagranicznego (Japonia).
- **K9:** płaska dekada opisana uczciwie jako scenariusz domyślny („nic się nie łamie”).
- **K10:** Chiny jako wynik, ropa, rynek pracy i Polska / „Architekt 2031” wpisane do kolejki w `MAPA.md`, bez nowych węzłów (reguła 4).
- **Czekają:** K1, K4 (pomiar), K3, K8 (skala), K2 (presja polityczna na Fed po weryfikacji faktów).

## 2026-12-14 — Produkcja ≠ dobrobyt: rozdzielone wojsko i infrastruktura, lista 8 soczewek
- **Powód:** użytkownik zauważył, że scenariusz „Adaptacja przemysłu UE” wygląda na dobry, choć sprzęt wojskowy finansowany długiem nie zarabia („jak fajerwerki”). Audyt sprawdzał logikę, nie sens — tej luki nie wyłapał.
- **Zmiana (tylko teksty):** węzeł zbrojeń → „Wojsko i infrastruktura UE”, opis rozdziela konsumpcję bezpieczeństwa (sprzęt = składka ubezpieczeniowa, wartością jest odstraszanie) od inwestycji (sieci, kolej); kontrargument Adaptacji UE: sygnały mierzą produkcję, nie dobrobyt.
- **Nowa reguła 6 w `AGENTS.md`:** lista kontrolna sensu — 8 soczewek (miara ≠ nazwa, worek, ukryta ocena, kto płaci, co potem, skala, kogo brakuje, precedens). Przegląd całej mapy soczewkami jako osobny krok.

## 2026-12-14 — Audyt B1–B6: mniej węzłów, drugi scenariusz UE, siła strzałek
- **B1 oś Tempo usunięta** (`spowolnienie`, `lobbing_agi`, `gate_chiny`): opis był sprzeczny, scenariusz dublował „Płaską dekadę”, nie miał pomiaru i stał na hipotezie lobbingu. `blokada_asml → wojna_open_weight` zastępuje bramkę Chin.
- **B2 drugi scenariusz UE** `adaptacja_ue` bez bramki (UE nie ma neutralnego wyzwalacza; reguła „wyzwalacz albo przechył”); tautologiczny `ucieczka_kapitalu_ue` usunięty. Sygnały: te same serie produkcji co deindustrializacja, czytane odwrotnie (dziś 0/3). Karty scenariuszy grupują się po rodzinie.
- **B3/B4** usunięte `protesty_nimby`, `surowce → luka_roi` i pętla `dodruk → luka_roi` (niepewny znak).
- **B5** bramka ROI pyta o adopcję („Czy firmy zarobią na AI?”) — zwrot wynika z adopcji, nie odwrotnie.
- **B6 siła na każdej strzałce** (`silna | umiarkowana | hipoteza`), pełna skala na życzenie użytkownika z warunkiem: hipoteza = linia włoskowata, silna tylko trochę grubsza od zwykłej. Walidator wymaga pola (test negatywny przechodzi).
- **Stan:** 27 węzłów, 44 relacje, 3 pętle; 7/7 niezmienników.

## 2026-12-14 — Audyt A1–A6 wdrożony: wyzwalacze vs przechyły w bramkach
- **Powód:** niezależny audyt (Gemini 4 Neon) i weryfikacja Claude’a wykazały, że presje kierunkowe w `gate_fed` wspierały obie odpowiedzi bramki — scenariusze kryzysowe nie miały żadnego hamulca.
- **Rozwiązanie:** dług → dodruk (`drives`), demografia ┤ recesja, nowy fakt `lepka_inflacja` (→ recesja, ┤ dodruk); w bramce Fed zostały wyzwalacze (krach, szok chipowy). Usunięta pętla recesja → dług (wątpliwy znak w obu wersjach). Tajwan hamuje płaską dekadę zamiast podwójnie AI-scenariusz; poprawiona arytmetyka długu; jedna miara PKB (r/r) w sygnałach (skrypt pomiaru + `data.js`: AI stabilizuje dług 1/3 → 0,5/3); etykieta „Monopol TSMC na Tajwanie”.
- **Reguła w `AGENTS.md` zmieniona:** „bramki zbierają presje” → „wyzwalacz albo przechył, nigdy oba”. Walidator: ostrzeżenie „Podwójne liczenie” zamiast „Omija bramkę” (test negatywny przechodzi).
- **Stan:** 31 węzłów, 52 relacje, 4 pętle; 7/7 niezmienników.

## 2026-12-14 — Niezależny audyt połączeń zamiast pętli poprawek
- **Powód:** chcemy sprawdzić rzetelność połączeń oczami, które nie znają naszych założeń; walidator łapie tylko błędy formalne.
- **Rozwiązanie:** jedna runda recenzji innego dostawcy (Gemini 4 Neon XHigh w Antigravity, tylko do odczytu; Codex GPT-6 Astra był niedostępny na koncie), z limitem +3 węzłów netto. Claude zweryfikował tezy i podzielił je na błędy potwierdzone (A), decyzje dyskusyjne (B) i przesady recenzenta (C). Wynik: `audyt_polaczen_2026-12-14.md`.
- **Najważniejsze odkrycie:** reguła z Etapu 2 „presje wchodzą do bramki” przesadziła — presje *kierunkowe* (dług, demografia) wspierają w widoku obie odpowiedzi bramki Fed, przez co scenariusze kryzysowe nie mają hamulców. Do poprawienia w jednej zmianie razem z resztą decyzji.

## 2026-12-14 — Ostre granice pasów i okno prognoz „najpierw Claude”
- **Pasy tła:** granice są ostre i biegną dokładnie przez środki kropek faktów i kropek scenariuszy; te kropki mają przezroczyste wnętrze, więc podział widać w ich środku (decyzja użytkownika) Przy ostrych krawędziach wystarczy mniejszy kontrast: `--zone-1..3` = #dedcd7 → #d9d8d1 → #d3d2ca.
- **Okno prognoz:** otwiera się na liczbach Claude’a i rynku z uzasadnieniem; na górze przełącznik „Kalibruj”, w którym własne odpowiedzi zapisują się automatycznie i można je zmieniać do terminu rozstrzygnięcia (wcześniej: ukryte liczby Claude’a i odpowiedź bez zmian). Ryzyko: kotwiczenie na liczbie Claude’a — w podpowiedziach jest prośba, by najpierw oszacować samemu. Prywatny `DZIENNIK_PROGNOZ.md` dalej działa bez poprawek.

## 2026-12-14 — Okno „Twoje prognozy” na stronie
- **Powód:** dziennik prognoz w pliku .md służy tylko autorowi; okno pozwala każdemu odwiedzającemu sprawdzić własną kalibrację wobec Claude’a i rynku. Przy wypełnianiu dziennika podpowiedzi pisane z pamięci rozjechały się z danymi (P3, P9), więc podpowiedzi muszą pochodzić z jednego źródła.
- **Rozwiązanie:** pytania przeniesione do `data.js` (`forecasts`), panel w `index.html` (suwak 1–99, liczba Claude’a i rynek odsłaniane po zapisie, odpowiedzi bez możliwości zmiany, wynik Briera po rozstrzygnięciu, eksport/wczytanie pliku JSON). Odpowiedzi tylko w localStorage przeglądarki — bez serwera i danych osobowych. Walidator sprawdza kontrakt prognoz i ostrzega o pytaniach po terminie bez wyniku.
- **Odrzucone:** wspólna tablica wyników wszystkich odwiedzających (wymaga serwera, ochrony przed spamem i decyzji o prywatności).
- **Koszt utrzymania:** co kwartał wpisać `outcome` rozstrzygniętych pytań (~15 min), inaczej okno staje się martwą ankietą.

## 2026-12-13 — Trzy pasy tła: Fakty / Mechanizmy i warunki / Scenariusze
- **Powód:** kierunek czytania mapy (od przyczyn do skutków) nie był widoczny na pierwszy rzut oka.
- **Rozwiązanie:** w `index.html` pod grafem leżą 3 pasy na płaszczyźnie (przesuwają się z kamerą) z etykietami u góry, każdy odrobinę ciemniejszy od tła (`--zone-1..3`: #dcdbd4 → #d5d4cc → #cccbc3), z szerokim miękkim przejściem (~48 px). Wersja 1 (różnice 4–5 jednostek) była niewidoczna, wersja 2 (ostre krawędzie, różnice do 11) wyglądała jak ciężkie bloki. Etykiety pasów nad napisem Trending News (wcześniej kolidowały). Obwódki etykiet i wnętrza kropek biorą kolor swojego pasa (`--zone`), żeby nie było jasnych łatek. Środek nazwany „Mechanizmy i warunki”, bo zawiera mechanizmy i bramki „jeśli”.

## 2026-12-13 — Etap 4: dziennik prognoz rozliczany wynikiem Briera
- **Powód:** mapa nie daje sposobu sprawdzenia, czy cokolwiek przewiduje (raport spójności, wniosek 6).
- **Rozwiązanie:** `DZIENNIK_PROGNOZ.md` — 11 pytań TAK/NIE (bezrobocie, spread HY, stopy Fed, bilans Fed, breakeven, bessa S&P 500, CapEx 2027, produktywność, produkcja Niemiec, REE, Tajwan), każde z datą i źródłem rozstrzygnięcia oraz scenariuszem mapy, który wspiera. Trzech prognozujących: użytkownik, Claude, rynek (Kalshi, gdzie istnieje). Prognoz nie poprawiamy — zmiana zdania to nowy wpis. Rozliczenie co kwartał (pierwsze 2027-03-31); skrypt dopiero po 2–3 rozliczeniach ręcznych.

## 2026-12-13 — Etap 2 planu napraw: bramka Fed zbiera wszystkie presje
- **Powód:** `dodruk_usd` miał 3 bezpośrednie napędy (`pulapka_dlugu`, `demografia_klincz`, `szok_chipow`) omijające `gate_fed`, więc bramka nie rozstrzygała, a graf przesądzał dodruk (raport spójności, 3a).
- **Rozwiązanie:** 3 napędy przepięte na `→ gate_fed` (presja na decyzję, nie jej wynik); opis bramki obejmuje wszystkie presje. Usunięta zdublowana krawędź `protesty_nimby ┤ skok_produktywnosci`. Doprecyzowane `gate_chiny` (kolejna generacja 2027–2029) i rozwidlenie w `bariera_energii`. `polarity` = znak całej pętli (opis w `AGENTS.md`, w panelu „pętla wzmacniająca / równoważąca”). `validate.js` ostrzega, gdy napęd omija bramkę wyniku. Efekt: recesja i dodruk mają po 18 węzłów w stożku przyczyn i oba zależą od tej samej decyzji Fed.

## 2026-12-13 — Etap 0 i 1 planu napraw: poprawione fakty, `signals` zamiast `prob`, rodziny scenariuszy
- **Powód:** `raport_spojnosci_2026-12-13.md` — fałszywe „prawdopodobieństwo” (suma 193% dla wykluczających się scenariuszy USA), ~10 błędów faktów, sygnały skrzywione ku status quo.
- **Rozwiązanie:**
  - **Fakty (Etap 0):** CapEx ~700–725 mld USD ≈ 2,2% PKB (było 1,4–2,2% przy 730–900 mld), paradoks Solowa: dekady (było 8–12 lat), PIT ≠ podatek od pracy, usunięte niepotwierdzone 34% private credit, REE: zawieszenie do 10 I 2027, OASI IV kw. 2032 (SSA 2026), miedź ~27 t/MW, prąd ~2× USA, `lobbing_agi` oznaczony jako hipoteza; 22 etykiety krawędzi skrócone do 2–3 słów, 3 etykiety węzłów bez nawiasów; głębokie linki do źródeł zweryfikowanych liczb.
  - **Pomiar (Etap 1):** `prob` → `signals { lit, of, date, items, market }`, nowe pole `family` (`usa_ai` wyklucza się, `ue`, `tempo` równoległe) i `MAP_DATA.families`. Sygnały: nazwa = test, bez zaprzeczeń, dolar liczony raz, dodany NFCI, Kalshi „recesja 2027” jako osobna kotwica. Wyniki: recesja 2/4 (było 3,5/5), płaska dekada 3/5 (było 4/5), dodruk 0,5/5, AI 1/3, UE 3/3.
  - **Strona:** kafelek pokazuje rodzinę i horyzont („USA · ~2031”), panel boczny listę sygnałów z progami i notą „to nie jest prawdopodobieństwo”; `validate.js` sprawdza kontrakt `family`/`signals` i zabrania pola `prob`.

## 2026-12-13 — Publikacja v2.0 na GitHub Pages: kompaktowy układ 16:9, kafelki z sygnałami dziś i `Trending News`
- **Powód:** Po rozrośnięciu mapy do 30 węzłów stary układ Dagre (`~2487×1550 px`) kurczył tekst do ~5 px („mgła”), a tytuły scenariuszy wchodziły na ramki kafelków. Ponadto ręczne szacunki w `data.js` zastąpiono pierwszym twardym pomiarem z 2026-12-13 (FRED, Kalshi, Eurostat, Wikipedia).
- **Rozwiązanie:**
  - **Geometria 16:9 i czytelność:** skompresowany statyczny układ Dagre (`nodesep: 30`, `ranksep: 82`), etykiety faktów po lewej od kropki, tytuły scenariuszy przeniesione do nagłówków kafelków (`264×82 px`), pocienione linie (`0.7 px`), zamknięte pętle zwrotne ze strzałkami kierunkowymi wzdłuż korytarza, spokojna kamera (bez skakania przy wyborze) i odznaczanie pojedynczym klikiem w puste tło.
  - **Warstwy danych (`data.js`):** wpięto pomiar z `02_robocze/pomiar_tygodnia/2026-12-13/` — monochromatyczne cieniowanie kafelków pokazuje zgodność bieżących sygnałów dziś (FRED/Kalshi/Eurostat), a zakładka `Trending News` podświetla radialnym gradientem TOP 10 tematów z Wikipedii (TOP 1: `gate_fed` / Kevin Warsh). Dodano hamulec `pulapka_dlugu ┤ plaska_dekada` (łącznie 30 węzłów, 52 relacje, 5 pętli; `validate.js` 7/7 OK).
  - **Publikacja:** zmergowano do `main` → live pod `https://michal1-ctrlkom.github.io/mapa-makro-2031/03_skrypty/`.

## 2026-12-13 — Raport spójności i kierunek: uczciwy pomiar (A) + dziennik prognoz (C)
- **Powód:** Analiza całego projektu (`raport_spojnosci_2026-12-13.md`) wykazała, że warstwa `prob` pokazuje zgodność bieżących sygnałów jako prawdopodobieństwo (wykluczające się scenariusze USA sumują się do 193%, recesja 70% przy Kalshi 28%), `dodruk_usd` omija bramkę `gate_fed` 3 bezpośrednimi napędami, a 27/45 źródeł to strony główne. Do tego ~10 błędów faktów (m.in. CapEx/PKB, paradoks Solowa, PIT ≠ podatek od pracy).
- **Decyzja:** Rama grafu zostaje bez zmian. Wdrażamy etapami: 0 fakty i źródła → 1 `prob` → `signals` + pole `family` → 2 przepięcia do `gate_fed` → 3 ostrzeżenia walidatora → 4 `DZIENNIK_PROGNOZ.md` (rozliczany wynikiem Briera) → 5 porządki dokumentów. Mapa to narzędzie scenariuszowe, nie prognoza; sprawdzalność daje dopiero dziennik prognoz.

## 2026-12-13 — Wdrożenie wersji 2.0 po dwutorowym audycie R&D (30 węzłów, 51 relacji, 6 scenariuszy, 5 pętli)
- **Powód:** Połączony audyt (nasze 2 rundy + niezależny raport `audyt_2026-12-13.md`) wykazał silny *doom-bias* (16/23 węzłów wpadało w `dodruk_usd`), brak scenariuszy środka (*płaska dekada*) i *twardej recesji*, fałszywą przyczynowość `gate_tajwan (NIE) → spowolnienie`, brak ogniwa *private credit*/SPV i zbrojeń UE, paradoks podatkowy pracy (PIT ~80%) oraz 3 zawyżenia ilościowe (`boom_gpu`, IEA ~50% zamiast 75%, miary CBO vs Treasury i wycena rynkowa TIC Japonii).
- **Rozwiązanie:**
  - Zweryfikowano i poprawiono wszystkie metryki (`boom_gpu` 1,4–2,2% PKB, IEA ~945 TWh / ~50% AI, CBO vs Treasury, TIC, Draghi IX 2024, Shenzhen EUV / BIS H200, Meta–Blue Owl >120 mld SPV, Niemcy 500 mld EUR + NATO 5% + UE SAFE 150 mld EUR).
  - Dodano 2 brakujące scenariusze (`plaska_dekada`, `recesja_oczyszczenie`), bramkę `gate_fed`, ogniwa `kredyt_prywatny`, `erozja_podatkow_pracy`, `nadwyzka_chin`, `zbrojenia_ue` (`┤` na deindustrializację UE) oraz 4 nowe pętle zwrotne (łącznie 5).
  - Zwalidowano `node 03_skrypty/validate.js` (7/7 niezmienników OK).

## 2026-12-13 — Migracja na Znakowany Warunkowy Graf Przyczynowy + walidator 7 niezmienników (`validate.js`)
- **Powód (audyt 3 ekspertów: Dziennikarz śledczy, InfoViz, Ekspert logiki warunkowej + test 24-węzłowy):** węzły-worki (`presja_hal`, `opor_i_lek`) i bezznakowe krawędzie powodowały absurdy logiczne (np. protesty NIMBY podświetlane jako przyczyna tego, że *AI spłaca dług USA*).
- **Rozwiązanie:**
  - Rozdzielono 4 role węzłów (`fact`, `mechanism`, `gate` [romb „JEŚLI”], `outcome` + karta 3 skutków) oraz 4 typy relacji (`drives`, `blocks` [półton + T-bar `┤`], `branch` [warunek z bramki], `feedback` [`↺+`/`↺−`]).
  - Dodano stały walidator `03_skrypty/validate.js` sprawdzający 7 niezmienników (acykliczność DAG, domknięcie pętli, integralność bramek, zakaz węzłów-worków, osiągalność od faktów, brak sprzeczności XOR, brak autosprzeczności).
  - W `03_skrypty/index.html` wdrożono nieruchomą geometrię bez fałszywych kresek, 3 plany kontrastu, halo na przecięciach i korytarz pętli górny/dolny.

## 2026-12-13 — Audyt 3 agentów (UX, Architektura Danych, Frontend) i przebudowa na minimalistyczny e-ink
- **Powód:** Drobne łatki na `index.html` wywołały konflikty klikania (zwijanie vs czytanie szczegółów), skakanie układu między 3 systemami współrzędnych, zasłanianie grafu przez szufladę i kruche wykrywanie wyników/pętli.
- **Rozwiązanie:**
  - **Estetyka e-ink:** papier `#e1e0db`, mikrokropki (`r=2` w okręgu `r=6.5`), cienkie linie (`0.65–0.85px`) i otwarte groty, kompaktowa typografia (`10.5px`).
  - **Czysta maszyna stanów:** tylko 2 tryby (`OVERVIEW` i `SCENARIO`) + ortogonalna szuflada (nigdy nie wyskakuje sama przy klikaniu scenariusza/kroków; otwiera się dopiero na kliknięty czarny punkt, krawędź lub `Szczegóły`).
  - **Jeden kanoniczny układ:** Dagre LR liczony raz na krawędziach przyczynowych z wyrównaną prawą kolumną wyników — zero skakania przy rozwijaniu/zwijaniu; `fitView` uwzględnia szerokość otwartej szuflady.
  - **Kontrakt `data.js`:** dodano jawne opcjonalne pola `role: "driver" | "outcome"` i `kind: "causal" | "feedback"` (odporność na pętle zwrotne i wiele źródeł przy 25–40 węzłach).

## 2026-12-13 — Przejście z Cytoscape.js na SVG (D3.js + Dagre) w stylu konstelacji mikrokropek
- **Powód:** Cytoscape.js (`<canvas>`) słabo obsługuje miękkie rozmycie (`blur`), 3-warstwową przezroczystość kropek i płynne odkrywanie ścieżek; przy 25–40 węzłach prostokątne kafelki szybko robią się ciężkie wizualnie.
- **Rozwiązanie:** Przebudowano `03_skrypty/index.html` na SVG (D3.js + Dagre z CDN): każdy węzeł to 3 koncentryczne koła (rozmyte halo + półprzezroczysty pierścień + ostry rdzeń), na start widać spokojną konstelację mikrokropek, a klikanie otwiera kolejne ścieżki (w tym pętle/sprzężenia zwrotne jako przerywane łuki), pokazuje etykiety 3–5 słów oraz otwiera panel boczny dla węzłów i klikniętych strzałek. Dodano klikalną legendę domen.
- **Do posprzątania ręcznie:** plik `mapa.canvas` nadal leży w katalogu (brak uprawnień usuwania z piaskownicy).

## 2026-12-13 — Przejście z Obsidian Canvas na interaktywny `index.html` + `data.js`
- **Powód (audyt 3 agentów: Redaktor FT, InfoViz, TRIZ):** Obsidian Canvas nie obsługuje tooltipów *hover* ani paneli bocznych, wymusza ręczne `x/y` i nie nadaje się do publikacji; dublowanie z Mermaidem w `MAPA.md` tworzyło podwójną pracę.
- **Rozwiązanie:** Jeden lekki plik `03_skrypty/index.html` (Cytoscape.js + `dagre`, auto-układ LR, tryb ciemny/jasny, hover na strzałkach i węzłach, panel boczny po kliknięciu) zasilany wyłącznie z `03_skrypty/data.js`. Twarde limity: 3–5 słów na węzeł, 2–3 słowa na strzałkę.
- **Wyrzucono:** `mapa.canvas` i zdublowany Mermaid w `MAPA.md`.

## 2026-12-13 — Zmiana struktury współpracy na wzrost organiczny
- **Powód:** Pierwszy szkic stworzył od razu 12 plików (w tym 6 pustych wydmuszek i 4 przedwczesne scenariusze), co wprowadziło szum i rozjazd między `.md` a `.canvas`.
- **Zmiana:** Pętla „najpierw rozmowa → potem zapis”, zakaz tworzenia pustych plików na zapas, brak przedwczesnych scenariuszy.
