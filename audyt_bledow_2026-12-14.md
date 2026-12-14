# Mapa Makro 2026–2031 — analiza błędów

14 XII 2026 · zewnętrzna analiza błędów (Claude), źródło: plik „Dla AI” z 2026-12-14

> **Status wdrożenia (2026-12-14):** priorytety 1, 2 (przez zmianę roli na mechanizm, bez strzałek fakt → fakt), 3, 4 (szara strefa → płaska dekada), 5, 6, 10 i teksty do 7 i 9 wprowadzone; EBC (8) i przeliczenie sygnałów UE (7) odłożone, brakujące tematy w kolejce `MAPA.md` — szczegóły w `DECYZJE.md`.

## Wnioski w skrócie

Mapa jest uczciwie zbudowana i dobrze udokumentowana, ale jej wnioski są mniej pewne, niż sugerują liczniki sygnałów. Sprawdzone liczby z USA i Chin w większości się zgadzają. Słabe miejsca to logika grafu, sposób liczenia sygnałów i jeden fałszywy precedens historyczny.

Pięć najważniejszych błędów:

1. **Systematyczne podwójne liczenie.** Prawie każdy czynnik przy parze wykluczających się wyników działa dwa razy: pcha jeden wynik i hamuje drugi. Dotyczy to obu scenariuszy UE i bramki Fed.
2. **Ukryte przyczyny między faktami.** Szok naftowy powoduje „lepką inflację”, a dług napędza presję na Fed. Reguła „fakty nie mają strzałek wejściowych” zmusza do zapisania ich jako niezależnych. Ta sama siła trafia więc do bramki Fed kilkoma drogami.
3. **Fałszywy precedens 2000 r.** Mapa twierdzi, że Fed w 2000 r. „nie uległ panice” i „pozwolił na oczyszczenie”. W rzeczywistości w 2001 r. obniżył stopy 11 razy, z 6,5% do 1,75%.
4. **Sygnały UE to jeden pomiar liczony dwa razy.** „4/4 deindustrializacja” i „0/4 adaptacja” to te same 4 serie odczytane odwrotnie. Do tego są koniunkturalne, a scenariusz dotyczy 2030 r. Mierzą też strefę euro, a nie całą UE (bez Polski).
5. **Luki w zakresie.** Chiny wpływają tylko na Europę, Tajwan ma dwie odpowiedzi, choć autor sam uważa „szarą strefę” za najbardziej prawdopodobną. Brakuje EBC i Polski.

Najlepsze zastosowanie: lista rzeczy do obserwowania i ćwiczenie w kwestionowaniu założeń. Nie traktuj jej jako prognozy.

## Błędy logiki grafu

Walidator mapy zakazuje podwójnego liczenia tylko w wąskim sensie (trigger + tilt tej samej bramki). Szersze formy podwójnego liczenia przechodzą przez niego bez przeszkód.

### Podwójne liczenie przy wynikach wykluczających się

Jeśli dwa wyniki się wykluczają, „pcha A” i „hamuje B” to ta sama informacja zapisana dwa razy. Mapa robi tak regularnie:

| Czynnik | Pcha | Hamuje | Siła |
| --- | --- | --- | --- |
| Drogi prąd UE | deindustrializacja | adaptacja | mocna + mocna |
| Eksport nadwyżek Chin | deindustrializacja | adaptacja | mocna + umiarkowana |
| Słabszy eksport UE do USA | deindustrializacja | adaptacja | umiarkowana + umiarkowana |
| Zbrojenia UE | adaptacja | deindustrializacja | hipoteza + umiarkowana |
| Lepka inflacja | twarda recesja | dodruk | mocna + mocna |

Skutek: rodzina UE wygląda na rozstrzygniętą (6 mocnych/umiarkowanych strzałek za deindustrializacją), a w rzeczywistości są 4 niezależne czynniki. Ciekawostka: zbrojenia mają słabszą strzałkę „za” (hipoteza) niż „przeciw” (umiarkowana) — ta sama siła oceniona dwiema miarami.

### Fakty, które w rzeczywistości są skutkami

- **Szok naftowy → lepka inflacja.** Sama mapa pisze, że energia w CPI rośnie o 14,1% r/r i tłumaczy większość różnicy między CPI 3,7% a bazową 2,9%. Szok naftowy trafia więc do bramki Fed bezpośrednio (mocno) i drugi raz przez „lepką inflację” (mocno, w dwie strony).
- **Pułapka długu → presja na Fed.** Presja Białego Domu wynika z kosztu długu. Obie strzałki do „dodruku” liczą tę samą siłę.
- **Szok chipów → krach CapEx → bramka Fed** oraz **szok chipów → bramka Fed** bezpośrednio. Dwie drogi tego samego szoku.

Regułę „fakty bez wejść” warto zastąpić: fakt może mieć wejście, jeśli to inny fakt. Wtedy widać, co jest niezależne.

### Rozłączność scenariuszy USA a czas

Cztery scenariusze USA mają się wykluczać, ale mają różne horyzonty: twarda recesja \~2029, reszta \~2031. Sama mapa w kontrargumentach opisuje sekwencje: najpierw korekta CapEx, potem boom adopcji; najpierw krótki szok deflacyjny, potem łagodzenie Fed. Recesja w 2028 r. i płaska dekada do 2031 r. mogą się więc zdarzyć jedna po drugiej. Rozłączność jest prawdziwa tylko dla jednej daty, a mapa jej nie podaje.

Rodzina nie jest też wyczerpująca: brak scenariusza „boom AI z inflacją” (szybki wzrost, ale bez stabilizacji długu) i scenariusza kryzysu fiskalnego przed 2031 r.

### Węzły mieszające dwie rzeczy

- **„Dźwignia private credit i SPV”** oznacza raz ilość długu (od boomu GPU), raz stres (od luki ROI). Wzrost dźwigni w hossie i stres w bessie to różne stany.
- **„Pułapka odsetek USA i Japonia”** łączy budżet USA i popyt zagraniczny z Japonii. Autor sam pisze „dwa kanały”.
- **„Drogi prąd i przeregulowanie UE”** łączy cenę energii i regulacje. Mają różne źródła i różne lekarstwa.

### Niejasne łączenie warunków

„Skok produktywności” dostaje gałąź z dwóch bramek (ROI: TAK oraz Tajwan: NIE). Graf nie mówi, czy to warunek „i”, czy „lub”. Przy „lub” brak blokady Tajwanu (wg mapy 97%) wystarcza do skoku produktywności, co jest absurdalne. Zamiar autora to zapewne „i”, ale walidator tego nie sprawdza.

Z kolei status quo w cieśninie prowadzi tylko do optymistycznego scenariusza. Nie ma strzałki do płaskiej dekady ani luki ROI, choć ciągłość dostaw jest warunkiem wszystkich trzech.

## Błędy sygnałów i progów

Liczniki sygnałów wyglądają jak pomiar, ale w większości mierzą bieżącą koniunkturę, a nie to, czy scenariusz na 2030–2031 się realizuje. Progi wybrał autor i nie są skalibrowane na historii.

| Scenariusz | Problem | Skutek |
| --- | --- | --- |
| Deindustrializacja UE 4/4 i adaptacja UE 0/4 | Te same 4 serie czytane odwrotnie | Wynik 4:0 to jeden pomiar, nie osiem |
| Deindustrializacja UE | Chemia: próg poziomu (indeks < 85), adaptacja: próg zmiany (> 0% r/r) | Asymetria: deindustrializację trudno „zgasić”, adaptację łatwo „zapalić” |
| Oba scenariusze UE | Produkcja r/r Niemiec i strefy euro to koniunktura, horyzont to \~2030 | Jedno dobre półrocze odwraca wynik |
| Oba scenariusze UE | Seria Eurostatu dla strefy euro, rodzina nazywa się „UE” | Polska, Czechy, Węgry, Szwecja poza pomiarem |
| AI stabilizuje dług | „Rentowności spadają” częściej dzieje się w recesji niż w boomie AI | Sygnał niespecyficzny |
| AI stabilizuje dług | Produktywność 2,4% r/r nie mówi, ile pochodzi z AI (mapa to przyznaje) | Sygnał niespecyficzny |
| Płaska dekada 3/5 | Sygnały zapalają się w każdym spokojnym roku (mapa to przyznaje) | Wynik 3/5 nie wspiera tezy o wolnej adopcji AI |
| Twarda recesja 2/4 | Scenariusz wymaga krachu lub szoku, a sygnały mierzą podwyżki stóp | Mierzy przechył bramki, a nie jej uruchomienie |

Dodatkowe uwagi:

- Inflacja bazowa 2,9% w listopadzie 2026 jest częściowo efektem bazy po shutdownie z 2025 r. Jeden z analityków szacuje „normalny” odczyt na ok. 2,5% ([źródło](https://www.wichitaliberty.org/economics/november-2026-cpi-report-inflation/), szacunek prywatny, nie BLS). Sygnały oparte na r/r są przez to przez kilka miesięcy przesunięte.
- Udział przetwórstwa w wartości dodanej liczony jest w cenach bieżących. Tańsza energia obniża wartość produkcji chemii, więc spadek udziału nie musi oznaczać spadku wolumenu. Mapa to zauważa, ale sygnał tego nie koryguje.
- Sekcja „Trending News” (uwaga mediów) nie ma wpływu na analizę i może sugerować wagę tematów, której nie mają.

## Weryfikacja faktów i precedensów

Z 7 sprawdzonych twierdzeń 5 się zgadza (jedno tylko częściowo potwierdzone), jedno jest błędne, a jedno nieaktualne lub sporne. Sprawdzałem tylko liczby, na których opierają się wnioski. Pozostałych ok. 100 liczb nie weryfikowałem.

| Twierdzenie mapy | Wynik | Uwaga | Źródło |
| --- | --- | --- | --- |
| Fed podniósł stopy 9 XII 2026 do 4,00–4,25%, głosowanie 12:0 | Zgadza się | Mediana FOMC na koniec 2027: 4,6%, czyli kolejne podwyżki | [Fed](https://www.federalreserve.gov/monetarypolicy/files/monetary20261209a1.pdf), [Keeping Up With Inflation](https://keepingupwithinflation.com/post/fomc-december-9-2026-rate-hike/) |
| CPI XI 2026: 3,7% r/r, bazowa 2,9% | Zgadza się | Bazowa zawyżona efektem bazy (patrz sygnały) | [BLS](https://www.bls.gov/news.release/archives/cpi_12102026.pdf) |
| Nadwyżka handlowa Chin I–XI 2026: 1,16 bln USD, eksport w XI +30,2% | Zgadza się | Eksport do USA w XI +40,2%, do UE +24,6%. Chiny zalewają też rynek USA, czego mapa nie pokazuje | [AP](https://www.actionnewsjax.com/news/business/chinas-trade-surplus/DTVW27DO7U637IGPZULMICI4WM/?outputType=amp), [Investment Executive](https://www.investmentexecutive.com/news/economy/chinas-trade-surplus-is-on-track-for-a-record-year/) |
| Fundusze OASDI wyczerpią się w 2034 r., potem 78% świadczeń | Zgadza się | Roku dla samego OASI (mapa: IV kw. 2032) nie potwierdziłem w czytanych fragmentach | [SSA](https://www.ssa.gov/oact/tr/2026/II_E_conclu.html) |
| „W 2000 r. Fed pozwolił na oczyszczenie”, „nie uległ panice” | Błędne | W 2001 r. Fed obniżył stopy 11 razy, z 6,5% do 1,75%. Właściwy precedens obrony waluty kosztem recesji to Volcker 1980–82, którego mapa zresztą cytuje jako źródło | [CNN 2001](https://money.cnn.com/2001/12/11/economy/fed/index.htm), [FRBSF](https://www.frbsf.org/research-and-insights/publications/doctor-econ/2002/01/federal-funds-discount-rate-2001/) |
| Brent 101,4 USD (8 XII 2026), ruch przez Ormuz „ułamek normy” | Nieaktualne lub sporne | Kontrakty Brent: 94,79 USD 1 XII, „znowu powyżej 90” 10 XII. W listopadzie eksport z Zatoki się odbudowywał, a import ropy do Chin wrócił do poziomu sprzed wojny. Cena spot z FRED może być wyższa niż kontrakty, ale \~10 USD różnicy wymaga sprawdzenia | [Nation Thailand](https://www.nationthailand.com/news/world/40074157), [Energy News](https://energynews.pro/en/brent-rebounds-after-revolutionary-guards-report-tankers-hit-mines-in-hormuz), [AJOT](https://www.ajot.com/news/chinas-1.16-trillion-trade-surplus-raises-stakes-for-xi-trump-summit) |
| Wojna USA i Izraela z Iranem od 28 II 2026 | Zgadza się | — | [Energy News](https://energynews.pro/en/brent-rebounds-after-revolutionary-guards-report-tankers-hit-mines-in-hormuz) |

Rachunki wewnętrzne mapy sprawdziłem ręcznie i są spójne:

- Odsetki 1,05–1,10 bln USD wobec PKB \~33 bln to 3,3% PKB i ok. 20% wpływów (5,4 bln).
- Stabilizacja długu: przy deficycie 6,2% PKB i długu \~100% PKB potrzebny jest nominalny wzrost \~6,2%/rok. Rachunek mapy jest poprawny.
- CapEx 700–725 mld USD wobec PKB 33 bln to 2,1–2,2% PKB.
- Spadek udziału przetwórstwa o 0,84 pkt przy wartości dodanej strefy euro ok. 14 bln EUR to ok. 120 mld EUR. Rząd wielkości się zgadza, ale porównywanie utraconego udziału z popytem zbrojeniowym jest mylące: przy rosnącej gospodarce mniejszy udział nie oznacza utraconej produkcji.

Drobna niespójność: dług/PKB raz podany jako 97,4% (FRED, II kw. 2026), raz jako \~100,6% (CBO, rok fiskalny). Obie liczby mogą być prawdziwe, ale mapa nie wyjaśnia różnicy.

## Brakujący aktorzy i kanały

Największa luka to Chiny jako przyczyna wyłącznie problemów Europy. Druga to brak polityki pieniężnej w Europie.

### Chiny

Chin dotyczy 8–10 z 36 węzłów, ale żaden wynik nie jest chiński. Cała ścieżka „dokąd trafi nadmiar Chin” kończy się w scenariuszach UE.

- **Brak kanału Chiny → USA.** Eksport Chin do USA wzrósł w listopadzie o 40,2% r/r, więcej niż do UE. To wpływa na inflację w USA, decyzje Fed i politykę celną, a mapa tego nie pokazuje.
- **Brak Chin jako wierzyciela USA.** W „pułapce długu” jest tylko Japonia.
- **Metale rzadkie uderzają tylko w UE.** Opis węzła wymienia amerykańską zbrojeniówkę, ale strzałki do USA brak.
- **Słabość Chin nie łączy się z Tajwanem.** Najważniejsze pytanie dla bramki Tajwanu — czy słabnące Chiny są ostrożniejsze, czy bardziej skłonne do konfliktu — nie istnieje w grafie. O blokadzie „decyduje” monopol TSMC, czyli cecha ofiary, a nie motywacja Pekinu.
- **Tajwan jako pytanie TAK/NIE.** Autor sam pisze, że najbardziej prawdopodobna jest „przewlekła szara strefa” (cła, ubezpieczenia, incydenty). Bramka ROI ma trzy odpowiedzi; Tajwan powinien mieć też trzy.

### Europa i Polska

- **Brak EBC.** Stopy w strefie euro decydują o koszcie kapitału dla przemysłu i budownictwa. Mapa ma rozbudowaną bramkę Fed i nic po stronie europejskiej.
- **Brak Rosji i Ukrainy** poza zbrojeniami. Zawieszenie broni albo odbudowa Ukrainy zmieniłyby popyt na stal, cement i maszyny w regionie.
- **Brak ETS2.** System handlu emisjami dla budynków i transportu ma wejść w życie w najbliższych latach (dokładnej daty nie sprawdzałem). Dotyka cen energii w UE bardziej bezpośrednio niż wiele węzłów obecnych w mapie.
- **Polska tylko jako zaplecze usług biurowych.** Nie ma funduszy UE, KPO, rynku mieszkań ani budownictwa.

### Inne

- **Interes Anthropic.** Prognozy podpisane „Claude” i ocena postępu AI pochodzą od modelu firmy, która jest stroną boomu AI. Mapa to uczciwie zaznacza, ale węzeł „skok produktywności” nie ma przeciwwagi z niezależnych badań poza IMF i jednym badaniem NBER.
- **Brak scenariusza politycznego USA po 2028 r.** Wybory prezydenckie 2028 mogą zmienić cła, Fed i budżet bardziej niż większość czynników w mapie.

## Mocne strony mapy

Mapa jest lepiej udokumentowana niż większość komentarzy makroekonomicznych w mediach. Najważniejsze zalety:

- **Źródło przy każdej liczbie**, z datą pomiaru i oznaczeniem, co jest szacunkiem, a co danymi oficjalnymi.
- **Siła strzałek jawnie opisana** (mocna, umiarkowana, hipoteza). Łatwo wskazać, które powiązania są słabe.
- **Kontrargument przy każdym węźle.** Wiele z błędów opisanych w tym raporcie autor sam zauważa w kontrargumentach, choć nie przenosi ich do struktury grafu.
- **Prognozy do rozliczenia.** 12 pytań TAK/NIE z datą, źródłem i oceną Briera. Za kilka miesięcy będzie wiadomo, czy model trafia.
- **Rachunki zamiast przymiotników.** Skala zbrojeń wobec luki przemysłowej, ubytek podatków od płac, warunek stabilizacji długu — policzone i spójne.
- **Walidator logiki** i dziennik decyzji w repozytorium. Można sprawdzić, dlaczego coś zmieniono.
- **Większość sprawdzonych liczb jest aktualna** na 14 XII 2026.

## Proponowane poprawki i ograniczenia

Najwięcej da usunięcie podwójnego liczenia i rozdzielenie sygnałów strukturalnych od koniunkturalnych. Poprawki w języku grafu:

| Priorytet | Zmiana | Element grafu |
| --- | --- | --- |
| 1 | Przy parach wykluczających się wyników zostawić jedną strzałkę na czynnik („pcha A”), usunąć lustrzane „hamuje B” | 5 par krawędzi z tabeli w sekcji o logice |
| 2 | Pozwolić na strzałki fakt → fakt; dodać szok\_naftowy → lepka\_inflacja i pulapka\_dlugu → presja\_na\_fed | Reguła walidatora nr 1 |
| 3 | Zamienić precedens „2000 r.” na „1980–82 (Volcker)” | recesja\_oczyszczenie, gate\_fed |
| 4 | Dodać trzecią odpowiedź „SZARA STREFA” w bramce Tajwanu, z krawędziami do płaskiej dekady i do inflacji | gate\_tajwan |
| 5 | Dodać strzałkę slabosc\_chin → gate\_tajwan (siła: hipoteza) | nowa krawędź |
| 6 | Dodać nadwyzka\_chin → lepka\_inflacja (ujemną, tani import) i surowce\_krytyczne → USA | nowe krawędzie |
| 7 | Rozdzielić sygnały UE: strukturalne (5 lat) decydują, koniunkturalne tylko jako ostrzeżenie; liczyć jedną serię raz | adaptacja\_ue, deindustrializacja\_ue |
| 8 | Dodać fakt „EBC i koszt kapitału w UE” | nowy węzeł |
| 9 | Podać datę, dla której wyniki USA się wykluczają, albo dopuścić sekwencje | rodzina usa\_ai |
| 10 | Rozdzielić kredyt\_prywatny na „skalę dźwigni” i „stres kredytowy” | kredyt\_prywatny |

### Ograniczenia tej analizy

- Sprawdziłem 7 kluczowych twierdzeń w aktualnych źródłach. Pozostałych liczb, m.in. danych z Eurostatu, CBO i chińskich nieruchomości, nie weryfikowałem.
- Nie czytałem repozytorium (dziennika decyzji, walidatora, notatek). Część uwag mogła być już tam omówiona.
- Ten raport też napisał model Claude, czyli ten sam typ modelu, który pomógł zbudować mapę. To nie jest niezależna recenzja. Dobrym testem byłaby ocena ekonomisty albo innego modelu.

### Źródła

Mapa: [mapa-makro-2031 (repozytorium)](https://github.com/michal1-ctrlkom/mapa-makro-2031), plik kontekstowy z 14 XII 2026. Pozostałe źródła są podlinkowane w tabeli weryfikacji.
