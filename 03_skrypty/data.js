// NARZEDZIE: mapa_makro_dane
// PROGRAM:   Przegladarka (index.html + D3.js SVG)
// CO ROBI:   Jedno zrodlo prawdy dla Znakowanego Warunkowego Grafu Przyczynowego (v2.0, 2026-2031)
// URUCHOM:   Otworz dwuklikiem C:\Projekty\mapa-makro-2031\03_skrypty\index.html
// ZALEZY:    index.html, validate.js
// REJESTR:   C:\Projekty\mapa-makro-2031\MAPA.md

window.MAP_DATA = {
  meta: {
    title: "Mapa Makro 2026–2031",
    subtitle: "Znakowany graf przyczynowo-skutkowy (v2.0)",
    updated: "2026-12-14",
    activeNodeId: "gate_fed",
    highlights: {
      media: {
        label: "Trending News",
        tag: "TRENDING NEWS · TOP 1: FED / WARSH",
        weights: {
          gate_fed: 1.0,
          nadwyzka_chin: 0.62,
          wojna_open_weight: 0.59,
          zbrojenia_ue: 0.54,
          skok_produktywnosci: 0.50,
          surowce_krytyczne: 0.45,
          pulapka_dlugu: 0.43,
          boom_gpu: 0.42,
          plaska_dekada: 0.35
        },
        stats: {
          gate_fed: "3,01× · 57,3 tys. (Warsh 6,29×)",
          nadwyzka_chin: "1,20× · 10,6 tys.",
          wojna_open_weight: "1,04× · 25,5 tys.",
          zbrojenia_ue: "0,96× · 23,6 tys.",
          skok_produktywnosci: "1,18× · 2,2 tys.",
          surowce_krytyczne: "0,89× · 13,2 tys.",
          pulapka_dlugu: "1,01× · 3,8 tys.",
          boom_gpu: "0,72× · 91,5 tys. (max wolumen)",
          plaska_dekada: "0,96× · 4,6 tys."
        }
      }
    }
  },
  families: {
    usa_ai: { label: "USA: AI i dług", short: "USA", note: "Cztery scenariusze tej rodziny opisują stan około 2031 r. i wykluczają się — spełni się najwyżej jeden. Po drodze możliwe są sekwencje (np. recesja ok. 2028 r., a potem płaska dekada); liczy się stan końcowy. Rodzina nie jest wyczerpująca: brak np. boomu AI z inflacją i kryzysu fiskalnego przed 2031 r." },
    ue: { label: "Unia Europejska", short: "UE", note: "Dwa scenariusze tej rodziny wykluczają się; oś regionalna może zajść równolegle ze scenariuszami USA, a łączy je kanał eksportu do USA (cła, popyt, kurs dolara)." }
  },
  forecasts: {
    created: "2026-12-13",
    note: "Pytania TAK/NIE z datą i źródłem rozstrzygnięcia. Panel pokazuje najpierw liczby Claude’a i rynku; w trybie „Kalibruj” można zapisywać i zmieniać własne (do terminu rozstrzygnięcia). Wynik w skali Briera: (p − wynik)², 0 = idealnie, 0,25 = zawsze 50%.",
    items: [
      {
        id: "p1",
        q: "Czy stopa bezrobocia w USA za którykolwiek miesiąc od XII 2026 do VI 2027 wyniesie co najmniej 4,5%?",
        resolve: { date: "2027-07-15", source: "BLS, FRED UNRATE", url: "https://fred.stlouisfed.org/series/UNRATE" },
        now: "4,0% (XI 2026), −0,3 pkt w 6 mies.",
        hintBase: "Skok o 0,5 pkt w pół roku zdarzał się prawie wyłącznie na starcie recesji.",
        hintTrend: "Bezrobocie spada, reguła Sahm jest ujemna (−0,03).",
        node: "recesja_oczyszczenie",
        market: null,
        claude: 15,
        why: "Potrzebny skok o 0,5 pkt przy spadającym bezrobociu; rynek Kalshi wycenia recesję w całym 2027 na ~28%.",
        outcome: null
      },
      {
        id: "p2",
        q: "Czy spread obligacji śmieciowych USA zamknie dowolny dzień powyżej 5,0% przed 2027-12-31?",
        resolve: { date: "2028-01-05", source: "FRED BAMLH0A0HYM2", url: "https://fred.stlouisfed.org/series/BAMLH0A0HYM2" },
        now: "3,76%, +1,06 pkt w 3 mies.",
        hintBase: "Powyżej 5% spread był w latach stresu (2020, 2022), w spokojnych latach nie.",
        hintTrend: "Poziom jest niski, ale rośnie szybko.",
        node: "recesja_oczyszczenie",
        market: null,
        claude: 25,
        why: "Szybki wzrost to sygnał ostrzegawczy, ale poziom wyjściowy jest niski.",
        outcome: null
      },
      {
        id: "p3",
        q: "Czy górna granica stóp Fed po posiedzeniu w czerwcu 2027 będzie wyższa niż 4,25%?",
        resolve: { date: "2027-06-30", source: "FRED DFEDTARU", url: "https://fred.stlouisfed.org/series/DFEDTARU" },
        now: "4,25%, +0,50 pkt w 12 mies.",
        hintBase: "Fed zmienia kierunek powoli; seria podwyżek trwa zwykle kilka posiedzeń.",
        hintTrend: "Fed podnosił stopy w 2026, inflacja CPI 3,7%, bezrobocie nie rośnie.",
        node: "recesja_oczyszczenie",
        market: { p: 76, note: "Kalshi KXFED-27JUN, mało płynny: bid 65 / ask 88" },
        claude: 65,
        why: "Rynek widzi dalsze podwyżki, ale do czerwca może przyjść obniżka; biorę mniej niż rynek z powodu szerokiego spreadu ofert.",
        outcome: null
      },
      {
        id: "p4",
        q: "Czy bilans Fed w ostatnim odczycie 2027 r. będzie wyższy niż 7 080 mld USD (+5% wobec XII 2026)?",
        resolve: { date: "2028-01-05", source: "FRED WALCL", url: "https://fred.stlouisfed.org/series/WALCL" },
        now: "6 743 mld USD, +3,2% r/r",
        hintBase: "Tak szybki wzrost był tylko przy skupie obligacji (QE: 2008–14, 2020–21).",
        hintTrend: "Bilans rośnie powoli, Fed podnosi stopy, nikt nie zapowiada QE.",
        node: "dodruk_usd",
        market: null,
        claude: 20,
        why: "+5% wymagałoby wyraźnego skupu obligacji, którego nic dziś nie zapowiada.",
        outcome: null
      },
      {
        id: "p5",
        q: "Czy 10-letnie oczekiwania inflacyjne rynku przekroczą 2,6% w dowolnym dniu przed 2027-12-31?",
        resolve: { date: "2028-01-05", source: "FRED T10YIE", url: "https://fred.stlouisfed.org/series/T10YIE" },
        now: "2,09%, −0,27 pkt w 3 mies.",
        hintBase: "Powyżej 2,6% były głównie w 2021–22, przy szoku inflacyjnym po pandemii.",
        hintTrend: "Oczekiwania spadają, choć bieżąca inflacja CPI wynosi 3,7%.",
        node: "dodruk_usd",
        market: null,
        claude: 10,
        why: "Wymaga +0,5 pkt wbrew trendowi — tylko przy szoku inflacyjnym albo utracie wiary w niezależność Fed.",
        outcome: null
      },
      {
        id: "p6",
        q: "Czy S&P 500 zamknie dowolny dzień 2027 r. co najmniej 20% poniżej swojego najwyższego zamknięcia?",
        resolve: { date: "2028-01-05", source: "notowania dzienne S&P 500", url: "https://fred.stlouisfed.org/series/SP500" },
        now: "indeks strachu VIX 26,2",
        hintBase: "Po 1950 r. bessa zdarzała się mniej więcej raz na 4–5 lat (przybliżenie).",
        hintTrend: "VIX podwyższony, giełda mocno skupiona na spółkach AI.",
        node: "krach_capex",
        market: null,
        claude: 25,
        why: "Częstość historyczna ~20–25% na rok, lekko podbita przez VIX i koncentrację na AI.",
        outcome: null
      },
      {
        id: "p7",
        q: "Czy łączny CapEx na 2027 zapowiedziany przez Amazon, Microsoft, Alphabet i Meta będzie wyższy niż na 2026?",
        resolve: { date: "2027-02-28", source: "raporty kwartalne spółek za Q4 2026", url: "https://www.sec.gov/edgar/search/" },
        now: "~700–725 mld USD w 2026",
        hintBase: "Od 2023 r. każdy rok przynosił wzrost; cięcia zdarzają się zwykle dopiero po szoku.",
        hintTrend: "W II połowie 2026 firmy jeszcze podnosiły plany.",
        node: "boom_gpu",
        market: null,
        claude: 85,
        why: "Plany rosły jeszcze jesienią 2026; cięcie w ciągu jednego kwartału wymagałoby szoku.",
        outcome: null
      },
      {
        id: "p8",
        q: "Czy wzrost produktywności pracy w USA r/r w danych za Q3 2027 przekroczy 2,5%?",
        resolve: { date: "2027-12-15", source: "BLS, FRED OPHNFB (r/r)", url: "https://fred.stlouisfed.org/series/OPHNFB" },
        now: "2,4% r/r (Q3 2026)",
        hintBase: "Średnio produktywność rośnie 1,5–2% rocznie; powyżej 2,5% tylko w niektórych latach (np. koniec lat 90.).",
        hintTrend: "Dziś tuż pod progiem; ta seria mocno skacze.",
        node: "ai_splaca_dlug",
        market: null,
        claude: 30,
        why: "Blisko progu, ale produktywność ma tendencję do powrotu do średniej.",
        outcome: null
      },
      {
        id: "p9",
        q: "Czy produkcja przemysłowa Niemiec za VI 2027 będzie niższa niż rok wcześniej?",
        resolve: { date: "2027-09-15", source: "Eurostat, produkcja przemysłowa DE", url: "https://ec.europa.eu/eurostat/databrowser/view/sts_inpr_m/default/table" },
        now: "−2,6% r/r (X 2026)",
        hintBase: "Od 2018 r. niemiecka produkcja spadała r/r w większości miesięcy.",
        hintTrend: "Trend spadkowy; niska baza i zamówienia zbrojeniowe mogą dać dodatni odczyt.",
        node: "deindustrializacja_ue",
        market: null,
        claude: 55,
        why: "Trend jest spadkowy, ale niska baza i zbrojenia mogą to odwrócić — prawie rzut monetą.",
        outcome: null
      },
      {
        id: "p10",
        q: "Czy Chiny przywrócą zaostrzenia eksportu metali ziem rzadkich z X 2025 (bez kolejnego zawieszenia) przed 2027-03-31?",
        resolve: { date: "2027-03-31", source: "komunikaty MOFCOM, Reuters", url: "https://english.mofcom.gov.cn/" },
        now: "zawieszone do 2027-01-10 (komunikat MOFCOM 58/2026)",
        hintBase: "Chiny używają tej dźwigni przy eskalacjach z USA; w spokojnych okresach przedłużają zawieszenia.",
        hintTrend: "Rozejm handlowy USA–Chiny na razie się trzyma.",
        node: "surowce_krytyczne",
        market: null,
        claude: 20,
        why: "Poprzedni termin zawieszenia został przedłużony, a rozmowy USA–Chiny trwają.",
        outcome: null
      },
      {
        id: "p11",
        q: "Czy Chiny ogłoszą blokadę lub kwarantannę Tajwanu (oficjalne zatrzymywanie statków handlowych) przed 2027-12-31?",
        resolve: { date: "2028-01-05", source: "Reuters, AP", url: "https://www.reuters.com/world/asia-pacific/" },
        now: "brak; działania w szarej strefie",
        hintBase: "Od 1958 r. nie było realnej blokady — tylko ćwiczenia i pokazy siły.",
        hintTrend: "Ćwiczeń jest coraz więcej; część analityków wskazuje 2027 jako rok gotowości chińskiej armii.",
        node: "gate_tajwan",
        market: null,
        claude: 3,
        why: "Zdarzenie skrajne o ogromnych kosztach dla samych Chin; najbardziej prawdopodobna jest dalsza szara strefa.",
        outcome: null
      },
      {
        id: "p12",
        q: "Czy w dowolnych 12 miesiącach kończących się do 31 XII 2027 najwyższy wynik w indeksie Epoch ECI wzrośnie o co najmniej 30 pkt („szybki rok” AI)?",
        resolve: { date: "2028-01-31", source: "Epoch AI – Epoch Capabilities Index (eci_scores.csv, czołówka wg daty wydania modelu)", url: "https://epoch.ai/benchmarks/eci" },
        now: "172,4 (Claude Fable 5.2, XI 2026); +15,0 pkt w 12 mies.",
        hintBase: "Od 2023 r. czołówka nigdy nie urosła o 30 pkt w rok — rekord to ok. 24 pkt.",
        hintTrend: "Ostatnie 12 mies.: +15 pkt (rok wcześniej +22); Anthropic i METR widzą przyspieszenie wewnątrz laboratoriów, publiczne pomiary jeszcze nie.",
        node: "gate_roi",
        market: null,
        claude: 20,
        why: "Trzeba podwoić zeszłoroczne tempo. Przyspieszenie badań widać w laboratoriach (METR: ok. 1,9×), ale nie w publicznych danych; przegląd FRI daje 12% (model trendu) do 36% (zespół modeli AI). Epoch przelicza wyniki wstecz, co dodaje niepewności.",
        outcome: null
      }
    ]
  },
  domains: {
    ai: { label: "Technologia i AI" },
    energia: { label: "Energia i sieci" },
    polityka: { label: "Polityka i społeczeństwo" },
    demografia: { label: "Demografia" },
    geopolityka: { label: "Geopolityka" },
    rynek: { label: "Rynek i CapEx" },
    dlug: { label: "Dług i waluty" }
  },
  nodes: [
    /* ================= FAKTY (role: "fact", lewa kolumna) ================= */
    {
      id: "boom_gpu",
      label: "Boom CapEx na starzejące GPU",
      domain: "ai",
      role: "fact",
      hover: "Amazon, Microsoft, Alphabet i Meta wydają w 2026 r. ~700–725 mld USD (~2,2% PKB USA) na infrastrukturę AI przy 5–6-letniej amortyzacji księgowej.",
      metrics: [
        "CapEx Amazon, Microsoft, Alphabet i Meta (plany 2026 po Q2): ~700–725 mld USD ≈ 2,1–2,2% PKB USA (PKB nominalny ~33 bln USD, BEA Q3 2026); z Oracle i CoreWeave więcej",
        "Amortyzacja księgowa (10-K): Meta 5,5 r., AWS 5 r., MSFT/Google 6 r. vs 2–3 lata szybkiego starzenia generacji GPU (szacunek, sporny)",
        "Cykl NVIDIA: Hopper (2023–24) → Blackwell (2025–26) → Vera Rubin"
      ],
      details: "Skala nakładów Big Tech zbliża się do wielkich fal inwestycyjnych XX w. (choć wciąż poniżej szczytu brytyjskiej gorączki kolejowej z 1847 r. ~6,7% PKB). W przeciwieństwie do stalowych torów, procesory GPU szybko tracą konkurencyjność energetyczną wobec kolejnych generacji, a producenci pamięci (np. Micron) przerzucają moce na HBM z przedpłatami.",
      counterargument: "Starsze klastry (np. A100 po >5 latach i H100) wciąż pracują przy inferencji; dodatkowo własne chipy ASIC/TPU (Google, AWS, Meta) obniżają zależność od drogich GPU NVIDII, a hale i sieci zostają na dekady.",
      sources: [
        { label: "SEC EDGAR – Big Tech 10-K", url: "https://www.sec.gov/edgar/searchedgar/companysearch" },
        { label: "Yahoo Finance / FT – CapEx wielkiej czwórki 2026 (~725 mld USD)", url: "https://finance.yahoo.com/markets/article/magnificent-7-earnings-rush-reveals-ai-spending-surge-with-hyperscaler-capex-set-to-reach-725-billion-in-2026-224901707.html" },
        { label: "BEA – PKB USA, Q3 2026", url: "https://www.bea.gov/news/2026/gdp-second-estimate-and-corporate-profits-3rd-quarter-2026" },
        { label: "NVIDIA GTC Roadmap", url: "https://www.nvidia.com/gtc/" }
      ]
    },
    {
      id: "bariera_energii",
      label: "Bariera sieci i transformatorów",
      domain: "energia",
      role: "fact",
      hover: "Popyt centrów danych ma się podwoić do ~945 TWh w 2030 r., ale w USA na duży transformator czeka się średnio ~2,5 roku, a na przyłącze 4–7 lat.",
      metrics: [
        "IEA Energy and AI (Base Case): popyt centrów danych rośnie z ~415 TWh (2024) do ~945 TWh w 2030 r. (~50% przyrostu to AI)",
        "NERC (2024): czas oczekiwania na duży transformator 80–210 tyg. (średnio ~120 tyg.); kolejki przyłączeniowe 4–7 lat (szacunek)",
        "Asymetria: Chiny mają ~60% światowych mocy produkcji transformatorów (szacunek przypisywany IEA, podawany przez źródła chińskie — do potwierdzenia) i sieci UHV"
      ],
      details: "Zegar krzemu (nowa generacja GPU co 1–2 lata) zderza się z zegarem miedzi i stali. Megaklastry treningowe uciekają na tani gaz (Teksas, Zatoka Perska — co dodatkowo konkuruje o amerykański LNG z Europą), ale w gęstych hubach USA i UE (gdzie kluczowa jest suwerenność danych i przepisy) przesył i transformatory stanowią twarde wąskie gardło. Niedobór mocy podnosi koszty nowych projektów (stąd strzałka do luki ROI), a wyższe rachunki za prąd, pobór wody i hałas wywołują lokalne protesty (NIMBY), które blokują pozwolenia na hale i linie przesyłowe w USA i UE.",
      counterargument: "Sieci, transformatory i elektrownie pracują 30–50 lat; ekspansja wydajnych ASIC/TPU, optymalizacja modeli oraz szybkie OZE z magazynami bateryjnymi (BESS) i kapitał Zatoki (ZEA/Arabia Saudyjska) częściowo omijają kolejkę sieciową.",
      sources: [
        { label: "IEA – Energy and AI", url: "https://www.iea.org/reports/energy-and-ai" },
        { label: "China Daily (I 2026) – udział Chin w produkcji transformatorów", url: "https://www.chinadaily.com.cn/a/202601/14/WS6966ebb2a310d6866eb338e7.html" }
      ]
    },
    {
      id: "pulapka_dlugu",
      label: "Pułapka odsetek USA i Japonia",
      domain: "dlug",
      role: "fact",
      hover: "Odsetki USA sięgają ~1,05–1,10 bln USD/rok (~20% podatków) przy deficycie 6,2% PKB, a portfel obligacji USA w Japonii skurczył się o ~122 mld USD.",
      metrics: [
        "CBO (FY 2026): deficyt ~2,0 bln USD (~6,2% PKB) przy wpływach ~5,4 bln; odsetki netto ~1,05–1,10 bln USD (~3,3% PKB, ~19–20% wpływów — szacunek, końcowa liczba do sprawdzenia)",
        "Dług USA (FY 2026): ~32,1 bln USD w rękach publicznych (CBO, ~100,6% PKB); dług brutto >40 bln USD (Treasury, ~120–125% PKB)",
        "U.S. Treasury TIC (2026): wartość rynkowa portfela obligacji USA w Japonii spadła z 1,185 bln (XII'25) / 1,239 bln (II'26) do 1,068 bln (VIII'26; IX'26 ~1,063 — do sprawdzenia) — wycena rynkowa + interwencje"
      ],
      details: "Węzeł łączy dwa kanały. Budżetowy: dług USA rośnie nawet bez recesji, a odsetki zjadają przestrzeń fiskalną — to rodzi presję polityczną na niższe stopy (węzeł „Presja polityczna na Fed”) i hamuje scenariusze bez kryzysu (AI stabilizuje dług, płaska dekada). Popytu zagranicznego: Japonia (nr 1 wierzyciel zagraniczny USA) działa jak zawór płynności — słaby jen (okresowo >160/USD) wymusza interwencje walutowe, a normalizacja stóp Banku Japonii zachęca do repatriacji kapitału i zwijania yen carry trade, co podnosi koszt kapitału i karmi strzałkę do private credit.",
      counterargument: "Większość długu USA (ok. 3/4 długu brutto, ok. 70% długu w rękach publicznych) trzymają podmioty krajowe i Fed; brak równie płynnej alternatywy dla dolara sprawia, że w pierwszej fazie paniki globalny kapitał wciąż ucieka do amerykańskich obligacji.",
      sources: [
        { label: "CBO – Monthly Budget Review, podsumowanie FY 2026", url: "https://www.cbo.gov/publication/61986" },
        { label: "U.S. Treasury TIC – posiadacze obligacji USA (tabela 5)", url: "https://ticdata.treasury.gov/resource-center/data-chart-center/tic/Documents/slt_table5.html" }
      ]
    },
    {
      id: "blokada_asml",
      label: "Kontrola eksportu chipów i EUV",
      domain: "geopolityka",
      role: "fact",
      hover: "Brak maszyn ASML EUV zmusza SMIC do droższej litografii DUV (2–3× dłuższy cykl), ale chiński prototyp EUV (2025) i zmienne zgody USA na H200 podważają trwałość muru.",
      metrics: [
        "SMIC / Huawei Ascend 910C: 7nm na DUV multi-patterning wydłuża czas wafla 2–3× i obniża uzysk (szacunek)",
        "Reuters (XII 2025): chiński prototyp EUV w Shenzhen ukończony na pocz. 2025; komercyjne chipy najwcześniej 2028, bardziej prawdopodobnie ~2030",
        "U.S. BIS (I 2026): zwrot ws. Nvidia H200 na ocenę case-by-case (limit 50% alokacji USA) — kontrola eksportu to zmienna polityka, nie stały mur"
      ],
      details: "Litografia EUV ASML (łańcuch ~5000 dostawców, optyka Zeiss) pozostaje głównym wąskim gardłem Chin w oknie 2026–2029, ale Pekin buduje własne prototypy (prototyp EUV w Shenzhen, akademicki projekt SSMB-EUV), a Waszyngton cyklicznie luzuje i zaostrza limity sprzedaży chipów inferencyjnych.",
      counterargument: "Mimo niższego uzysku Huawei i SMIC skalują krajowe wolumeny wspierane przez państwo oraz łączenie chipletów (3D stacking).",
      sources: [
        { label: "Federal Register – przegląd licencji na chipy AI do Chin (15 I 2026)", url: "https://www.govinfo.gov/content/pkg/FR-2026-01-15/html/2026-00789.htm" },
        { label: "U.S. BIS – zmiana zasad licencji na półprzewodniki do Chin (I 2026)", url: "https://bis.gov/press-release/department-commerce-revises-license-review-policy-semiconductors-exported-china" }
      ]
    },
    {
      id: "demografia_klincz",
      label: "Starzenie i klincz emerytalny USA",
      domain: "demografia",
      role: "fact",
      hover: "Baby Boomers kończą przechodzić na emeryturę do 2031 r., sztywne wydatki + odsetki zjadają ~75–80% budżetu USA, a fundusz OASI kończy się ~2032 r.",
      metrics: [
        "Raport Powierników SSA 2026: fundusz OASI wyczerpuje się w IV kw. 2032 (potem ~78% świadczeń); łącznie OASDI: III kw. 2034",
        "CBO: wydatki obowiązkowe (Social Security, Medicare) + odsetki sięgają ~75% budżetu i rosną ku ~80%",
        "ONZ / Bruegel / CSIS: równoległe starzenie UE i spadek liczby pracowników w Chinach („starzeją się przed wzbogaceniem”)",
        "CBO (II 2026): aktywność zawodowa spada z 62,5% (2025) do 61,9% (2036); od 2030 r. zgonów jest więcej niż urodzeń, a cały wzrost ludności daje imigracja — siła robocza rośnie bardzo wolno"
      ],
      details: "Starzenie społeczeństwa jednocześnie spowalnia naturalny popyt konsumpcyjny (emeryci wydają mniej na dobra trwałe i kredyt) oraz usztywnia wydatki państwa. Ponieważ najstarsi wyborcy mają w USA najwyższą frekwencję, żadna z partii nie chce ciąć świadczeń przed wyborami.",
      counterargument: "Historycznie Kongres USA potrafił uchwalić ponadpartyjną reformę emerytalną na krawędzi kryzysu (jak w 1983 r.), a niedobór rąk do pracy przyspiesza automatyzację.",
      sources: [
        { label: "SSA – Raport Powierników 2026", url: "https://www.ssa.gov/oact/TR/2026/II_A_highlights.html" },
        { label: "UN World Population Prospects", url: "https://population.un.org/wpp/" },
        { label: "CBO – The Budget and Economic Outlook: 2026 to 2036", url: "https://www.cbo.gov/publication/61882" }
      ]
    },
    {
      id: "lepka_inflacja",
      label: "Lepka inflacja i jastrzębi Fed",
      domain: "dlug",
      role: "mechanism",
      hover: "Inflacja bazowa w USA (bez energii i żywności) wynosi 2,9% r/r — powyżej celu 2% — a Fed w ciągu roku podniósł górną granicę stóp o 0,5 pkt do 4,25%.",
      metrics: [
        "FRED CPIAUCSL / CPILFESL (XI 2026): CPI 3,7% r/r, inflacja bazowa 2,9% r/r (pomiar 2026-12-13)",
        "FRED DFEDTARU: górna granica stóp Fed 4,25%, +0,50 pkt w 12 mies. (pomiar 2026-12-13)",
        "FRED T10YIE: 10-letnie oczekiwania inflacyjne rynku 2,09%, −0,27 pkt w 3 mies. (pomiar 2026-12-13)",
        "Efekt bazy: odczyty r/r są przez kilka miesięcy zaburzone przez przerwę w pracy rządu (shutdown) jesienią 2025 r.; prywatny szacunek „normalnej” inflacji bazowej to ok. 2,5% (szacunek prywatny, nie BLS — do sprawdzenia)"
      ],
      details: "Węzeł opisuje lepką część inflacji — bazową, bez energii. Energię (ceny energii w CPI +14,1% r/r, stąd CPI 3,7%) niesie osobny węzeł „Szok naftowy”, który wchodzi do bramki Fed jako wyzwalacz — dzięki temu ta sama siła nie jest liczona dwa razy. Tani import z Chin może tę inflację obniżać (hipoteza: cła USA ten kanał częściowo zamykają). Inflacja powyżej celu działa jak kotwica: dopóki Fed broni wiarygodności, skup obligacji i tolerowanie wyższej inflacji są kosztowne politycznie i rynkowo. To przechyla decyzję Fed ku obronie dolara, nawet kosztem recesji.",
      counterargument: "Rynkowe oczekiwania inflacyjne spadają (2,09%), a inflacja bazowa 2,9% jest bliżej celu niż CPI — jeśli inflacja szybko opadnie, kotwica przestanie wiązać Fed.",
      sources: [
        { label: "FRED – CPI (CPIAUCSL)", url: "https://fred.stlouisfed.org/series/CPIAUCSL" },
        { label: "FRED – górna granica stóp Fed (DFEDTARU)", url: "https://fred.stlouisfed.org/series/DFEDTARU" },
        { label: "FRED – 10-letnie oczekiwania inflacyjne (T10YIE)", url: "https://fred.stlouisfed.org/series/T10YIE" },
        { label: "Wichita Liberty – CPI za XI 2026 i efekt shutdownu (szacunek prywatny)", url: "https://www.wichitaliberty.org/economics/november-2026-cpi-report-inflation/" }
      ]
    },
    {
      id: "presja_na_fed",
      label: "Presja polityczna na Fed",
      domain: "polityka",
      role: "mechanism",
      hover: "Biały Dom naciska na niższe stopy, prezydent mianował Kevina Warsha szefem Fed (V 2026) i próbował odwołać gubernator Lisę Cook — Sąd Najwyższy to zablokował (VI 2026).",
      metrics: [
        "Kevin Warsh zaprzysiężony na szefa Fed 22 V 2026 (Senat zatwierdził go 13 V głosami partyjnymi), następca Jerome’a Powella",
        "Sąd Najwyższy, Trump v. Cook (29 VI 2026, 5:4): odwołanie gubernator Cook nieważne bez podania przyczyny i możliwości odpowiedzi; sądy mogą badać, czy przyczyna odwołania jest wystarczająca",
        "Mimo nacisku na obniżki Fed pod Warshem podniósł stopy 9 XII 2026 do 4,00–4,25% (głosowanie 12:0)",
        "Wybory 3 XI 2026 (wyniki wstępne, do sprawdzenia w oficjalnych): Demokraci zdobyli Izbę Reprezentantów i Senat (ok. 54 mandaty); od I 2027 Senat z większością opozycji zatwierdza kandydatów do Rady Gubernatorów Fed"
      ],
      details: "Presja polityczna to kierunkowy przechył ku dodrukowi: Biały Dom chce tańszej obsługi długu i niższych stóp, a wpływ na skład Rady Gubernatorów to najkrótsza droga. Na razie instytucje trzymają — Sąd Najwyższy chroni gubernatorów przed odwołaniem bez przyczyny, a Fed pod nowym szefem podnosi stopy. Źródłem presji jest m.in. koszt obsługi długu (węzeł „Pułapka odsetek”) — dlatego dług działa na dodruk przez ten węzeł, a nie drugą, równoległą strzałką. Presja działa najmocniej w kryzysie, gdy recesja i rosnący deficyt dają argument za ratunkiem (precedens: lata 70.).",
      counterargument: "Grudniowa podwyżka pod Warshem i wyrok w sprawie Cook pokazują, że niezależność Fed na razie się utrzymuje; rynek obligacji karze sygnały politycznego sterowania wyższymi rentownościami, co samo hamuje presję. Od 2027 r. trzeci hamulec: Senat z większością Demokratów może blokować nominacje do Fed.",
      sources: [
        { label: "Federal Reserve – komunikat FOMC (9 XII 2026)", url: "https://www.federalreserve.gov/newsevents/pressreleases/monetary20261209a.htm" },
        { label: "SCOTUSblog – Trump v. Cook (VI 2026)", url: "https://www.scotusblog.com/2026/06/court-prevents-trump-from-firing-fed-governor/" },
        { label: "Al Jazeera – Warsh zaprzysiężony na szefa Fed (V 2026)", url: "https://www.aljazeera.com/economy/2026/5/22/kevin-warsh-sworn-in-as-new-us-fed-chair" },
        { label: "NPR (przez KUT) – Demokraci przejmują Kongres (XI 2026)", url: "https://www.kut.org/politics/2026-11-04/democrats-win-full-control-of-congress-ushering-in-a-new-era-of-divided-government" },
        { label: "Federal Reserve History – The Great Inflation", url: "https://www.federalreservehistory.org/essays/great-inflation" }
      ]
    },
    {
      id: "drogi_prad_ue",
      label: "Drogi prąd i przeregulowanie UE",
      domain: "energia",
      role: "fact",
      hover: "Prąd dla przemysłu w UE jest ok. 2× droższy niż w USA i ~50% droższy niż w Chinach, co wypycha inwestycje przemysłowe z Europy.",
      metrics: [
        "IEA (Electricity 2026): hurtowe ceny prądu w UE ok. 2× wyższe niż w USA i ~50% wyższe niż w Chinach; BNEF (2025): przemysł w Niemczech ~226 USD/MWh vs ~110 w USA; Raport Draghiego (IX 2024): 2–3×",
        "Podwójne kleszcze UE: utrata taniego gazu, wysokie opłaty sieciowe/podatki oraz powolne wdrażanie reform między 27 państwami"
      ],
      details: "Według Raportu Draghiego (IX 2024) i danych IEA Europa płaci strukturalną premię za energię w porównaniu z USA i Chinami. W połączeniu z długimi pozwoleniami wypycha to przemysł energochłonny (chemia, stal) i kapitał poza UE.",
      counterargument: "Rozbudowa tanich OZE, atomu we Francji i deregulacja po szoku konkurencyjności mogą stopniowo zmniejszyć lukę cenową.",
      sources: [
        { label: "IEA – Electricity 2026: ceny", url: "https://iea.org/reports/electricity-2026/prices" },
        { label: "BloombergNEF – ceny prądu USA vs Europa", url: "https://about.bnef.com/insights/finance/us-consumers-still-pay-less-for-power-than-europe-despite-price-hike-headlines/" },
        { label: "Komisja Europejska – Raport Draghiego (IX 2024)", url: "https://commission.europa.eu/topics/eu-competitiveness/draghi-report_en" }
      ]
    },
    {
      id: "szok_naftowy",
      label: "Szok naftowy i cieśnina Ormuz",
      domain: "energia",
      role: "fact",
      hover: "Od wojny USA i Izraela z Iranem (28 II 2026) cieśnina Ormuz jest zablokowana lub mocno ograniczona, a ropa Brent kosztuje ok. 100 USD wobec 63 USD rok wcześniej.",
      metrics: [
        "FRED DCOILBRENTEU (cena spot, pomiar 2026-12-14): Brent 95–102 USD w dniach 1–8 XII 2026 (8 XII: 101,4) wobec 63,3 USD rok wcześniej; kontrakty terminowe notowane niżej, ok. 95 USD 1 XII (do sprawdzenia); szczyt 138,2 USD (7 IV 2026), druga fala we IX–X (średnia X: 124 USD)",
        "USA: ceny energii w CPI +14,1% r/r (XI 2026, FRED CPIENGSL) — stąd różnica między inflacją CPI 3,7% a bazową 2,9%",
        "UE: gaz ziemny 28,6 USD/MMBtu w X 2026 wobec 10,9 rok wcześniej, czyli 2,6× (MFW, FRED PNGASEUUSDM); w III 2026 zaatakowany katarski terminal LNG Ras Laffan",
        "Przed wojną przez Ormuz płynęło ok. 20% światowego zużycia ropy i ok. 1/5 światowego handlu LNG, głównie z Kataru (EIA)",
        "Stan XII 2026: ruch statków nadal jest ułamkiem normy — źródła podają od kilku do ok. 20% przedwojennego ruchu (do sprawdzenia w IMF PortWatch); rozejmy z IV, VI i VII 2026 nie przywróciły żeglugi; część źródeł podaje, że w XI eksport z Zatoki się odbudowywał, a import ropy do Chin wrócił do poziomu sprzed wojny (do sprawdzenia)",
        "Precedens: szoki naftowe 1973, 1979, 1990 i 2008 poprzedzały recesje w USA (Hamilton, Brookings 2009)"
      ],
      details: "Klasyczny szok stagflacyjny: droga ropa jednocześnie podnosi inflację i hamuje wzrost, więc wymusza decyzję Fed — walczyć z inflacją kosztem recesji albo ratować gospodarkę kosztem inflacji. Tak było w 1973, 1979 i 2008 r. W Europie uderza mocniej, bo przez Ormuz płynie też katarski LNG: gaz zdrożał 2,6×, a przemysł energochłonny znów traci konkurencyjność jak w 2022 r. Na mapie tłumaczy to dużą część „lepkiej inflacji” w USA (energia +14% r/r przy inflacji bazowej 2,9%).",
      counterargument: "Szoki naftowe zwykle wygasają: po otwarciu cieśniny ropa może spaść o 10–20 USD (Rory Johnston w CNBC, IV 2026), a USA są eksporterem netto ropy, więc wyższe ceny podnoszą też wydobycie i dochody w części kraju. Rezerwy strategiczne państw IEA i rurociągi omijające cieśninę (Arabia Saudyjska, ZEA) łagodzą niedobór.",
      sources: [
        { label: "FRED – ropa Brent (DCOILBRENTEU)", url: "https://fred.stlouisfed.org/series/DCOILBRENTEU" },
        { label: "FRED – ceny energii w CPI (CPIENGSL)", url: "https://fred.stlouisfed.org/series/CPIENGSL" },
        { label: "FRED – cena gazu w Europie, MFW (PNGASEUUSDM)", url: "https://fred.stlouisfed.org/series/PNGASEUUSDM" },
        { label: "EIA – cieśnina Ormuz jako kluczowy szlak ropy", url: "https://www.eia.gov/todayinenergy/detail.php?id=65504" },
        { label: "CNBC – jak wojna z Iranem wstrząsnęła cenami ropy (IV 2026)", url: "https://www.cnbc.com/2026/04/21/oil-price-iran-war-middle-east.html" },
        { label: "Wikipedia – kronika rynku ropy od 2026 r.", url: "https://en.wikipedia.org/wiki/2026%E2%80%93present_world_oil_market_chronology" },
        { label: "Brookings – Hamilton: przyczyny i skutki szoku naftowego 2007–08", url: "https://www.brookings.edu/articles/causes-and-consequences-of-the-oil-shock-of-2007-08/" }
      ]
    },
    {
      id: "cla_usa_ue",
      label: "Cła USA na towary UE",
      domain: "geopolityka",
      role: "fact",
      hover: "Od 2025 r. towary z UE wjeżdżają do USA z cłem (stal i aluminium do 50%), a 25 XI 2026 USA zaproponowały nowe 15–20% — na rynek, który odbiera 21% eksportu UE.",
      metrics: [
        "Eurostat: eksport towarów UE do USA w 2025 r. 554,9 mld EUR = 21,0% całego eksportu UE (największy rynek); to ok. 3% PKB UE (szacunek)",
        "Stan prawny (XII 2026): Sąd Najwyższy USA 20 II 2026 uchylił cła nałożone na podstawie IEEPA; zastąpiono je cłami tymczasowymi — ogólna stawka dla UE w różnych źródłach podawana różnie (do sprawdzenia w Federal Register). Stal, aluminium, miedź: do 50% (sekcja 232); auta: 15% wg porozumienia z Turnberry (VII 2025)",
        "25 XI 2026: USTR zaproponował 15% ponad zwykłe cło (do 20%, jeśli rozmowy zawiodą) z sekcji 301; uwagi do 5 I 2027, przesłuchania od 25 I 2027 — jeszcze nie obowiązuje",
        "Skala (szacunki 2025, różne założenia): Kiel — ok. −0,1% realnej produkcji UE w krótkim okresie przy cle 15%; Bruegel — ok. −0,3% PKB UE bez porozumienia; uderzenie skupione w branżach: farmacja strefy euro do −4,8% wartości dodanej przy 15% (OeNB/SUERF), eksport stali do USA −34% po cłach 50% (Eurofer)"
      ],
      details: "Cła to kanał, którym polityka USA bezpośrednio sięga do europejskich fabryk. Płaci je importer w USA, ale część kosztu przechodzi na marże eksporterów z UE i na amerykańskich konsumentów. Najbardziej narażone są Niemcy (auta, maszyny), Irlandia i Belgia (farmacja) oraz stal. Po wyroku Sądu Najwyższego stawki zmieniają się co kilka miesięcy, więc sama niepewność też hamuje inwestycje.",
      counterargument: "Dla całej gospodarki UE efekt jest mały (dziesiąte części procenta PKB), firmy omijają cła, produkując w USA, a porozumienie z Turnberry ogranicza stawki do 15% — o ile USA go dotrzymają.",
      sources: [
        { label: "Eurostat – główni partnerzy handlowi UE w 2025 r.", url: "https://ec.europa.eu/eurostat/web/products-eurostat-news/w/ddn-20260326-4" },
        { label: "Euronews – USA proponują nowe cła na 14 partnerów, w tym UE (25 XI 2026)", url: "https://www.euronews.com/2026/11/25/us-proposes-new-tariffs-on-14-major-trading-partners-the-eu-included" },
        { label: "Euronews – stal 50% i porozumienie UE–USA (1 XII 2026)", url: "https://www.euronews.com/2026/12/01/eu-us-trade-deal-under-pressure-as-steel-tariffs-hit-50-whats-at-stake-for-european-indust" },
        { label: "DLA Piper – Sąd Najwyższy: IEEPA nie daje prawa do ceł (II 2026)", url: "https://www.dlapiper.com/en-bh/insights/publications/2026/02/us-supreme-court-holds-ieepa-does-not-authorize-tariffs" },
        { label: "Bruegel – wpływ ceł Trumpa na Europę", url: "https://www.bruegel.org/analysis/economic-impact-trumps-tariffs-europe-initial-assessment" },
        { label: "OeNB/SUERF – cła USA a branże strefy euro", url: "https://www.suerf.org/publications/suerf-policy-notes-and-briefs/the-impact-of-us-tariffs-on-ea-20-industries-results-from-a-global-input-output-model/" },
        { label: "Kiel Institute – cła i wojny handlowe", url: "https://www.ifw-kiel.de/topics/tariffs-and-trade-wars" }
      ]
    },
    {
      id: "monopol_tsmc",
      label: "Monopol TSMC na Tajwanie",
      domain: "geopolityka",
      role: "fact",
      hover: "Tajwańskie TSMC produkuje ~90% najbardziej zaawansowanych chipów AI i pakowania CoWoS; fabryki w Arizonie pokryją do 2030 r. tylko ułamek popytu.",
      metrics: [
        "TSMC (Tajwan, dane BCG/SIA i analizy 2025–26): ~90–95% rynku najbardziej zaawansowanych akceleratorów AI i pakowania CoWoS"
      ],
      details: "Cały amerykański boom AI wisi na jednym geograficznym punkcie awarii na Tajwanie. Mimo budowy fabryk w Arizonie pełna niezależność sprzętowa USA nie nastąpi przed końcem dekady.",
      counterargument: "Wzajemna zależność („tarcza krzemowa”) oraz ogromny koszt gospodarczy i militarny blokady Tajwanu dla samych Chin nadal silnie odstraszają Pekin.",
      sources: [
        { label: "SIA/BCG – Emerging Resilience in the Semiconductor Supply Chain (2024)", url: "https://www.semiconductors.org/wp-content/uploads/2024/05/Report_Emerging-Resilience-in-the-Semiconductor-Supply-Chain.pdf" }
      ]
    },
    {
      id: "surowce_krytyczne",
      label: "Miedź i chińskie metale rzadkie",
      domain: "energia",
      role: "fact",
      hover: "Nowa kopalnia miedzi powstaje 15–18 lat, a Chiny kontrolują ~91% rafinacji metali ziem rzadkich i aktywne licencje eksportowe.",
      metrics: [
        "Bloomberg Intelligence / studium Microsoft Chicago: ~27 t miedzi na 1 MW (zakres 20–35); S&P Global: od odkrycia do produkcji kopalni ~15–18 lat",
        "Chiny kontrolują ~91% rafinacji metali ziem rzadkich (REE) i ~94% produkcji magnesów trwałych",
        "MOFCOM: licencje z IV 2025 na 7 metali REE i magnesy nadal obowiązują (45–60+ dni, zakaz dla zbrojeniówki); zaostrzenia z X 2025 zawieszone tylko do 10 I 2027 (komunikat nr 58/2026)"
      ],
      details: "Lustrzany odpowiednik blokady ASML, którym dysponuje Pekin wobec Zachodu. Sztywna podaż miedzi podbija koszty hal i sieci, a chińskie licencje na metale ziem rzadkich i magnesy dławią europejski i amerykański przemysł oraz zbrojeniówkę. W USA kanał idzie przez koszt hal i sieci (strzałka do luki ROI).",
      counterargument: "Wysokie ceny przyspieszają recykling miedzi (np. niemieckie projekty odzysku z elektrośmieci), zastępowanie miedzi aluminium oraz inwestycje Zachodu i Australii w rafinerie REE — jednak przed 2031 r. nie zastąpią w pełni Chin.",
      sources: [
        { label: "IEA – Global Critical Minerals Outlook", url: "https://www.iea.org/topics/critical-minerals" },
        { label: "US News / Reuters (9 XI 2026) – zawieszenie kontroli REE do 10 I 2027", url: "https://www.usnews.com/news/world/articles/2026-11-09/china-extends-suspension-of-new-rare-earth-controls-until-january" },
        { label: "Bloomberg – miedź w centrach danych (27 t/MW)", url: "https://www.bloomberg.com/professional/insights/commodities/copper-demand-is-set-for-data-center-boost" }
      ]
    },
    {
      id: "slabosc_chin",
      label: "Kryzys nieruchomości i samorządów Chin",
      domain: "geopolityka",
      role: "fact",
      hover: "Ceny mieszkań w Chinach spadają piąty rok, dochody samorządów ze sprzedaży ziemi spadły o ponad połowę od 2021 r., a urodzenia są najniższe od 1949 r. — popyt w kraju nie wchłania produkcji.",
      metrics: [
        "Ceny nowych mieszkań: −2,4% r/r (NBS, X 2026); indeks BIS ok. −22% od szczytu z III kw. 2021",
        "Dochody samorządów ze sprzedaży ziemi: 8,7 bln CNY (2021) → 4,15 bln (2025), −28% r/r w I–IX 2026 (Ministerstwo Finansów przez Bruegel i Caixin); dług spółek samorządowych (LGFV) ok. 70 bln CNY wg MFW",
        "Wzrost: oficjalnie 4,7% (I poł. 2026); Rhodium szacuje 2,5–3,0% za 2025 r. — realny PKB ok. 11% poniżej oficjalnego poziomu (szacunek)",
        "Popyt i ludzie: inflacja bazowa 0,8% (XI 2026); bezrobocie młodych 17,2% (X 2026, definicja bez studentów od 2023 r.); 7,92 mln urodzeń w 2025 r., ludność −3,39 mln",
        "Problem pomiaru: Chiny wycofały setki serii danych (WSJ, V 2025), a prywatne dane o nieruchomościach ucięto w XII 2025 — mniej danych to też sygnał"
      ],
      details: "Chiny to dziś dwa kraje naraz: słabnąca gospodarka wewnętrzna i rekordowa machina eksportowa. Kryzys nieruchomości odciął samorządy od głównego źródła pieniędzy, gospodarstwa oszczędzają zamiast wydawać, a ludność się kurczy. Ten nadmiar mocy produkcyjnych musi gdzieś trafić — to wymusza odpowiedź w bramce „Dokąd trafi nadmiar Chin?”, ale nie przesądza, jaką. Słabość zmienia też rachunek Pekinu wobec Tajwanu, w obie strony (ostrożność albo ucieczka do przodu), dlatego strzałka do bramki Tajwanu jest wyzwalaczem, nie przechyłem.",
      counterargument: "Zapowiedzi upadku Chin myliły się od 25 lat (np. G. Chang, „The Coming Collapse of China”, 2001). Rząd centralny ma niski dług i narzędzia do stabilizacji, a zużycie prądu rośnie o ponad 5% r/r — choć ten wskaźnik dziś przecenia gospodarkę, bo rośnie też przez auta elektryczne i centra danych.",
      sources: [
        { label: "NBS – ceny mieszkań w 70 miastach (X 2026)", url: "https://www.stats.gov.cn/english/PressRelease/202611/t20261116_1965848.html" },
        { label: "Bruegel – samorządy Chin: silnik polityki przemysłowej pod presją fiskalną", url: "https://www.bruegel.org/newsletter/chinas-local-governments-engine-industrial-policy-fiscal-strain" },
        { label: "Rhodium Group – Rightsizing 2025, Looking Ahead to 2026", url: "https://rhg.com/wp-content/uploads/2025/12/Chinas-Economy-Rightsizing-2025-Looking-Ahead-to-2026.pdf" },
        { label: "MFW – Chiny, konsultacje art. IV (2026)", url: "https://www.elibrary.imf.org/view/journals/002/2026/044/article-A001-en.xml" },
        { label: "NPR – rekordowo niska liczba urodzeń w 2025 r.", url: "https://www.npr.org/2026/01/20/nx-s1-5682326/chinas-birth-rate-fell-to-a-record-low-last-year-despite-attempts-to-boost-it" },
        { label: "Hellenic Shipping News – bezrobocie młodych 17,2% (X 2026)", url: "https://www.hellenicshippingnews.com/china-youth-jobless-rate-falls-to-17-2-in-october/" },
        { label: "Notatka projektu: Chiny – słabości, sygnały i scenariusze (2026-12-14)", url: "https://github.com/michal1-ctrlkom/mapa-makro-2031/blob/main/02_chiny_ryzyka_i_sygnaly.md" }
      ]
    },
    {
      id: "zbrojenia_ue",
      label: "Wojsko i infrastruktura UE",
      domain: "polityka",
      role: "fact",
      hover: "Niemcy wyłączyły obronność z hamulca długu i dodały 500 mld EUR na infrastrukturę, NATO przyjęło cel 5% PKB, a UE uruchomiła 150 mld EUR pożyczek SAFE na zbrojenia.",
      metrics: [
        "Niemcy (III 2025): wydatki obronne >1% PKB wyłączone z hamulca długu + 500 mld EUR funduszu infrastrukturalnego na 12 lat",
        "Szczyt NATO w Hadze (VI 2025): cel 5% PKB do 2035 r. (3,5% rdzeń wojskowy + 1,5% infrastruktura i bezpieczeństwo)",
        "UE SAFE (V 2025): 150 mld EUR unijnych pożyczek na wspólne zakupy zbrojeniowe (EDTIB)",
        "Skala (szacunek z EDA, EPRS i Eurostatu, 2026-12-14): przemysł obronny UE to ~148 mld EUR obrotu i ~500 tys. miejsc pracy (2024), czyli ok. 1,7% zatrudnienia w przetwórstwie (~30 mln). Wydatki obronne UE rosną z 343 mld EUR (2024) do ~454 mld (2026 — prognoza EDA); ok. 1/3 to inwestycje, więc dodatkowy popyt na sprzęt to ~35 mld EUR/rok, część z importu. Spadek udziału przetwórstwa w strefie euro o 0,84 pkt w 5 lat to ~120 mld EUR wartości dodanej rocznie — zbrojenia mogą pokryć najwyżej ok. 1/4–1/3 tej luki",
        "Dwa różne strumienie (ocena, nie pomiar): infrastruktura (fundusz 500 mld EUR, 1,5 pkt celu NATO) to inwestycja, która zostaje na dekady; sprzęt wojskowy (3,5 pkt) to konsumpcja bezpieczeństwa — składka ubezpieczeniowa, nie źródło przyszłych dochodów"
      ],
      details: "Szok bezpieczeństwa przełamał wieloletni paraliż fiskalny Europy. Pieniądze płyną dwoma strumieniami: w sprzęt wojskowy (popyt dla fabryk, ale produkt nie zarabia — jego wartością jest odstraszanie, czyli wojna, do której nie dochodzi) oraz w sieci, kolej i infrastrukturę krytyczną (inwestycja podnosząca przyszłą produktywność). Oba podtrzymują przemysł UE, ale tylko drugi czyni Europę trwale bogatszą.",
      counterargument: "Wydatki są w dużej części pożyczone: jeśli nie podniosą produktywności, zostanie dług, a część wycieknie na import sprzętu spoza UE. Fragmentacja długu strefy euro (spready Francji i Włoch) i wąskie gardła surowcowe (REE) mogą też spowolnić absorpcję.",
      sources: [
        { label: "Bruegel – Obrona Europy bez USA: pierwsze szacunki (2025)", url: "https://www.bruegel.org/analysis/defending-europe-without-us-first-estimates-what-needed" },
        { label: "Komisja Europejska – instrument SAFE (pożyczki na zbrojenia)", url: "https://defence-industry-space.ec.europa.eu/eu-defence-industry/safe-security-action-europe_en" },
        { label: "EDA – wydatki obronne UE: 418 mld EUR w 2025, 454 mld w 2026 (VII 2026)", url: "https://eda.europa.eu/news-and-events/news/2026/07/16/eu-defence-spending---418-billion-in-2025--projected-to--454-billion-in-2026" },
        { label: "EPRS – European defence industry (II 2026)", url: "https://eprs.europarl.europa.eu/contents/publications/EPRS/2026/02/EPRS_ATA(2026)782647.html" },
        { label: "Eurostat – przedsiębiorstwa w przetwórstwie (zatrudnienie)", url: "https://ec.europa.eu/eurostat/statistics-explained/index.php/Businesses_in_the_manufacturing_sector" }
      ]
    },

    /* ================= MECHANIZMY (role: "mechanism", jednokierunkowe) ================= */
    {
      id: "skok_produktywnosci",
      label: "Skok produktywności w firmach",
      domain: "rynek",
      role: "mechanism",
      hover: "Masowa adopcja AI (wspierana tanim open-weight i ciągłością dostaw chipów) podnosi efektywność usług, kodu i przemysłu.",
      metrics: [
        "Warunek krytyczny: szeroka adopcja w korporacjach i administracji przed końcem dekady"
      ],
      details: "Gdy firmy realnie oszczędzają czas i automatyzują procesy, rośnie PKB i zwrot z infrastruktury AI. Paradoksalnie tanie modele open-weight — bolesne dla marż laboratoriów — przyspieszają wdrożenia w 95% pozostałych firm. Węzeł wymaga obu odpowiedzi naraz (warunek I): TAK w bramce „Czy firmy zarobią na AI?” i braku blokady Tajwanu — sama ciągłość dostaw chipów nie wystarcza.",
      counterargument: "Historycznie (paradoks Solowa) między przełomem a szerokim skokiem produktywności mijały dekady: elektryfikacja ok. 30 lat (P. David), komputery ok. 20 lat.",
      sources: [
        { label: "IMF – AI and Productivity Analysis", url: "https://www.imf.org/en/Topics/Artificial-Intelligence" },
        { label: "NBER – Generative AI at Work (Brynjolfsson, Li, Raymond)", url: "https://www.nber.org/papers/w31161" },
        { label: "P. David (1990) – The Dynamo and the Computer (PDF)", url: "https://www.gwern.net/doc/economics/automation/1990-david.pdf" }
      ]
    },
    {
      id: "erozja_podatkow_pracy",
      label: "Kurczenie bazy podatku od płac",
      domain: "dlug",
      role: "mechanism",
      hover: "Ok. 82% wpływów federalnych USA to PIT i składki od płac, więc zastępowanie płac zyskami kapitałowymi obniża efektywne opodatkowanie dochodu — ale do 2031 r. skala jest raczej mała.",
      metrics: [
        "CBO (II 2026, prognoza FY 2026): PIT 2 751 mld USD (~49%) i składki od płac 1 826 mld USD (~33%) z 5 596 mld wpływów — razem ~82% (PIT obejmuje też dywidendy i zyski kapitałowe)",
        "Skala do 2031 (szacunek, 2026-12-14): Goldman Sachs zakłada wypchnięcie 6–7% pracowników w ~10 lat szerokiej adopcji AI (zakres 3–14%), z czego większość wraca do pracy (+0,5 pkt bezrobocia ponad trend); Yale Budget Lab (IV 2026) nie widzi jeszcze śladu AI w strukturze zatrudnienia. Nawet gdyby do 2031 r. ok. 3% płac zamieniło się w zyski, ubytek wpływów to rząd 50–100 mld USD/rok — kilka procent deficytu (~2 bln USD). Efekt realny raczej po 2031 r."
      ],
      details: "Nawet wysoki skok produktywności firm nie spłaca automatycznie długu USA, jeśli zyski trafiają głównie do marż kapitałowych przy redukcji etatów biurowych i wzroście presji populistycznej na transfery socjalne. Zyski nadal są opodatkowane (CIT oraz PIT od dywidend i zysków kapitałowych), ale niżej i później: odpadają składki od płac, zyski kapitałowe są odraczane, a część akcjonariuszy jest za granicą.",
      counterargument: "Reforma opodatkowania zysków kapitałowych, wyższe wpływy z podatków od zysków giełdowych lub tworzenie nowych dobrze płatnych zawodów mogą częściowo zrekompensować ubytek PIT.",
      sources: [
        { label: "CBO – The Budget and Economic Outlook: 2026 to 2036", url: "https://www.cbo.gov/publication/61882" },
        { label: "Goldman Sachs – How will AI affect the US labor market?", url: "https://www.goldmansachs.com/insights/articles/how-will-ai-affect-the-us-labor-market" },
        { label: "Yale Budget Lab – AI a rynek pracy (tracker)", url: "https://budgetlab.yale.edu/research/what-we-do-and-dont-know-about-how-ai-affecting-labor-market" }
      ]
    },
    {
      id: "utrata_etatow_biurowych",
      label: "Utrata etatów biurowych",
      domain: "rynek",
      role: "mechanism",
      hover: "AI najpierw zamraża rekrutację młodych na stanowiska biurowe — w USA, ale najmocniej w krajach zaplecza usług biurowych (Indie, Filipiny, Europa Środkowo-Wschodnia).",
      metrics: [
        "USA (Stanford Digital Economy Lab, VIII 2026, dane płacowe ADP): zatrudnienie 22–25-latków w zawodach najbardziej narażonych na AI ok. 19% poniżej trendu zawodów mniej narażonych; brak śladu zwolnień w całej gospodarce — działa to przez mniej rekrutacji, nie przez zwolnienia. NY Fed (III kw. 2026): bezrobocie świeżych absolwentów 5,2%, niedopasowanie do kwalifikacji 42,5%",
        "Indie: 5 największych firm IT straciło netto 7 389 pracowników w roku fiskalnym 2026 (rok wcześniej +12 718) — pierwszy spadek od ok. dekady; TCS obciął ok. 12 tys. etatów i rekrutację absolwentów z ok. 40 do 25 tys. (Business Standard). Sektor IT i usług biznesowych zatrudnia ok. 6 mln osób (NASSCOM, dane wtórne — do sprawdzenia)",
        "Filipiny (IBPAP, IX 2026): przychody sektora IT-BPM 2026 +5% do 42,3 mld USD, zatrudnienie tylko +2,6% do 1,94 mln — przychód rośnie szybciej niż etaty",
        "Europa Środkowo-Wschodnia, przykład Polski (ABSL): ok. 500 tys. osób w centrach usług biznesowych, ok. 6% PKB (do sprawdzenia w pełnym raporcie 2026); 57% pracodawców nie widzi jeszcze istotnego wpływu automatyzacji na zatrudnienie"
      ],
      details: "Kanał, przez który skok możliwości AI trafia do rynku pracy. Najpierw znikają rutynowe zadania biurowe: księgowość, obsługa klienta, testowanie i proste programowanie — czyli dokładnie to, co bogate kraje zlecają do centrów usług w Indiach, na Filipinach i w Europie Środkowo-Wschodniej. Tam szok może być większy niż w USA, bo eksport usług biurowych jest częścią modelu wzrostu tych krajów. W krajach bogatych efekt na razie wygląda punktowo: mniej rekrutacji młodych, wybrane zawody (np. kreatywne), bez masowych zwolnień. Węzeł leży tylko na ścieżce „AI działa” (bramka „Czy firmy zarobią na AI?” → TAK), więc idzie w parze z tańszymi kosztami — Fed może wtedy obniżać stopy bez fali inflacji; strzałka do bramki Fed łączyłaby sprzeczne gałęzie (walidator, niezmiennik 6).",
      counterargument: "Dane są wczesne i opisowe, nie przyczynowe: część wzrostu bezrobocia absolwentów to więcej osób wchodzących na rynek pracy i praca zdalna. Centra usług mogą przesuwać się w stronę droższych zadań zamiast się kurczyć (na Filipinach przychód na pracownika rośnie), a nowe role z AI mogą wchłonąć część zwolnionych. Tempo w Europie Środkowo-Wschodniej ustalają w dużej mierze zachodnie centrale firm, nie lokalna biurokracja.",
      sources: [
        { label: "Stanford Digital Economy Lab – Canaries in the Coal Mine (VIII 2026)", url: "https://digitaleconomy.stanford.edu/news/canariesaug26/" },
        { label: "NY Fed – rynek pracy świeżych absolwentów", url: "https://newyorkfed.org/research/college-labor-market" },
        { label: "Business Standard – zatrudnienie w 5 największych firmach IT Indii (FY26)", url: "https://www.business-standard.com/companies/news/top-5-it-cos-net-hiring-down-for-fy26-uncertainties-to-continue-126042301290_1.html" },
        { label: "Manila Times – IBPAP: przychody szybciej niż etaty (IX 2026)", url: "https://www.manilatimes.net/2026/09/25/business/top-business/it-bpm-revenue-growth-seen-outpacing-job-creation/2432761" },
        { label: "ABSL – sektor usług biznesowych w liczbach", url: "https://absl.pl/en/sector-in-numbers/" },
        { label: "Randstad – raport ABSL o talentach 2026", url: "https://www.randstadenterprise.com/insights/randstad-enterprise-insights/3-trends-for-business-services-companies-in-poland/" }
      ]
    },
    {
      id: "luka_roi",
      label: "Luka ROI i drogie hale",
      domain: "rynek",
      role: "mechanism",
      hover: "Drogie obejścia sieci i wojna cenowa API nie pokrywają szybkiej amortyzacji kupionych GPU.",
      metrics: [
        "Amortyzacja księgowa: 5–6 lat vs szybkie starzenie sprzętu i presja cenowa modeli open-weight"
      ],
      details: "Gdy klastry Blackwell generują miliardowe odpisy, a przyłącza i własny gaz podbijają koszty budowy, marże czystych laboratoriów AI pękają.",
      counterargument: "Chmury (AWS, Azure, GCP) zarabiają na rosnącym wolumenie zapytań agentowych (paradoks Jevonsa), a po oczyszczeniu fizyczne hale zostają za ułamek ceny.",
      sources: [
        { label: "SEC EDGAR – Big Tech 10-K Filings", url: "https://www.sec.gov/edgar/searchedgar/companysearch" },
        { label: "BIS – Raport roczny 2024, rozdz. III: AI a gospodarka", url: "https://www.bis.org/publ/arpdf/ar2024e3.htm" }
      ]
    },
    {
      id: "kredyt_prywatny",
      label: "Dźwignia private credit i SPV",
      domain: "dlug",
      role: "mechanism",
      hover: "Ponad 120 mld USD hal AI sfinansowano przez pozabilansowe SPV i fundusze private credit — to skala długu, która rośnie w hossie i dopiero w stresie zamienia korektę akcji w ryzyko kredytowe.",
      metrics: [
        "BIS (III 2026) / Bloomberg: Meta, Oracle, xAI i CoreWeave przeniosły >120 mld USD finansowania centrów danych do pozabilansowych SPV; UBS: ~125 mld USD umów finansowania centrów danych w 2025 (rok wcześniej ~15 mld)",
        "Wzorzec: Meta–Blue Owl Hyperion (27–30 mld USD, X 2025), pakiety Oracle i CoreWeave finansowane przez PIMCO, BlackRock, Apollo",
        "Bank Anglii (przez DealStreetAsia, 2026): ok. 700 mld USD wydatków na centra danych w latach 2026–28 może zostać sfinansowane przez private credit"
      ],
      details: "Przerzucenie CapEx z gotówki Big Tech do lewarowanych SPV i niepłynnych funduszy niebankowych (NBFI) sprawiło, że infrastruktura AI stała się silnie wrażliwa na stopy procentowe i margin calle — dokładnie jak ostrzegają IMF GFSR i BIS. Ten węzeł opisuje skalę dźwigni (stan hossy); sam stres — niewypłacalności i zamrożenie finansowania — to osobny węzeł „Stres w kredycie prywatnym”.",
      counterargument: "Główni najemcy (Meta, Microsoft, Oracle) wciąż mają silne bilanse i długoterminowe umowy najmu, co ogranicza natychmiastowe bankructwa SPV.",
      sources: [
        { label: "BIS Quarterly Review (III 2026) – finansowanie boomu AI w bilansie i poza nim", url: "https://www.bis.org/publ/qtrpdf/r_qt2603u.htm" },
        { label: "Bloomberg (III 2026) – ukryte zadłużenie hyperscalerów", url: "https://www.bloomberg.com/news/articles/2026-03-16/ai-hyperscalers-shadow-borrowing-bolsters-private-credit-risks" },
        { label: "IMF – Global Financial Stability Report", url: "https://www.imf.org/en/Publications/GFSR" },
        { label: "DealStreetAsia – private credit a centra danych (szacunek Banku Anglii)", url: "https://www.dealstreetasia.com/stories/private-credits-huge-ai-footprint-obscures-growing-risks-499626/" }
      ]
    },
    {
      id: "stres_kredytowy",
      label: "Stres w kredycie prywatnym",
      domain: "dlug",
      role: "mechanism",
      hover: "Gdy przychody z hal AI się spóźniają, a stopy są wysokie, rosną niewypłacalności w private credit, fundusze zamrażają finansowanie, a korekta akcji zamienia się w kryzys kredytowy.",
      metrics: [
        "Fitch: niewypłacalności w amerykańskim private credit 6,3% w 12 mies. do VIII 2026 (rekord tej serii); 47% zdarzeń to odroczenia i spłaty odsetek nowym długiem (PIK), które Fitch liczy jako niewypłacalność",
        "Moody’s: 4,0% niewypłacalności w 12 mies. do VI 2026, a 5,8% po doliczeniu wymian długu w trudnej sytuacji, PIK i wydłużeń terminów",
        "Spread obligacji śmieciowych USA 3,76%, +1,06 pkt w 3 mies. (FRED BAMLH0A0HYM2, pomiar 2026-12-13) — poziom niski, kierunek ostrzegawczy (prognoza P2)"
      ],
      details: "Drugi stan tego samego rynku: dźwignia rośnie w hossie, stres pojawia się, gdy przychody nie nadążają za długiem albo kapitał drożeje. W grafie to kanał, przez który luka ROI i drogi kapitał (pułapka odsetek) przechodzą w krach CapEx — a im większa dźwignia, tym szybciej.",
      counterargument: "Dzisiejsze niewypłacalności dotyczą głównie średnich firm (m.in. oprogramowania), nie hal AI. Dług centrów danych w dużej części stoi za najemcami o silnych bilansach — S&P traktuje obligacje kampusu Hyperion jako zobowiązanie Meta. Serie Fitch i Moody’s są młode i liczone różnymi metodami, więc nie porównuj ich wprost.",
      sources: [
        { label: "Benzinga (przez Webull) – Fitch: niewypłacalności private credit 6,3% w VIII 2026", url: "https://www.webull.com/news/15578827387765760" },
        { label: "Moody’s – ocena ryzyka w private credit (2026)", url: "https://www.moodys.com/web/en/us/site-assets/risk-assessments-within-private-credit.pdf" },
        { label: "Global Finance – obawy o krach private credit są przesadzone (Hyperion i Meta)", url: "https://gfmag.com/private-credit/private-credit-crash-fears-overstated/" },
        { label: "FRED – spread obligacji śmieciowych USA (BAMLH0A0HYM2)", url: "https://fred.stlouisfed.org/series/BAMLH0A0HYM2" }
      ]
    },
    {
      id: "krach_capex",
      label: "Krach CapEx i S&P 500",
      domain: "rynek",
      role: "mechanism",
      hover: "Zamrożenie kredytu w SPV, odpisy CapEx i wysokie stopy wywołują gwałtowną korektę S&P 500, spadek podatków kapitałowych i wzrost bezrobocia.",
      metrics: [
        "Koncentracja S&P 500: historycznie wysoki udział garstki spółek AI/Big Tech",
        "Transmisja: korekta akcji + zamrożenie private credit → cięcie inwestycji → spadek wpływów podatkowych USA"
      ],
      details: "Analogia do bańki dot-com (2000), ale przy znacznie większej roli długu pozabilansowego (SPV) i długu publicznego >100% PKB. W pierwszej fazie krachu globalny głód płynności umacnia dolara (dollar squeeze).",
      counterargument: "Wysokie rezerwy gotówkowe i zyskowne biznesy bazowe głównych spółek Big Tech (reklama, oprogramowanie) amortyzują skalę upadłości.",
      sources: [
        { label: "IMF – Global Financial Stability Report", url: "https://www.imf.org/en/Publications/GFSR" }
      ]
    },
    {
      id: "wojna_open_weight",
      label: "Wojna cenowa open-weight",
      domain: "geopolityka",
      role: "mechanism",
      hover: "Darmowe wagi modeli (DeepSeek, Qwen, ale też zachodnie otwarte modele) zbijają ceny API o 50–80% — tnąc marże laboratoriów, lecz przyspieszając adopcję w firmach.",
      metrics: [
        "2025–2026: cięcia cen API o 50–80%, masowe przejście firm na routery modeli (AWS/Azure same hostują DeepSeek)",
        "Podwójny efekt: ból marż dla zamkniętych laboratoriów AI, ale paliwo produktywności dla 95% gospodarki"
      ],
      details: "Zamiast przegrywać na amerykańskich zasadach w chipach 2nm, Chiny zamieniają „inteligencję modelu” w tani towar. Uderza to w biznesplan zamkniętych laboratoriów USA, ale jednocześnie obniża barierę wejścia dla korporacji wdrażających AI.",
      counterargument: "Paradoks Jevonsa: tańsze tokeny zwiększają łączny wolumen zapytań agentowych w chmurach, ratując wykorzystanie serwerów.",
      sources: [
        { label: "OpenRouter – ranking modeli wg wolumenu", url: "https://openrouter.ai/rankings" },
        { label: "Epoch AI – trendy cen inferencji modeli językowych", url: "https://epoch.ai/data-insights/llm-inference-price-trends" }
      ]
    },
    {
      id: "eksport_ue_usa",
      label: "Słabszy eksport UE do USA",
      domain: "rynek",
      role: "mechanism",
      hover: "Cła, recesja w USA i słabszy dolar zmniejszają sprzedaż na największy rynek eksportowy UE — to most między scenariuszami USA a przemysłem Europy.",
      metrics: [
        "Pomiar 2026-12-14 (Eurostat ext_st_eu27_2020sitc, eksport towarów UE do USA): ostatnie 4 kwartały (IV kw. 2025 – III kw. 2026) 500 mld EUR, czyli −6,6% wobec 2024 r. (536 mld); III kw. 2026 136,5 mld (+4,3% r/r). Porównanie z 2024, bo I kw. 2025 (172 mld) zawyżyły zakupy na zapas przed cłami",
        "Kurs (FRED, pomiar 2026-12-14): euro 1,084 USD (4 XII 2026) wobec 1,166 rok wcześniej i 1,024 w I 2025; szeroki indeks dolara −7% w 2025 r., +3% w 2026 r. — w 2026 r. mocniejszy dolar pomaga eksporterom z UE",
        "Precedens (FRED IMPGS): w recesji 2008–09 import USA (towary i usługi, nominalnie) spadł o 30,6% od III kw. 2008 do II kw. 2009; przetwórstwo strefy euro było w XI 2009 ok. 17% poniżej szczytu (Komisja Europejska)"
      ],
      details: "Węzeł łączy dwie rodziny scenariuszy trzema kanałami. Polityka: cła USA podnoszą cenę towarów z UE. Popyt: krach CapEx i recesja w USA tną amerykański import — w 2009 r. o prawie jedną trzecią. Kurs: presja na obniżki stóp osłabia dolara, przez co towary z UE drożeją w USA; jastrzębi Fed działa odwrotnie. Najbardziej narażone są Niemcy (auta, maszyny), Irlandia (farmacja) i Włochy. Miara to wartość eksportu w euro, więc zależy też od cen i kursu, a nie tylko od wolumenu.",
      counterargument: "Mocne euro obniża też koszt importu energii i surowców liczonych w dolarach, co częściowo równoważy stratę eksportu; firmy mogą przekierować sprzedaż na inne rynki albo produkować w USA. Dla całej gospodarki skala jest mała — uderzenie skupia się w kilku branżach i regionach.",
      sources: [
        { label: "Eurostat – handel UE wg grup SITC (ext_st_eu27_2020sitc)", url: "https://ec.europa.eu/eurostat/databrowser/view/ext_st_eu27_2020sitc/default/table" },
        { label: "Eurostat – eksport do USA −30% r/r w I kw. 2026", url: "https://ec.europa.eu/eurostat/web/products-eurostat-news/w/ddn-20260528-1" },
        { label: "FRED – kurs USD/EUR (DEXUSEU)", url: "https://fred.stlouisfed.org/series/DEXUSEU" },
        { label: "FRED – szeroki indeks dolara (DTWEXBGS)", url: "https://fred.stlouisfed.org/series/DTWEXBGS" },
        { label: "FRED – import USA (IMPGS)", url: "https://fred.stlouisfed.org/series/IMPGS" },
        { label: "Komisja Europejska – kluczowe wskaźniki, X 2009", url: "https://ec.europa.eu/economy_finance/db_indicators/key_indicators/documents/key_indicators_2009_10_15.pdf" }
      ]
    },
    {
      id: "nadwyzka_chin",
      label: "Eksport nadwyżek z Chin",
      domain: "geopolityka",
      role: "mechanism",
      hover: "Słaby popyt w Chinach wypycha nadmiar produkcji na eksport: nadwyżka handlowa przekracza 1,1 bln USD, a tanie auta elektryczne, stal i panele wypierają europejską produkcję.",
      metrics: [
        "Nadwyżka handlowa Chin I–XI 2026: 1,16 bln USD (rekord); eksport w XI +30,2% r/r (Business Standard, AP)",
        "Rhodium Group: 57–68% wzrostu Chin w 2025 r. pochodziło z nadwyżki handlowej",
        "Kierunki (XI 2026): eksport Chin do USA +40,2% r/r, do UE +24,6% (Investment Executive / AP) — w USA częściowo efekt niskiej bazy, bo w XI 2025 eksport do USA spadł o 29% (NBC); kanał do USA działa przez ceny dóbr (strzałka do lepkiej inflacji)",
        "Handel UE z Chinami (Eurostat, pomiar 2026-12-14): import 574 mld EUR w 2025 r. (+8% r/r), eksport 200 mld EUR (−7% r/r) — deficyt UE ok. 375 mld EUR",
        "Ceny: CPI Chin +0,6% r/r, bazowa 0,8%, PPI +5,3% (XI 2026) — dodatnie ceny producentów wynikają głównie z drogiej ropy, nie z popytu, więc dawna etykieta „deflacja” była już myląca"
      ],
      details: "To dzisiejsza odpowiedź na pytanie „dokąd trafi nadmiar Chin”. Słaby popyt w kraju (nieruchomości, długi samorządów, demografia) sprawia, że firmy sprzedają za granicę po każdej cenie — wojny cenowe niszczą marże, ale utrzymują produkcję. W Europie uderza to w auta, maszyny, stal i chemię na jej własnym rynku. Słabsze Chiny ≠ ulga dla Europy: słabość w kraju napędza eksport.",
      counterargument: "UE ma już 232 środki ochrony handlu, a cło na stal przekracza kwotę o 50% (od VII 2026); jeśli rynki się zamkną, eksport przestanie rosnąć — wtedy bramka przechyla się ku twardemu lądowaniu, a nie ku spokojowi.",
      sources: [
        { label: "Business Standard – nadwyżka Chin 1,16 bln USD (XII 2026)", url: "https://www.business-standard.com/world-news/china-s-trade-surplus-hits-record-1-16-trillion-as-exports-stay-strong-126120800282_1.html" },
        { label: "Rhodium Group – Rightsizing 2025, Looking Ahead to 2026", url: "https://rhg.com/wp-content/uploads/2025/12/Chinas-Economy-Rightsizing-2025-Looking-Ahead-to-2026.pdf" },
        { label: "Investment Executive / AP – eksport Chin do USA +40,2% w XI 2026", url: "https://www.investmentexecutive.com/news/economy/chinas-trade-surplus-is-on-track-for-a-record-year/" },
        { label: "NBC News – w XI 2025 eksport Chin do USA spadł o 29%", url: "https://www.nbcnews.com/world/asia/chinas-exports-grow-59-november-us-shipments-drop-29-rcna247960" },
        { label: "China Daily – CPI i PPI za XI 2026", url: "https://global.chinadaily.com.cn/a/202612/09/WS6b18e198e4b03ebf851a12d5.html" },
        { label: "Eurostat – handel UE wg grup SITC (ext_st_eu27_2020sitc)", url: "https://ec.europa.eu/eurostat/databrowser/view/ext_st_eu27_2020sitc/default/table" },
        { label: "Komisja Europejska – popyt na ochronę handlu (IX 2026)", url: "https://policy.trade.ec.europa.eu/news/demand-trade-defence-action-eu-commitment-tackle-unfair-trade-remain-strong-2025-2026-09-18_en" },
        { label: "MERICS – involucja i dominacja Chin w zielonych technologiach", url: "https://merics.org/index%2Ephp/en/report/survival-fiercest-how-involution-helps-china-dominate-green-tech-globally" }
      ]
    },
    {
      id: "twarde_ladowanie_chin",
      label: "Twarde lądowanie Chin",
      domain: "geopolityka",
      role: "mechanism",
      hover: "Gdy USA i UE naraz zamkną rynki, eksport przestaje ratować wzrost, słabość w kraju wychodzi na wierzch, a Chiny kupują mniej maszyn i aut z Europy.",
      metrics: [
        "Eksport UE do Chin (Eurostat, pomiar 2026-12-14): 213,5 mld EUR (2024) → 199,5 mld (2025), czyli ok. 1% PKB UE — tę część popytu twarde lądowanie by zmniejszyło",
        "Sygnały z notatki projektu (2026-12-14): zapalony 1 z 5 — rosną protesty płacowe (+60% r/r przed Nowym Rokiem 2026, Freedom House); eksport nadal rośnie, rozejm USA–Chiny przedłużony do I 2027"
      ],
      details: "Scenariusz, w którym świat zamyka rynki (cła USA i UE naraz, kraje Globalnego Południa idą w ich ślady), a eksport przestaje ratować wzrost. Dla Europy oznacza mniej zamówień z Chin na maszyny, auta i dobra luksusowe, a metale ziem rzadkich mogą stać się narzędziem odwetu. Precedens: ZSRR w latach 80. — nieprzejrzyste statystyki zawyżały wzrost, a słabość wyszła nagle (z pamięci, do sprawdzenia).",
      counterargument: "Państwo może pobudzić gospodarkę i przekierować eksport do krajów trzecich; zapowiedzi upadku Chin myliły się od 25 lat, więc ten scenariusz wymaga twardych sygnałów, nie wrażeń. Ataki na ludzi i ucieczka kapitału nie nadają się na sygnał — brak wiarygodnych serii danych.",
      sources: [
        { label: "Eurostat – handel UE wg grup SITC (ext_st_eu27_2020sitc)", url: "https://ec.europa.eu/eurostat/databrowser/view/ext_st_eu27_2020sitc/default/table" },
        { label: "Freedom House – China Dissent Monitor, III kw. 2026", url: "https://freedomhouse.org/report/china-dissent-monitor/2026/issue-13-july-september-2026" },
        { label: "Notatka projektu: Chiny – słabości, sygnały i scenariusze (2026-12-14)", url: "https://github.com/michal1-ctrlkom/mapa-makro-2031/blob/main/02_chiny_ryzyka_i_sygnaly.md" }
      ]
    },
    {
      id: "konsumpcja_chin",
      label: "Przestawienie Chin na konsumpcję",
      domain: "geopolityka",
      role: "mechanism",
      hover: "Reformy rejestracji pobytu (hukou), emerytur i ochrony zdrowia zmniejszają przymus oszczędzania, więc popyt w kraju wchłania nadmiar produkcji zamiast eksportu.",
      metrics: [
        "Sygnały z notatki projektu (2026-12-14): zapalone 0 z 4 — inflacja bazowa 0,8% (próg > 2%), nadwyżka handlowa rośnie zamiast spadać, brak trwałego wzrostu udziału konsumpcji w PKB"
      ],
      details: "Jedyna odpowiedź bramki, która zdejmuje presję z europejskiego przemysłu: mniej dumpingu i więcej chińskiego popytu na import. Wymaga jednak reform, które uderzają w interes samorządów i eksporterów oraz w priorytet bezpieczeństwa nad konsumpcją.",
      counterargument: "Nie znamy dużej gospodarki, która przeszła takie przestawienie płynnie; Korea Płd. po 1997 r. zrobiła to częściowo i przez kryzys (do sprawdzenia). Do 2031 r. to najmniej prawdopodobna odpowiedź.",
      sources: [
        { label: "MFW – Chiny, konsultacje art. IV (2026)", url: "https://www.elibrary.imf.org/view/journals/002/2026/044/article-A001-en.xml" },
        { label: "Notatka projektu: Chiny – słabości, sygnały i scenariusze (2026-12-14)", url: "https://github.com/michal1-ctrlkom/mapa-makro-2031/blob/main/02_chiny_ryzyka_i_sygnaly.md" }
      ]
    },
    {
      id: "szara_strefa_tajwan",
      label: "Przewlekła szara strefa wokół Tajwanu",
      domain: "geopolityka",
      role: "mechanism",
      hover: "Pekin zwiększa presję bez blokady — ćwiczenia, okręty straży przybrzeżnej, inspekcje — więc chipy płyną dalej, ale drożej i z rosnącym ryzykiem.",
      metrics: [
        "Straż przybrzeżna Chin: 66 wtargnięć na wody Tajwanu w I–X 2026 (dane tajwańskiej straży przybrzeżnej przez Taiwan Security Monitor); w X 12 — najwięcej w roku obok VI, także na wschód od głównej wyspy",
        "Lotnictwo ChAL-W: 232 loty wykryte wokół Tajwanu w X 2026, szczyt 274 w V (ministerstwo obrony Tajwanu przez Taiwan Security Monitor); Asia Society: w 2026 r. ok. połowa tempa lotów z 2025 r., aktywność morska podobna (dane do 19 VIII)",
        "Koszt dla gospodarki (hipoteza, niezmierzone): wyższe ubezpieczenia żeglugi, zapasy buforowe chipów, przenoszenie części produkcji do Arizony i Japonii, premia za ryzyko w wycenach"
      ],
      details: "Odpowiedź pośrednia, którą analitycy uważają za najbardziej prawdopodobną: brak blokady, ale stała presja, coraz częściej na morzu niż w powietrzu. Dla gospodarki to koszt, a nie odcięcie: chipy drożeją, firmy trzymają większe zapasy i dzielą produkcję między kraje. Dlatego ta odpowiedź przechyla ku płaskiej dekadzie (wolniejsze i droższe wdrożenia AI), a nie ku krachowi.",
      counterargument: "Szara strefa może być rozbiegiem do blokady — „kwarantanna” straży przybrzeżnej to krok od odcięcia dostaw — albo trwać latami bez widocznych kosztów. Skala wpływu na ceny chipów nie jest zmierzona, stąd strzałka o sile hipotezy.",
      sources: [
        { label: "Taiwan Security Monitor (George Mason Univ.) – miesięczne zestawienia aktywności w cieśninie", url: "https://tsm.schar.gmu.edu/category/strait-snapshot/" },
        { label: "Asia Society, Center for China Analysis – PLA Watch: aktywność wokół Tajwanu w 2026 r.", url: "https://centerforchinaanalysis.asiasociety.org/p/pla-watch-special-issue" }
      ]
    },
    {
      id: "szok_chipow",
      label: "Szok podażowy chipów i inflacja",
      domain: "geopolityka",
      role: "mechanism",
      hover: "Blokada Tajwanu odcina ~90% dostaw zaawansowanych chipów AI i elektroniki, wywołując globalny szok cenowy w USA i Europie.",
      metrics: [
        "Pojedynczy punkt awarii: natychmiastowe zamrożenie dostaw GPU NVIDII, serwerów AI i podzespołów dla fabryk UE"
      ],
      details: "Nawet częściowa blokada cieśniny tajwańskiej paraliżuje globalny łańcuch dostaw półprzewodników. W USA zamraża budowę hal AI i wywołuje skok wydatków zbrojeniowych oraz inflacji; w UE dodatkowo dławi przemysł motoryzacyjny i maszynowy.",
      counterargument: "Pierwsze linie TSMC w Arizonie i Japonii oraz zapasy buforowe zapewniłyby minimalne dostawy dla wojska i infrastruktury krytycznej.",
      sources: [
        { label: "SIA/BCG – Emerging Resilience in the Semiconductor Supply Chain (2024)", url: "https://www.semiconductors.org/wp-content/uploads/2024/05/Report_Emerging-Resilience-in-the-Semiconductor-Supply-Chain.pdf" }
      ]
    },

    /* ================= BRAMKI WARUNKOWE (role: "gate", romb „JESLI”) ================= */
    {
      id: "gate_roi",
      label: "Czy firmy zarobią na AI?",
      domain: "rynek",
      role: "gate",
      hover: "Główny zakład 2026–2029: czy firmy wdrożą AI na tyle szeroko, by przychody pokryły CapEx, czy adopcja będzie powolna albo spóźniona?",
      metrics: [
        "3 ścieżki zamiast fałszywej binarki: szeroka adopcja / wolna adopcja (płaska dekada) / opóźniony zwrot i luka ROI"
      ],
      details: "Zwrot z AI nie poprzedza produktywności, tylko z niej wynika: najpierw firmy muszą przebudować procesy i zapłacić za AI, dopiero potem rosną przychody dostawców. Z tego samego CapEx mogą więc wyniknąć trzy reżimy: szeroka adopcja i skok produktywności, wolna adopcja (ROI ≈ koszt kapitału) albo spóźniony zwrot i fala odpisów.",
      counterargument: "Możliwa jest też sekwencja w czasie: najpierw korekta inwestorów CapEx (2027–2029), a potem boom adopcji na tanich, odpisanych halach (2029+).",
      sources: [
        { label: "IMF – AI and Productivity Analysis", url: "https://www.imf.org/en/Topics/Artificial-Intelligence" }
      ]
    },
    {
      id: "gate_chiny",
      label: "Dokąd trafi nadmiar Chin?",
      domain: "geopolityka",
      role: "gate",
      hover: "Słaby popyt w Chinach zostawia nadmiar mocy produkcyjnych: czy dalej popłynie na eksport, czy zamknięte rynki wywołają twarde lądowanie, czy Pekin przestawi gospodarkę na konsumpcję?",
      metrics: [
        "Sygnały odpowiedzi (notatka projektu, 2026-12-14; licznik zapalonych progów, nie prawdopodobieństwo): EKSPORT 5 z 5 · TWARDE LĄDOWANIE 1 z 5 · KONSUMPCJA 0 z 4",
        "Precedens dla odpowiedzi „eksport”: Japonia po 1990 r. — dekady niskiego wzrostu bez załamania; różnica: Chiny starzeją się, zanim się wzbogaciły"
      ],
      details: "Decyzję wymusza kryzys nieruchomości i samorządów: nadmiaru produkcji nie wchłonie popyt w kraju, więc musi gdzieś trafić. Dziś trafia na eksport (odpowiedź „eksport” świeci się w pełni). Kierunek mogą przechylić bariery handlowe (ku twardemu lądowaniu) albo reformy socjalne (ku konsumpcji). Dla Europy to kluczowe pytanie: tylko „konsumpcja” zdejmuje presję z jej przemysłu.",
      counterargument: "W krótkim okresie odpowiedzi się przenikają — Chiny mogą równocześnie stagnować w kraju i eksportować; bramka opisuje, który stan przeważy do 2031 r. Pomiar utrudnia cenzura i wycofywanie danych.",
      sources: [
        { label: "Rhodium Group – Rightsizing 2025, Looking Ahead to 2026", url: "https://rhg.com/wp-content/uploads/2025/12/Chinas-Economy-Rightsizing-2025-Looking-Ahead-to-2026.pdf" },
        { label: "Notatka projektu: Chiny – słabości, sygnały i scenariusze (2026-12-14)", url: "https://github.com/michal1-ctrlkom/mapa-makro-2031/blob/main/02_chiny_ryzyka_i_sygnaly.md" }
      ]
    },
    {
      id: "gate_tajwan",
      label: "Czy dojdzie do blokady Tajwanu?",
      domain: "geopolityka",
      role: "gate",
      hover: "Czy cieśnina tajwańska utrzyma pełną ciągłość dostaw, czy zostanie w przewlekłej szarej strefie (presja bez blokady), czy dojdzie do blokady odcinającej 90% chipów?",
      metrics: [
        "Horyzont największego napięcia (analizy obronne USA): 2027–2030"
      ],
      details: "Trzy odpowiedzi: pełna ciągłość dostaw (warunek konieczny skalowania AI), przewlekła szara strefa (dostawy płyną, ale drożej — najbardziej prawdopodobna wg analityków) albo blokada. Blokada lub ostra kwarantanna natychmiast uruchamia globalny szok podażowy i inflacyjny. O stawce decyduje monopol TSMC, ale o motywacji — kondycja Pekinu (strzałka od kryzysu w Chinach, hipoteza).",
      counterargument: "Granica między szarą strefą a blokadą jest płynna: „kwarantanna” straży przybrzeżnej może zacząć się jako kontrola statków, a skończyć jako odcięcie dostaw.",
      sources: [
        { label: "CSIS – The First Battle of the Next War: symulacja inwazji na Tajwan (2023)", url: "https://www.csis.org/analysis/first-battle-next-war-wargaming-chinese-invasion-taiwan" }
      ]
    },
    {
      id: "gate_fed",
      label: "Recesja czy ratunek Fed?",
      domain: "dlug",
      role: "gate",
      hover: "Gdy uderzy krach CapEx albo szok podażowy: czy Fed wybierze obronę dolara (twarda recesja jak za Volckera w 1980–82), czy ratunek rynku i państwa (QE / YCC i inflacja)?",
      metrics: [
        "Dylemat mandatu Fed: wysoka inflacja i niezależność banku centralnego vs presja polityczna i ryzyko kryzysu długu"
      ],
      details: "Decyzję wymuszają nagłe szoki: krach CapEx, szok naftowy (cieśnina Ormuz, od III 2026) i ewentualna blokada Tajwanu. Kierunek przechylają presje spoza bramki: koszt długu przez presję polityczną Białego Domu pcha ku dodrukowi (dominacja fiskalna), sztywny budżet emerytalny utrudnia przeczekanie recesji, a lepka inflacja zmusza Fed do obrony dolara. Precedens obrony waluty kosztem recesji to Volcker w latach 1980–82. Po krachu dot-com Fed wybrał odwrotnie: w 2001 r. obniżył stopy 11 razy, z 6,5% do 1,75% — ratunek bywa odruchem Fed, ale przy inflacji powyżej celu jest droższy.",
      counterargument: "W praktyce często występuje sekwencja: najpierw krótki szok deflacyjny (silny USD), a po kilku miesiącach zwrot Fed w stronę łagodzenia — tak było w 2001 r.",
      sources: [
        { label: "FRED – docelowa stopa Fed 1982–2008 (DFEDTAR): 11 obniżek w 2001 r.", url: "https://fred.stlouisfed.org/series/DFEDTAR" },
        { label: "Fed – komunikat FOMC z 9 XII 2026", url: "https://www.federalreserve.gov/newsevents/pressreleases/monetary20261209a.htm" }
      ]
    },

    /* ================= SCENARIUSZE KONCOWE (role: "outcome", 6 wynikow) ================= */
    {
      id: "ai_splaca_dlug",
      label: "AI stabilizuje dług USA",
      domain: "rynek",
      role: "outcome",
      horizon: "~2031",
      family: "usa_ai",
      signals: {
        "lit": 0.5,
        "of": 4,
        "date": "2026-12-13",
        "items": [
          {
            "name": "Skok produktywności",
            "value": "produktywność r/r 2,4%",
            "threshold": "> 2,5% (pełny) / > 2% (częściowy)",
            "state": 0.5
          },
          {
            "name": "Szybki wzrost bez inflacji",
            "value": "PKB r/r 2,3%; CPI bazowa 2,9%",
            "threshold": "PKB r/r > 3% i bazowa < 2,5% (pełny) / sam PKB r/r > 3% (częściowy)",
            "state": 0
          },
          {
            "name": "Rentowności spadają",
            "value": "10 lat 4,93% (-0,02 pkt w 3 mies.)",
            "threshold": "spadek o ≥0,25 pkt w 3 mies.",
            "state": 0
          },
          {
            "name": "Dług/PKB przestaje rosnąć",
            "value": "dług federalny w rękach publicznych 97,4% PKB, +2,8 pkt r/r (2026-04)",
            "threshold": "zmiana r/r ≤ 0 (pełny) / < +1 pkt (częściowy)",
            "state": 0
          }
        ]
      },
      consequences: [
        "Skok produktywności i PKB",
        "Wyhamowanie wzrostu długu/PKB",
        "Mniej etatów biurowych"
      ],
      hover: "Realny skok produktywności (wsparty ciągłością dostaw chipów i tanim open-weight) pozwala USA ustabilizować trajektorię długu.",
      metrics: [
        "FRED FYGFGDQ188S (pomiar 2026-12-14): dług federalny w rękach publicznych 97,4% PKB w II kw. 2026, +2,8 pkt r/r — relacja wciąż rośnie (CBO podaje ~100,6% za rok fiskalny 2026: inna miara — dług na koniec roku fiskalnego wobec PKB roku, stąd różnica); sygnał produktywności nie mówi, ile wzrostu pochodzi z AI",
        "Rachunek długu (szacunek): przy deficycie ~6,2% PKB i długu ~100% PKB relację dług/PKB stabilizuje dopiero nominalny wzrost PKB ≥ ~6%/rok; +0,5 pp produktywności/rok pomaga, ale bez konsolidacji fiskalnej albo wyższej inflacji nie wystarczy"
      ],
      details: "Optymistyczny scenariusz: szeroka adopcja AI w firmach i administracji podnosi realny wzrost PKB wystarczająco szybko, by ustabilizować finanse publiczne USA bez kryzysu zadłużenia.",
      counterargument: "Na drodze stoją 4 hamulce: korek w sieciach, odsetki 1,05–1,10 bln USD, demografia oraz kurczenie bazy podatku od płac przy zwolnieniach biurowych; do tego warunek, że nie dojdzie do blokady Tajwanu.",
      sources: [
        { label: "IMF – Artificial Intelligence & Growth", url: "https://www.imf.org/en/Topics/Artificial-Intelligence" },
        { label: "CBO – The Budget and Economic Outlook: 2026 to 2036", url: "https://www.cbo.gov/publication/61882" },
        { label: "FRED – dług federalny w rękach publicznych / PKB (FYGFGDQ188S)", url: "https://fred.stlouisfed.org/series/FYGFGDQ188S" }
      ]
    },
    {
      id: "plaska_dekada",
      label: "Płaska dekada bez krachu",
      domain: "rynek",
      role: "outcome",
      horizon: "~2031",
      family: "usa_ai",
      signals: {
        "lit": 3,
        "of": 5,
        "date": "2026-12-13",
        "items": [
          {
            "name": "Wzrost umiarkowany",
            "value": "PKB r/r 2,3%",
            "threshold": "PKB r/r 1–2,5%",
            "state": 1
          },
          {
            "name": "Bezrobocie stabilne",
            "value": "4,0% (-0,3 pkt w 6 mies.)",
            "threshold": "zmiana w 6 mies. w granicach ±0,3 pkt",
            "state": 1
          },
          {
            "name": "Spokojny rynek kredytu",
            "value": "spread HY 3,76% (+1,06 pkt w 3 mies.)",
            "threshold": "HY < 4,5% i zmiana w 3 mies. < +0,5 pkt",
            "state": 0
          },
          {
            "name": "Produktywność w normie",
            "value": "produktywność r/r 2,4%",
            "threshold": "1–2,5% r/r",
            "state": 1
          },
          {
            "name": "Inflacja umiarkowana",
            "value": "CPI 3,7% (bazowa 2,9%)",
            "threshold": "CPI 2–3,5%",
            "state": 0
          }
        ]
      },
      consequences: [
        "Umiarkowany wzrost 1–2%/rok",
        "Niskie stopy zwrotu z CapEx",
        "Powolna erozja bez paniki"
      ],
      hover: "Scenariusz środka (muddle-through): AI daje umiarkowane zyski (ROI ≈ koszt kapitału) — bez krachu jak w 2000 r., ale też bez cudownej spłaty długu.",
      metrics: [
        "Wariant pośredni między boomem a krachem: realne stopy zwrotu z giełdy bliskie zeru przez lata (szacunek)",
        "CBO (II 2026): realny PKB USA rośnie średnio o 1,8% rocznie w latach 2027–2036, a wzrost potencjalny spada z 2,1% (2026–2030) do 1,8% (2031–2036) — prognoza bazowa CBO sama wygląda jak płaska dekada"
      ],
      details: "Zamiast spektakularnego załamania albo rewolucji PKB, firmy powoli trawią nakłady na infrastrukturę AI. Dług USA rośnie dalej w umiarkowanym tempie, ale bez ostrego szoku płynnościowego. Uwaga do sygnałów: to scenariusz domyślny — jego sygnały zapalają się w każdym roku bez szoków, więc mówią „nic się nie łamie”, a nie „AI wdraża się powoli”.",
      counterargument: "Przy deficycie ~6,2% PKB i wyczerpaniu funduszu Social Security (~2032) długotrwała stagnacja może ostatecznie i tak wymusić kryzys fiskalny po 2031 r.",
      sources: [
        { label: "IMF – World Economic Outlook", url: "https://www.imf.org/en/Publications/WEO" },
        { label: "CBO – The Budget and Economic Outlook: 2026 to 2036", url: "https://www.cbo.gov/publication/61882" }
      ]
    },
    {
      id: "recesja_oczyszczenie",
      label: "Twarda recesja i delewarowanie",
      domain: "rynek",
      role: "outcome",
      horizon: "~2029",
      family: "usa_ai",
      signals: {
        "lit": 2.0,
        "of": 4,
        "date": "2026-12-13",
        "items": [
          {
            "name": "Fed podnosi stopy i rynek czeka na kolejną podwyżkę",
            "value": "stopa +0,50 pkt w 12 mies.; Kalshi: podwyżka w styczniu 77%",
            "threshold": "podwyżki w 12 mies. i >50% szans na kolejną",
            "state": 1
          },
          {
            "name": "Stres na rynku kredytu",
            "value": "spread HY 3,76% (+1,06 pkt w 3 mies.)",
            "threshold": "HY > 5% (pełny) / wzrost o ≥1 pkt w 3 mies. (częściowy)",
            "state": 0.5
          },
          {
            "name": "Rynek pracy słabnie",
            "value": "reguła Sahm -0,03; bezrobocie 4,0% (-0,3 pkt w 6 mies.); etaty śr. 3 mies. 47 tys.",
            "threshold": "Sahm ≥ 0,5 (pełny) / bezrobocie +0,3 pkt w 6 mies. (częściowy)",
            "state": 0
          },
          {
            "name": "Warunki finansowe się zacieśniają",
            "value": "NFCI -0,42 (+0,12 w 3 mies.; < 0 = luźne)",
            "threshold": "NFCI > 0 (pełny) / wzrost > 0,1 w 3 mies. (częściowy)",
            "state": 0.5
          }
        ],
        "market": "Kalshi: recesja USA w 2027 — 28% (rynek prognoz, osobno od sygnałów)"
      },
      consequences: [
        "Głęboka korekta S&P 500 i SPV",
        "Obrona dolara kosztem bezrobocia",
        "Tanie hale zostają na kolejną falę"
      ],
      hover: "Fed nie ratuje rynku (jak Volcker w 1980–82, inaczej niż w 2001 r.) — pozwala na falę odpisów CapEx i delewarowanie private credit, broniąc wiarygodności dolara.",
      metrics: [
        "Horyzont ~2029: bolesne 2–3 lata spłacania i odpisywania długów (delewarowanie) przy wyższych stopach, silnym dolarze i rosnącym bezrobociu"
      ],
      details: "Jeśli wysoka inflacja lub niezależność Fed zablokują szybkie QE, rynek przechodzi twarde delewarowanie — „oczyszczenie” dla bilansów, ale dla pracowników fala zwolnień. Inwestorzy w SPV i akcje AI ponoszą ciężkie straty, ale fizyczne hale i sieci zostają w gospodarce za ułamek ceny.",
      counterargument: "Automatyczne stabilizatory (spadek podatków i wyższe zasiłki w recesji) gwałtownie powiększają deficyt USA — rośnie presja polityczna na Fed, by przerwać recesję dodrukiem.",
      sources: [
        { label: "Federal Reserve History – recesja 1981–82 (Fed Volckera)", url: "https://www.federalreservehistory.org/essays/recession-of-1981-82" }
      ]
    },
    {
      id: "dodruk_usd",
      label: "Dodruk i presja na dolara",
      domain: "dlug",
      role: "outcome",
      horizon: "~2031",
      family: "usa_ai",
      signals: {
        "lit": 0.5,
        "of": 5,
        "date": "2026-12-13",
        "items": [
          {
            "name": "Bilans Fed rośnie (QE)",
            "value": "+0,04% w 3 mies.",
            "threshold": "> +2% w 3 mies.",
            "state": 0
          },
          {
            "name": "Rynek oczekuje inflacji",
            "value": "breakeven 10 lat 2,09% (-0,27 pkt w 3 mies.)",
            "threshold": "> 2,6% lub +0,3 pkt w 3 mies.",
            "state": 0
          },
          {
            "name": "Dolar słabnie",
            "value": "indeks dolara +5,5% w 3 mies.",
            "threshold": "< −3% w 3 mies.",
            "state": 0
          },
          {
            "name": "Rynek oczekuje obniżek stóp",
            "value": "Kalshi: obniżka w styczniu 1%",
            "threshold": "> 50%",
            "state": 0
          },
          {
            "name": "Szok płynności (faza I)",
            "value": "VIX 26,2; spread HY 3,76%",
            "threshold": "VIX > 30 i HY > 5% (pełny) / VIX > 25 (częściowy)",
            "state": 0.5
          }
        ]
      },
      consequences: [
        "Faza I: squeeze USD → Faza II: QE",
        "Utrwalona inflacja i drogie życie",
        "Ucieczka kapitału w aktywa realne"
      ],
      hover: "Po krótkim szoku płynności (Faza I: silny USD) Fed wchodzi w skup obligacji / YCC (Faza II), cicho zjadając realny dług inflacją.",
      metrics: [
        "Faza I (miesiące): dollar squeeze i spadek aktywów → Faza II (lata do ~2031): represja finansowa, ujemne realne stopy i erozja USD",
        "CBO / Treasury (FY 2026): odsetki ~1,05–1,10 bln USD, deficyt 6,2% PKB, dług publiczny ~100,6% PKB (brutto >120%)"
      ],
      details: "Przy deficycie 6,2% PKB, sztywnych emeryturach i kryzysie kredytowym Fed uruchamia interwencję na rynku obligacji (QE / kontrola krzywej dochodowości). Politycznie cichy podatek inflacyjny jest łatwiejszy niż cięcie emerytur czy głęboka recesja. Precedensy: w latach 1942–1951 Fed na prośbę Skarbu utrzymywał niskie rentowności obligacji (do porozumienia Treasury–Fed z III 1951 r.), a powojenny dług USA topniał m.in. dzięki inflacji i ujemnym stopom realnym; w latach 70. presja polityczna na Fed przyczyniła się do Wielkiej Inflacji.",
      counterargument: "Globalny brak równie płynnej alternatywy dla dolara oraz wysoki popyt na amerykańskie bony skarbowe mogą wydłużyć czas, zanim rynek wymusi premię inflacyjną.",
      sources: [
        { label: "CBO – The Budget and Economic Outlook: 2026 to 2036", url: "https://www.cbo.gov/publication/61882" },
        { label: "U.S. Treasury TIC Data", url: "https://home.treasury.gov/data/treasury-international-capital-tic-system" },
        { label: "Federal Reserve History – Treasury–Fed Accord (1951)", url: "https://www.federalreservehistory.org/essays/treasury-fed-accord" },
        { label: "Federal Reserve History – The Great Inflation", url: "https://www.federalreservehistory.org/essays/great-inflation" }
      ]
    },
    {
      id: "adaptacja_ue",
      label: "Adaptacja przemysłu UE",
      domain: "geopolityka",
      role: "outcome",
      horizon: "~2030",
      family: "ue",
      signals: {
        "lit": 0,
        "of": 4,
        "date": "2026-12-13",
        "items": [
          {
            "name": "Udział przemysłu w gospodarce trzyma się",
            "value": "przetwórstwo 15,56% wartości dodanej strefy euro, -0,84 pkt w 5 lat (do 2026-Q3)",
            "threshold": "zmiana 5 lat ≥ 0 (pełny) / > −0,5 pkt (częściowy)",
            "state": 0
          },
          {
            "name": "Produkcja Niemiec rośnie (r/r, koniunktura)",
            "value": "-2,6% r/r (2026-10)",
            "threshold": "> 0% r/r",
            "state": 0
          },
          {
            "name": "Produkcja strefy euro rośnie (r/r, koniunktura)",
            "value": "-0,9% r/r (2026-09)",
            "threshold": "> 0% r/r",
            "state": 0
          },
          {
            "name": "Chemia energochłonna odbija",
            "value": "indeks 78,0 (2021 = 100), -0,8% r/r (2026-09)",
            "threshold": "> 0% r/r",
            "state": 0
          }
        ]
      },
      consequences: [
        "Rośnie przemysł obronny i sieciowy",
        "Chemia energochłonna dalej się kurczy",
        "Wyższe zadłużenie państw UE"
      ],
      hover: "Zbrojenia, inwestycje w sieci i tanie AI pozwalają przemysłowi UE zmienić profil zamiast zniknąć — mimo drogiego prądu i chińskiego dumpingu.",
      metrics: [
        "Impuls fiskalny: Niemcy 500 mld EUR na 12 lat + obronność >1% PKB poza hamulcem długu; UE SAFE 150 mld EUR (źródła w węźle „Wojsko i infrastruktura UE”)",
        "Skala (szacunek): zbrojeniówka to ~1,7% zatrudnienia w przemyśle UE, a dodatkowy popyt na sprzęt (~35 mld EUR/rok) pokryje najwyżej ok. 1/4–1/3 strukturalnej luki — scenariusz wymaga też tańszej energii albo szerszego odbicia (szczegóły w węźle „Wojsko i infrastruktura UE”)",
        "Sygnały: udział przemysłu w wartości dodanej strefy euro (zmiana strukturalna, 5 lat, Eurostat namq_10_a10) oraz produkcja r/r (koniunktura) — te same serie co w deindustrializacji, czytane odwrotnie, więc wynik 4:0 to jeden pomiar, nie osiem. Produkcja r/r to koniunktura (jedno dobre półrocze odwraca wynik), a horyzont to ~2030; serie dotyczą strefy euro, bez Polski, Czech, Węgier i Szwecji"
      ],
      details: "Scenariusz przeciwny do deindustrializacji: przemysł UE nie znika, tylko zmienia profil. Część energochłonnej produkcji odchodzi, ale popyt zbrojeniowy, modernizacja sieci i tanie modele AI podtrzymują przemysł obronny, maszynowy i automatykę. Drogi prąd, chiński dumping i słabszy eksport do USA działają przeciw niemu, ale w grafie mają jedną strzałkę — do deindustrializacji (para wykluczających się scenariuszy, więc „pcha A” to już „hamuje B”). Oba scenariusze UE wykluczają się — o tym, który się spełnia, mówi kierunek produkcji przemysłowej.",
      counterargument: "Przemysł może przetrwać, a Europa nie stać się bogatsza: sygnały mierzą produkcję, nie dobrobyt, a sprzęt wojskowy to w dużej części konsumpcja bezpieczeństwa finansowana długiem. Część pieniędzy może też wyciec na import spoza UE, a bez taniego prądu odbicie obejmie tylko wąskie nisze.",
      sources: [
        { label: "Komisja Europejska – instrument SAFE (pożyczki na zbrojenia)", url: "https://defence-industry-space.ec.europa.eu/eu-defence-industry/safe-security-action-europe_en" },
        { label: "Komisja Europejska – Raport Draghiego (IX 2024)", url: "https://commission.europa.eu/topics/eu-competitiveness/draghi-report_en" }
      ]
    },
    {
      id: "deindustrializacja_ue",
      label: "Deindustrializacja i margines UE",
      domain: "geopolityka",
      role: "outcome",
      horizon: "~2030",
      family: "ue",
      signals: {
        "lit": 4,
        "of": 4,
        "date": "2026-12-13",
        "items": [
          {
            "name": "Udział przemysłu w gospodarce maleje",
            "value": "przetwórstwo 15,56% wartości dodanej strefy euro, -0,84 pkt w 5 lat (do 2026-Q3)",
            "threshold": "spadek o ≥ 0,5 pkt w 5 lat (pełny) / jakikolwiek spadek (częściowy)",
            "state": 1
          },
          {
            "name": "Produkcja Niemiec spada (r/r, koniunktura)",
            "value": "-2,6% r/r (2026-10)",
            "threshold": "< 0% r/r",
            "state": 1
          },
          {
            "name": "Produkcja strefy euro spada (r/r, koniunktura)",
            "value": "-0,9% r/r (2026-09)",
            "threshold": "< 0% r/r",
            "state": 1
          },
          {
            "name": "Chemia energochłonna poniżej 2021",
            "value": "indeks 78,0 (2021 = 100), -0,8% r/r (2026-09)",
            "threshold": "< 85",
            "state": 1
          }
        ]
      },
      consequences: [
        "Spadek przemysłu ciężkiego w UE",
        "Zależność od AI USA i towarów Chin",
        "Rosnące napięcia polityczne w UE"
      ],
      hover: "Europa w kleszczach drogiego prądu, chińskiej nadwyżki eksportowej, licencji REE i słabszego eksportu do USA traci bazę przemysłową — chyba że zbrojenia odwrócą trend.",
      metrics: [
        "Raport Draghiego (IX 2024): bez obniżki cen prądu i skali inwestycji UE grozi trwała utrata konkurencyjności (oś regionalna — może zajść równolegle ze scenariuszami USA)",
        "Eurostat namq_10_a10 (pomiar 2026-12-14): udział przetwórstwa w wartości dodanej strefy euro 15,6% (średnia 4 kw. do III kw. 2026) wobec 16,4% pięć lat wcześniej — to sygnał strukturalny; spadek produkcji r/r to koniunktura. Udział liczony w cenach bieżących, więc zależy też od cen (np. tańsza energia obniża wartość produkcji chemii)"
      ],
      details: "Uderzenie dwóch młotów (prąd 2–2,5× droższy niż w USA + subsydiowany eksport ze słabnących popytowo Chin + licencje REE) wypycha przemysł ciężki i podwykonawstwo poza UE, zamieniając Europę w rynek zbytu. Od 2026 r. dochodzi szok gazowy: blokada cieśniny Ormuz odcięła część katarskiego LNG, a gaz w UE zdrożał 2,6×. Kolejny nacisk idzie z USA: cła, recesja albo słabszy dolar zmniejszają eksport na największy rynek UE — tędy scenariusze USA sięgają do europejskiego przemysłu. Uwaga do sygnałów: to te same 4 serie co w adaptacji, czytane odwrotnie; o scenariuszu decyduje udział przemysłu w 5 lat, a produkcja r/r to tylko ostrzeżenie koniunkturalne. Serie dotyczą strefy euro, nie całej UE.",
      counterargument: "Historyczny zwrot fiskalny (niemiecki fundusz 500 mld EUR, cel NATO 5%, pożyczki SAFE 150 mld EUR) oraz wbudowanie taniego open-weight w europejskie nisze (ASML, automatyka, Airbus) bezpośrednio hamują ten scenariusz.",
      sources: [
        { label: "Komisja Europejska – Raport Draghiego (IX 2024)", url: "https://commission.europa.eu/topics/eu-competitiveness/draghi-report_en" },
        { label: "Eurostat – wartość dodana wg sekcji (namq_10_a10)", url: "https://ec.europa.eu/eurostat/databrowser/view/namq_10_a10/default/table" }
      ]
    }
  ],
  edges: [
    /* ================= DRIVES (+1) ================= */
    {
      source: "boom_gpu",
      target: "gate_roi",
      kind: "drives",
      strength: "silna",
      label: "fala inwestycji GPU",
      logic: "Gigantyczne nakłady na starzejące się GPU otwierają wyścig o realny zwrot z inwestycji."
    },
    {
      source: "boom_gpu",
      target: "kredyt_prywatny",
      kind: "drives",
      strength: "silna",
      label: "dług w SPV",
      logic: "Skala CapEx (~700+ mld USD/rok) wypycha finansowanie hal z gotówki Big Tech do pozabilansowych SPV i private credit."
    },
    {
      source: "bariera_energii",
      target: "luka_roi",
      kind: "drives",
      strength: "umiarkowana",
      label: "droższe obejścia sieci",
      logic: "Brak transformatorów (2,5–3+ lata) zmusza Big Tech do drogiego własnego gazu, co ściska marże hal."
    },
    {
      source: "skok_produktywnosci",
      target: "ai_splaca_dlug",
      kind: "drives",
      strength: "umiarkowana",
      label: "wyższy PKB",
      logic: "Szeroki wzrost produktywności w firmach i administracji podnosi PKB, pomagając wyhamować wzrost długu/PKB."
    },
    {
      source: "skok_produktywnosci",
      target: "utrata_etatow_biurowych",
      kind: "drives",
      strength: "umiarkowana",
      label: "automatyzacja biurowa",
      logic: "Przyjmując, że firmy szeroko wdrożą AI → najpierw znikają etaty dla młodych i zlecenia dla centrów usług w Indiach, na Filipinach i w Europie Środkowo-Wschodniej."
    },
    {
      source: "utrata_etatow_biurowych",
      target: "erozja_podatkow_pracy",
      kind: "drives",
      strength: "hipoteza",
      label: "mniej płac",
      logic: "Przyjmując, że etaty biurowe znikają szybciej, niż powstają nowe → dochód przesuwa się z płac (PIT i składki) na zyski kapitałowe, opodatkowane niżej i później."
    },
    {
      source: "luka_roi",
      target: "stres_kredytowy",
      kind: "drives",
      strength: "umiarkowana",
      label: "stres w SPV",
      logic: "Opóźnione przychody z hal AI podważają spłacalność lewarowanych SPV i wywołują napięcia w funduszach private credit."
    },
    {
      source: "pulapka_dlugu",
      target: "stres_kredytowy",
      kind: "drives",
      strength: "umiarkowana",
      label: "drogi kapitał",
      logic: "Wysokie rentowności obligacji USA i zwijanie carry trade podnoszą koszt finansowania w niepłynnych NBFI."
    },
    {
      source: "stres_kredytowy",
      target: "krach_capex",
      kind: "drives",
      strength: "umiarkowana",
      label: "zamrożenie kredytu",
      logic: "Zaciśnięcie kredytu w private credit i SPV zamienia korektę wycen Big Tech w systemowy krach CapEx i S&P 500."
    },
    {
      source: "krach_capex",
      target: "gate_fed",
      kind: "drives",
      strength: "silna",
      label: "recesja i bezrobocie",
      logic: "Krach giełdowy i kredytowy uderza w zatrudnienie oraz wpływy podatkowe, stawiając Fed przed wyborem reżimu."
    },
    {
      source: "presja_na_fed",
      target: "dodruk_usd",
      kind: "drives",
      strength: "umiarkowana",
      label: "nacisk na obniżki",
      logic: "Przyjmując, że Biały Dom naciska na niższe stopy i wpływa na skład Fed → w kryzysie rośnie szansa, że Fed wybierze dodruk zamiast recesji."
    },
    {
      source: "lepka_inflacja",
      target: "recesja_oczyszczenie",
      kind: "drives",
      strength: "silna",
      label: "obrona dolara",
      logic: "Przyjmując, że inflacja trzyma się powyżej celu → Fed zacieśnia politykę, aż pęknie rynek kredytu i pracy."
    },
    {
      source: "blokada_asml",
      target: "wojna_open_weight",
      kind: "drives",
      strength: "umiarkowana",
      label: "asymetryczna odpowiedź",
      logic: "Przyjmując, że Chiny nie dostaną maszyn EUV → odpowiadają tanimi modelami open-weight zamiast wyścigu na najlepsze chipy."
    },
    {
      source: "wojna_open_weight",
      target: "luka_roi",
      kind: "drives",
      strength: "umiarkowana",
      label: "kompresja marż API",
      logic: "Darmowe wagi (DeepSeek/Qwen) i cięcia cen API o 50–80% podcinają marże zamkniętych laboratoriów AI w USA."
    },
    {
      source: "wojna_open_weight",
      target: "skok_produktywnosci",
      kind: "drives",
      strength: "umiarkowana",
      label: "tanie AI firmom",
      logic: "Spadek ceny inteligencji do poziomu towaru obniża barierę wdrożeń i przyspiesza realną produktywność w gospodarce poza Big Tech."
    },
    {
      source: "drogi_prad_ue",
      target: "deindustrializacja_ue",
      kind: "drives",
      strength: "silna",
      label: "prąd 2× droższy",
      logic: "Przyjmując, że prąd dla przemysłu w UE jest ok. 2× droższy niż w USA → przemysł energochłonny przenosi inwestycje poza Europę."
    },
    {
      source: "zbrojenia_ue",
      target: "adaptacja_ue",
      kind: "drives",
      strength: "umiarkowana",
      label: "popyt zbrojeniowy",
      logic: "Przyjmując, że fundusz 500 mld EUR, cel NATO 5% i pożyczki SAFE trafią do europejskich fabryk → przemysł obronny i sieciowy rośnie."
    },
    {
      source: "wojna_open_weight",
      target: "adaptacja_ue",
      kind: "drives",
      strength: "hipoteza",
      label: "AI w niszach",
      logic: "Przyjmując, że tanie modele open-weight trafią do europejskiej automatyki i maszyn → przemysł UE zyska na produktywności bez własnych hiperskalerów."
    },
    {
      source: "nadwyzka_chin",
      target: "deindustrializacja_ue",
      kind: "drives",
      strength: "silna",
      label: "subsydiowany dumping",
      logic: "Subsydiowany eksport nadwyżek ze słabnących popytowo Chin dobija marże europejskich fabryk."
    },
    {
      source: "monopol_tsmc",
      target: "gate_tajwan",
      kind: "drives",
      strength: "silna",
      label: "90% na wyspie",
      logic: "Koncentracja niemal całej produkcji topowych chipów AI w TSMC czyni cieśninę tajwańską pojedynczym punktem awarii."
    },
    {
      source: "szok_chipow",
      target: "krach_capex",
      kind: "drives",
      strength: "silna",
      label: "odcięcie dostaw GPU",
      logic: "Zatrzymanie dostaw z TSMC natychmiast zamraża budowę hal AI w USA i wywołuje panikę giełdową."
    },
    {
      source: "szok_chipow",
      target: "gate_fed",
      kind: "drives",
      strength: "umiarkowana",
      label: "inflacja i zbrojenia",
      logic: "Szok podażowy elektroniki i finansowane długiem zbrojenia stawiają Fed przed wyborem: walka z inflacją (recesja) albo finansowanie państwa (dodruk)."
    },
    {
      source: "szok_chipow",
      target: "deindustrializacja_ue",
      kind: "drives",
      strength: "umiarkowana",
      label: "paraliż elektroniki",
      logic: "Odcięcie półprzewodników z Tajwanu natychmiast zatrzymuje europejskie fabryki aut, maszyn i elektroniki."
    },
    {
      source: "surowce_krytyczne",
      target: "deindustrializacja_ue",
      kind: "drives",
      strength: "umiarkowana",
      label: "licencje REE",
      logic: "Chińskie licencje na metale ziem rzadkich i magnesy (91–94% rynku) podbijają koszty i hamują europejski przemysł."
    },

    {
      source: "cla_usa_ue",
      target: "eksport_ue_usa",
      kind: "drives",
      strength: "silna",
      label: "bariera celna",
      logic: "Przyjmując, że USA utrzymają lub podniosą cła na towary z UE → eksport do USA spada, najmocniej w stali, autach i farmacji."
    },
    {
      source: "krach_capex",
      target: "eksport_ue_usa",
      kind: "drives",
      strength: "umiarkowana",
      label: "mniej importu USA",
      logic: "Przyjmując, że krach CapEx wywoła w USA recesję → Amerykanie kupują mniej towarów z UE (w 2009 r. import USA spadł o ok. 30%)."
    },
    {
      source: "presja_na_fed",
      target: "eksport_ue_usa",
      kind: "drives",
      strength: "hipoteza",
      label: "słabszy dolar",
      logic: "Przyjmując, że presja Białego Domu wymusi niższe stopy → dolar słabnie, a towary z UE drożeją w USA."
    },
    {
      source: "eksport_ue_usa",
      target: "deindustrializacja_ue",
      kind: "drives",
      strength: "umiarkowana",
      label: "utrata rynku USA",
      logic: "Przyjmując, że eksport na największy rynek UE trwale słabnie → fabryki tną produkcję albo przenoszą ją do USA."
    },
    {
      source: "szok_naftowy",
      target: "gate_fed",
      kind: "drives",
      strength: "silna",
      label: "stagflacja",
      logic: "Przyjmując, że ropa zostaje w okolicy 100 USD → inflacja rośnie, a wzrost słabnie, więc Fed musi wybrać: walczyć z inflacją czy ratować gospodarkę."
    },
    {
      source: "szok_naftowy",
      target: "deindustrializacja_ue",
      kind: "drives",
      strength: "silna",
      label: "gaz 2,6× droższy",
      logic: "Przyjmując, że Ormuz pozostaje zablokowany → katarski LNG nie dociera, gaz w UE drożeje, a przemysł energochłonny tnie produkcję jak w 2022 r."
    },
    {
      source: "demografia_klincz",
      target: "plaska_dekada",
      kind: "drives",
      strength: "umiarkowana",
      label: "słaba siła robocza",
      logic: "Przyjmując, że siła robocza ledwo rośnie (starzenie, mniejsza imigracja) → potencjalny wzrost USA spada do ok. 1,8% rocznie, czyli w stronę płaskiej dekady."
    },
    {
      source: "bariera_energii",
      target: "plaska_dekada",
      kind: "drives",
      strength: "hipoteza",
      label: "wolniejsze wdrożenia",
      logic: "Przyjmując, że sieć i transformatory hamują budowę centrów danych → AI wdraża się wolniej i częściowo, bez boomu i bez krachu."
    },
    {
      source: "slabosc_chin",
      target: "gate_chiny",
      kind: "drives",
      strength: "silna",
      label: "nadmiar mocy",
      logic: "Przyjmując, że popyt w Chinach nie wchłania produkcji → nadmiar mocy musi gdzieś trafić, co wymusza odpowiedź w bramce."
    },
    {
      source: "konsumpcja_chin",
      target: "adaptacja_ue",
      kind: "drives",
      strength: "hipoteza",
      label: "mniej dumpingu",
      logic: "Przyjmując, że Chiny przestawią się na konsumpcję → mniej taniego eksportu i więcej popytu na import ułatwiają przemysłowi UE zmianę profilu."
    },
    {
      source: "pulapka_dlugu",
      target: "presja_na_fed",
      kind: "drives",
      strength: "umiarkowana",
      label: "koszt obsługi długu",
      logic: "Przyjmując, że odsetki sięgają ~1,05–1,10 bln USD rocznie → Biały Dom naciska na niższe stopy, bo tańszy dług to najszybsza ulga dla budżetu (dominacja fiskalna)."
    },
    {
      source: "slabosc_chin",
      target: "gate_tajwan",
      kind: "drives",
      strength: "hipoteza",
      label: "presja na Pekin",
      logic: "Przyjmując, że gospodarka Chin słabnie → zmienia się rachunek Pekinu wobec Tajwanu, w stronę ostrożności albo ucieczki do przodu — to podnosi stawkę decyzji, nie przesądza kierunku."
    },
    {
      source: "surowce_krytyczne",
      target: "luka_roi",
      kind: "drives",
      strength: "hipoteza",
      label: "droższa miedź",
      logic: "Przyjmując, że podaż miedzi nie nadąża (nowa kopalnia to 15–18 lat) → hale AI i przyłącza drożeją, co powiększa lukę między CapEx a przychodami."
    },
    {
      source: "szara_strefa_tajwan",
      target: "plaska_dekada",
      kind: "drives",
      strength: "hipoteza",
      label: "droższe chipy",
      logic: "Przyjmując, że napięcie trwa bez blokady → ubezpieczenia, zapasy buforowe i przenoszenie produkcji podnoszą koszt chipów, co spowalnia wdrożenia AI — w stronę płaskiej dekady, nie krachu."
    },
    {
      source: "kredyt_prywatny",
      target: "stres_kredytowy",
      kind: "drives",
      strength: "umiarkowana",
      label: "lewar wzmacnia",
      logic: "Przyjmując, że coraz więcej hal stoi na długu w SPV → każdy spadek przychodów albo wzrost stóp szybciej zamienia się w niewypłacalności i zamrożenie finansowania."
    },
    /* ================= BRANCH (z 4 bramek warunkowych) ================= */
    {
      source: "gate_roi",
      target: "skok_produktywnosci",
      kind: "branch",
      condition: "TAK: szeroka adopcja",
      label: "TAK: szeroka adopcja",
      logic: "JEŚLI firmy masowo wdrożą AI szybciej, niż starzeją się GPU → następuje realny skok produktywności."
    },
    {
      source: "gate_roi",
      target: "plaska_dekada",
      kind: "branch",
      condition: "CZĘŚCIOWO: ROI ≈ koszt kapitału",
      label: "CZĘŚCIOWO: wolna adopcja",
      logic: "JEŚLI AI daje umiarkowany wzrost 1–2%/rok bez przełomu i bez paniki → rynek grzęźnie w płaskiej dekadzie (muddle-through)."
    },
    {
      source: "gate_roi",
      target: "luka_roi",
      kind: "branch",
      condition: "NIE: przychody opóźnione",
      label: "NIE: opóźniony zwrot",
      logic: "JEŚLI adopcja zajmie ponad dekadę (paradoks Solowa) → narasta luka między CapEx a przychodami."
    },
    {
      source: "gate_tajwan",
      target: "skok_produktywnosci",
      kind: "branch",
      condition: "NIE: ciągłość dostaw TSMC",
      label: "NIE: ciągłość dostaw",
      logic: "JEŚLI status quo w cieśninie tajwańskiej utrzyma dostawy chipów → spełniony jest warunek skalowania AI w firmach."
    },
    {
      source: "gate_tajwan",
      target: "szok_chipow",
      kind: "branch",
      condition: "TAK: blokada / kryzys TSMC",
      label: "TAK: blokada TSMC",
      logic: "JEŚLI dojdzie do blokady Tajwanu → wybucha globalny szok podażowy chipów i elektroniki."
    },
    {
      source: "gate_fed",
      target: "dodruk_usd",
      kind: "branch",
      condition: "RATUNEK: QE / YCC i inflacja",
      label: "RATUNEK: QE, inflacja",
      logic: "JEŚLI Fed ulegnie presji długu i kryzysu kredytowego → uruchamia skup obligacji i represję finansową (Faza II: słabszy USD)."
    },
    {
      source: "gate_fed",
      target: "recesja_oczyszczenie",
      kind: "branch",
      condition: "RECESJA: obrona dolara",
      label: "RECESJA: delewarowanie",
      logic: "JEŚLI wysoka inflacja lub niezależność Fed zablokują QE → gospodarka przechodzi bolesną recesję i delewarowanie (jak w 1980–82)."
    },

    {
      source: "gate_chiny",
      target: "nadwyzka_chin",
      kind: "branch",
      condition: "EKSPORT: zalew rynków świata",
      label: "EKSPORT: zalew rynków",
      logic: "JEŚLI rynki zostaną otwarte, a popyt w kraju słaby → nadmiar płynie na eksport po każdej cenie."
    },
    {
      source: "gate_chiny",
      target: "twarde_ladowanie_chin",
      kind: "branch",
      condition: "ZAMKNIĘCIE: rynki się zamykają",
      label: "ZAMKNIĘCIE: twarde lądowanie",
      logic: "JEŚLI USA, UE i inni naraz zamkną rynki → eksport przestaje ratować wzrost i Chiny twardo lądują."
    },
    {
      source: "gate_chiny",
      target: "konsumpcja_chin",
      kind: "branch",
      condition: "KONSUMPCJA: reformy popytu",
      label: "KONSUMPCJA: reforma popytu",
      logic: "JEŚLI Pekin przeprowadzi reformy socjalne → popyt w kraju wchłania nadmiar produkcji."
    },
    {
      source: "gate_tajwan",
      target: "szara_strefa_tajwan",
      kind: "branch",
      condition: "SZARA STREFA: presja bez blokady",
      label: "SZARA STREFA: incydenty",
      logic: "JEŚLI Pekin zostanie przy presji bez blokady (ćwiczenia, straż przybrzeżna, inspekcje) → dostawy płyną, ale drożej i z rosnącym ryzykiem."
    },
    /* ================= BLOCKS (-1, hamulce T-bar ┤) ================= */
    {
      source: "bariera_energii",
      target: "skok_produktywnosci",
      kind: "blocks",
      strength: "silna",
      label: "korek w prądzie",
      logic: "Brak transformatorów i przyłączy (4–7 lat) bezpośrednio utrudnia szybkie skalowanie AI w firmach."
    },
    {
      source: "pulapka_dlugu",
      target: "ai_splaca_dlug",
      kind: "blocks",
      strength: "silna",
      label: "odsetki ~1,1 bln/rok",
      logic: "Rosnący ciężar odsetek i deficyt 6,2% PKB podnoszą poprzeczkę wzrostu PKB potrzebnego do stabilizacji długu."
    },
    {
      source: "pulapka_dlugu",
      target: "plaska_dekada",
      kind: "blocks",
      strength: "umiarkowana",
      label: "deficyt 6,2% PKB",
      logic: "Nawet spokojny scenariusz środka (wzrost 1–2% bez krachu) jest podkopywany przez deficyt 6,2% PKB i rosnące odsetki USA."
    },
    {
      source: "demografia_klincz",
      target: "ai_splaca_dlug",
      kind: "blocks",
      strength: "umiarkowana",
      label: "ciężar emerytur",
      logic: "Sztywne koszty Medicare/Social Security i słabsza konsumpcja emerytów hamują wyrastanie USA z długu."
    },
    {
      source: "erozja_podatkow_pracy",
      target: "ai_splaca_dlug",
      kind: "blocks",
      strength: "hipoteza",
      label: "słabsze wpływy",
      logic: "Zastępowanie białych kołnierzyków przez AI kurczy wpływy z PIT i składek od płac (~82% wpływów federalnych) i rodzi żądania transferów; do 2031 r. efekt raczej mały."
    },
    {
      source: "szok_chipow",
      target: "plaska_dekada",
      kind: "blocks",
      strength: "silna",
      label: "brak chipów TSMC",
      logic: "Przyjmując, że blokada Tajwanu odetnie ~90% zaawansowanych chipów → dekada bez krachu przestaje być możliwa."
    },
    {
      source: "demografia_klincz",
      target: "recesja_oczyszczenie",
      kind: "blocks",
      strength: "hipoteza",
      label: "sztywny budżet",
      logic: "Przyjmując, że wydatki emerytalne i odsetki zjadają ~75–80% budżetu, a OASI kończy się w 2032 r. → politycznie nie da się przeczekać długiej recesji."
    },

    {
      source: "lepka_inflacja",
      target: "eksport_ue_usa",
      kind: "blocks",
      strength: "umiarkowana",
      label: "mocny dolar",
      logic: "Przyjmując, że jastrzębi Fed utrzyma wysokie stopy → dolar zostaje mocny, a tańsze euro pomaga eksporterom z UE."
    },
    {
      source: "twarde_ladowanie_chin",
      target: "adaptacja_ue",
      kind: "blocks",
      strength: "hipoteza",
      label: "mniej zamówień Chin",
      logic: "Przyjmując, że Chiny twardo lądują → kupują mniej maszyn i aut z Europy, więc przemysłowi UE trudniej zmienić profil."
    },
    {
      source: "nadwyzka_chin",
      target: "lepka_inflacja",
      kind: "blocks",
      strength: "hipoteza",
      label: "tani import",
      logic: "Przyjmując, że Chiny wypychają tanie towary także do USA → ceny dóbr rosną wolniej, co osłabia lepką inflację (o ile cła USA tego kanału nie zamkną)."
    },
    /* ================= FEEDBACK (3 petle ↺+ / ↺-) ================= */
    {
      source: "dodruk_usd",
      target: "pulapka_dlugu",
      kind: "feedback",
      polarity: 1,
      strength: "umiarkowana",
      label: "premia terminowa",
      logic: "Utrwalona inflacja podbija premię terminową na obligacjach USA (bond vigilantes), zwiększając koszt rolowania długu."
    },
    {
      source: "krach_capex",
      target: "luka_roi",
      kind: "feedback",
      polarity: 1,
      strength: "umiarkowana",
      label: "cięcie budżetów IT",
      logic: "Krach giełdowy i kredytowy zmusza korporacje do cięcia budżetów IT, jeszcze bardziej opóźniając przychody z AI."
    },
    {
      source: "krach_capex",
      target: "bariera_energii",
      kind: "feedback",
      polarity: -1,
      strength: "hipoteza",
      label: "zwolnienie kolejek sieci",
      logic: "Anulowanie części projektów hal AI oczyszcza kolejki przyłączeniowe z „fantomowych” zgłoszeń, rozładowując korek sieciowy."
    }
  ]
};
