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
    updated: "2026-12-13",
    activeNodeId: "gate_fed",
    highlights: {
      media: {
        label: "Trending News",
        tag: "TRENDING NEWS (WIKI 7D VS 4 TYG.) · TOP 1: FED / WARSH (3,0×)",
        weights: {
          gate_fed: 1.0,
          nadwyzka_chin: 0.62,
          wojna_open_weight: 0.59,
          lobbing_agi: 0.58,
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
          lobbing_agi: "1,08× · 14,3 tys.",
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
      hover: "Big Tech wydaje ~730–900 mld USD/rok (1,4–2,2% PKB USA) na infrastrukturę AI i chmurę przy 5–6-letniej amortyzacji księgowej.",
      metrics: [
        "CapEx Big Tech USA (2026, gł. AI i chmura): ~730–900 mld USD (~1,4–2,2% PKB USA; szczytowy run-rate ~2,8%)",
        "Amortyzacja księgowa (10-K): Meta 5,5 r., AWS 5 r., MSFT/Google 6 r. vs szacowane 2–3 lata szybkiego starzenia generacji GPU",
        "Cykl NVIDIA: Hopper (2023–24) → Blackwell (2025–26) → Vera Rubin"
      ],
      details: "Skala nakładów Big Tech zbliża się do wielkich fal inwestycyjnych XX w. (choć wciąż poniżej szczytu brytyjskiej gorączki kolejowej z 1847 r. ~6,7% PKB). W przeciwieństwie do stalowych torów, procesory GPU szybko tracą konkurencyjność energetyczną wobec kolejnych generacji, a producenci pamięci (np. Micron) przerzucają moce na HBM z przedpłatami.",
      counterargument: "Starsze klastry (np. A100 po >5 latach i H100) wciąż pracują przy inferencji; dodatkowo własne chipy ASIC/TPU (Google, AWS, Meta) obniżają zależność od drogich GPU NVIDII, a hale i sieci zostają na dekady.",
      sources: [
        { label: "SEC EDGAR – Big Tech 10-K", url: "https://www.sec.gov/edgar/searchedgar/companysearch" },
        { label: "NVIDIA GTC Roadmap", url: "https://www.nvidia.com/gtc/" },
        { label: "Bank for International Settlements (BIS)", url: "https://www.bis.org/" }
      ]
    },
    {
      id: "bariera_energii",
      label: "Bariera sieci i transformatorów",
      domain: "energia",
      role: "fact",
      hover: "Popyt centrów danych ma się podwoić do ~945 TWh w 2030 r., ale w USA na duży transformator czeka się 2,5–3+ lata, a na przyłącze 4–7 lat.",
      metrics: [
        "IEA Energy and AI (Base Case): popyt centrów danych rośnie z ~415 TWh (2024) do ~945 TWh w 2030 r. (~50% przyrostu to AI)",
        "Wood Mackenzie / DOE: czekanie na transformator mocy 100–160+ tyg. (2,5–3+ lata), kolejki przyłączeniowe 4–7 lat",
        "Asymetria: Chiny mają ~60% światowych mocy transformatorów (dostawy 3–18 mies.) i sieci UHV"
      ],
      details: "Zegar krzemu (nowa generacja GPU co 1–2 lata) zderza się z zegarem miedzi i stali. Megaklastry treningowe uciekają na tani gaz (Teksas, Zatoka Perska — co dodatkowo konkuruje o amerykański LNG z Europą), ale w gęstych hubach USA i UE (gdzie kluczowa jest suwerenność danych i przepisy) przesył i transformatory stanowią twarde wąskie gardło.",
      counterargument: "Sieci, transformatory i elektrownie pracują 30–50 lat; ekspansja wydajnych ASIC/TPU, optymalizacja modeli oraz szybkie OZE z magazynami bateryjnymi (BESS) i kapitał Zatoki (ZEA/Arabia Saudyjska) częściowo omijają kolejkę sieciową.",
      sources: [
        { label: "IEA – Energy and AI", url: "https://www.iea.org/reports/energy-and-ai" },
        { label: "U.S. Department of Energy (DOE)", url: "https://www.energy.gov/" }
      ]
    },
    {
      id: "pulapka_dlugu",
      label: "Pułapka odsetek USA i Japonia",
      domain: "dlug",
      role: "fact",
      hover: "Odsetki USA sięgają ~1,05–1,10 bln USD/rok (~20% podatków) przy deficycie 6,2% PKB, a portfel obligacji USA w Japonii skurczył się o ~122 mld USD.",
      metrics: [
        "CBO / Treasury (FY 2026): odsetki netto ~1,05–1,10 bln USD (~3,3% PKB, ~19–20% wpływów); deficyt ~2,0 bln USD (6,2% PKB)",
        "Dług USA (FY 2026): ~32,1 bln USD w rękach publicznych (CBO, ~100,6% PKB); dług brutto >40 bln USD (Treasury, ~120–125% PKB)",
        "U.S. Treasury TIC (2026): wartość rynkowa portfela obligacji USA w Japonii spadła z 1,185 bln (XII'25) / 1,239 bln (II'26) do 1,063 bln (IX'26) — wycena + interwencje"
      ],
      details: "Dług USA rośnie nawet bez recesji. Japonia (nr 1 wierzyciel zagraniczny USA) działa jak podwójny zawór płynności: słaby jen (>160/USD) wymusza interwencje walutowe, a normalizacja stóp Banku Japonii zachęca do repatriacji kapitału i zwijania yen carry trade.",
      counterargument: "Większość długu USA (~76%) trzymają podmioty krajowe i Fed; brak równie płynnej alternatywy dla dolara sprawia, że w pierwszej fazie paniki globalny kapitał wciąż ucieka do amerykańskich obligacji.",
      sources: [
        { label: "Congressional Budget Office (CBO)", url: "https://www.cbo.gov/" },
        { label: "U.S. Treasury TIC Data", url: "https://home.treasury.gov/data/treasury-international-capital-tic-system" }
      ]
    },
    {
      id: "blokada_asml",
      label: "Kontrola chipów i EUV (ASML)",
      domain: "geopolityka",
      role: "fact",
      hover: "Brak maszyn ASML EUV zmusza SMIC do droższej litografii DUV (2–3× dłuższy cykl), ale chiński prototyp EUV (2025) i zmienne zgody USA na H200 podważają trwałość muru.",
      metrics: [
        "SMIC / Huawei Ascend 910C: 7nm na DUV multi-patterning wydłuża czas wafla 2–3× i obniża uzysk",
        "Reuters (XII 2025): chiński prototyp EUV w Shenzhen ukończony na pocz. 2025; komercyjne chipy najwcześniej 2028, bardziej prawdopodobnie ~2030",
        "U.S. BIS (I 2026): zwrot ws. Nvidia H200 na ocenę case-by-case (limit 50% alokacji USA) — kontrola eksportu to zmienna polityka, nie stały mur"
      ],
      details: "Litografia EUV ASML (łańcuch ~5000 dostawców, optyka Zeiss) pozostaje głównym wąskim gardłem Chin w oknie 2026–2029, ale Pekin buduje własne prototypy (Shenzhen EUV, akademicki SSMB-EUV w Xiongan — w odróżnieniu od amerykańskiego projektu Terafab FEL-EUV Muska), a Waszyngton cyklicznie luzuje i zaostrza limity sprzedaży chipów inferencyjnych.",
      counterargument: "Mimo niższego uzysku Huawei i SMIC skalują krajowe wolumeny wspierane przez państwo oraz łączenie chipletów (3D stacking).",
      sources: [
        { label: "RAND – Semiconductor Export Controls", url: "https://www.rand.org/" },
        { label: "U.S. Bureau of Industry and Security (BIS)", url: "https://www.bis.gov/" }
      ]
    },
    {
      id: "demografia_klincz",
      label: "Starzenie i klincz emerytalny USA",
      domain: "demografia",
      role: "fact",
      hover: "Baby Boomers kończą przechodzić na emeryturę do 2031 r., sztywne wydatki + odsetki zjadają ~75–80% budżetu USA, a fundusz OASI kończy się ~2032 r.",
      metrics: [
        "SSA Trustees / CBO: fundusz Social Security (OASI) wyczerpuje się w Q4 2032 (łącznie z DI: 2034)",
        "CBO: wydatki obowiązkowe (Social Security, Medicare) + odsetki sięgają ~75% budżetu i rosną ku ~80%",
        "ONZ / Bruegel / CSIS: równoległe starzenie UE i spadek liczby pracowników w Chinach („starzeją się przed wzbogaceniem”)"
      ],
      details: "Starzenie społeczeństwa jednocześnie spowalnia naturalny popyt konsumpcyjny (emeryci wydają mniej na dobra trwałe i kredyt) oraz usztywnia wydatki państwa. Ponieważ najstarsi wyborcy mają w USA najwyższą frekwencję, żadna z partii nie chce ciąć świadczeń przed wyborami.",
      counterargument: "Historycznie Kongres USA potrafił uchwalić ponadpartyjną reformę emerytalną na krawędzi kryzysu (jak w 1983 r.), a niedobór rąk do pracy przyspiesza automatyzację.",
      sources: [
        { label: "Congressional Budget Office (CBO)", url: "https://www.cbo.gov/" },
        { label: "UN World Population Prospects", url: "https://population.un.org/wpp/" }
      ]
    },
    {
      id: "drogi_prad_ue",
      label: "Drogi prąd i przeregulowanie UE",
      domain: "energia",
      role: "fact",
      hover: "Prąd przemysłowy w UE jest ~2–2,5× droższy niż w USA i ~40–50% droższy niż w Chinach, co wypycha inwestycje przemysłowe z Europy.",
      metrics: [
        "IEA / Raport Draghiego (IX 2024): prąd przemysłowy w UE ~0,18–0,20 EUR/kWh vs ~0,075 EUR/kWh w USA (~2–2,5× drożej) i ~40–50% powyżej Chin",
        "Podwójne kleszcze UE: utrata taniego gazu, wysokie opłaty sieciowe/podatki oraz powolne wdrażanie reform między 27 państwami"
      ],
      details: "Według Raportu Draghiego (IX 2024) i danych IEA Europa płaci strukturalną premię za energię w porównaniu z USA i Chinami. W połączeniu z długimi pozwoleniami wypycha to przemysł energochłonny (chemia, stal) i kapitał poza UE.",
      counterargument: "Rozbudowa tanich OZE, atomu we Francji i deregulacja po szoku konkurencyjności mogą stopniowo zmniejszyć lukę cenową.",
      sources: [
        { label: "IEA – Electricity Market Analysis", url: "https://www.iea.org/" },
        { label: "European Commission – Draghi Report (2024)", url: "https://commission.europa.eu/" }
      ]
    },
    {
      id: "monopol_tsmc",
      label: "Monopol TSMC i wojny celne",
      domain: "geopolityka",
      role: "fact",
      hover: "Tajwańskie TSMC produkuje ~90% najbardziej zaawansowanych chipów AI i pakowania CoWoS; fabryki w Arizonie pokryją do 2030 r. tylko ułamek popytu.",
      metrics: [
        "TSMC (Tajwan, dane BCG/SIA i analizy 2025–26): ~90–95% rynku najbardziej zaawansowanych akceleratorów AI i pakowania CoWoS",
        "Wojny celne USA–Chiny: już dziś podbijają koszty sprzętu, serwerów i dywersyfikacji łańcuchów dostaw"
      ],
      details: "Cały amerykański boom AI wisi na jednym geograficznym punkcie awarii na Tajwanie. Mimo budowy fabryk w Arizonie pełna niezależność sprzętowa USA nie nastąpi przed końcem dekady.",
      counterargument: "Wzajemna zależność („tarcza krzemowa”) oraz ogromny koszt gospodarczy i militarny blokady Tajwanu dla samych Chin nadal silnie odstraszają Pekin.",
      sources: [
        { label: "RAND – Semiconductor Supply Chain", url: "https://www.rand.org/" }
      ]
    },
    {
      id: "surowce_krytyczne",
      label: "Deficyt miedzi i monopol Chin (REE)",
      domain: "energia",
      role: "fact",
      hover: "Nowa kopalnia miedzi powstaje 15–18 lat, a Chiny kontrolują ~91% rafinacji metali ziem rzadkich i aktywne licencje eksportowe.",
      metrics: [
        "S&P Global / IEA: 1 MW hali AI wymaga 27–47 ton miedzi; uruchomienie nowej kopalni trwa średnio 15–18 lat",
        "Chiny kontrolują ~91% rafinacji metali ziem rzadkich (REE) i ~94% produkcji magnesów trwałych",
        "MOFCOM (od IV 2025): obowiązkowe licencje na 7 metali REE i magnesy (45–60+ dni, zakaz dla zbrojeniówki); część zaostrzeń z X 2025 zawieszona czasowo po Pusan"
      ],
      details: "Lustrzany odpowiednik blokady ASML, którym dysponuje Pekin wobec Zachodu. Sztywna podaż miedzi podbija koszty hal i sieci, a chińskie licencje na metale ziem rzadkich i magnesy dławią europejski i amerykański przemysł oraz zbrojeniówkę.",
      counterargument: "Wysokie ceny przyspieszają recykling miedzi (np. niemieckie projekty odzysku z elektrośmieci), zastępowanie miedzi aluminium oraz inwestycje Zachodu i Australii w rafinerie REE — jednak przed 2031 r. nie zastąpią w pełni Chin.",
      sources: [
        { label: "IEA – Global Critical Minerals Outlook", url: "https://www.iea.org/topics/critical-minerals" }
      ]
    },
    {
      id: "nadwyzka_chin",
      label: "Deflacja Chin i eksport nadwyżek",
      domain: "geopolityka",
      role: "fact",
      hover: "Kryzys nieruchomości i słaby popyt wewnętrzny zmuszają Pekin do zalewania świata subsydiowanym eksportem (EV, stal, OZE).",
      metrics: [
        "Eurasia Group / WEF 2026: wewnętrzna deflacja i dług samorządów (LGFV) napędzają chiński dumping przemysłowy",
        "Uderzenie w UE: tanie chińskie EV, maszyny, stal i panele PV wypierają europejską produkcję na jej własnym rynku"
      ],
      details: "Słabość europejskiego przemysłu nie wynika wyłącznie z drogiego prądu — to uderzenie dwóch młotów: wysokich kosztów w UE oraz subsydiowanej nadwyżki eksportowej z borykających się z deflacją Chin.",
      counterargument: "Cła antydumpingowe UE i USA oraz ewentualny silny pakiet stymulacji konsumpcji wewnętrznej w Chinach mogą ograniczyć falę eksportu.",
      sources: [
        { label: "IMF – World Economic Outlook", url: "https://www.imf.org/en/Publications/WEO" }
      ]
    },
    {
      id: "zbrojenia_ue",
      label: "Fiskalny zwrot zbrojeniowy UE",
      domain: "polityka",
      role: "fact",
      hover: "Niemcy poluzowały hamulec długu (500 mld EUR funduszu), NATO przyjęło cel 5% PKB, a UE uruchomiła 150 mld EUR pożyczek SAFE.",
      metrics: [
        "Niemcy (III 2025): wydatki obronne >1% PKB wyłączone z hamulca długu + 500 mld EUR funduszu infrastrukturalnego na 12 lat",
        "Szczyt NATO w Hadze (VI 2025): cel 5% PKB do 2035 r. (3,5% rdzeń wojskowy + 1,5% infrastruktura i bezpieczeństwo)",
        "UE SAFE (V 2025): 150 mld EUR unijnych pożyczek na wspólne zakupy zbrojeniowe (EDTIB)"
      ],
      details: "Szok bezpieczeństwa przełamał wieloletni paraliż fiskalny Europy. Setki miliardów euro kierowane w przemysł obronny, sieci i infrastrukturę krytyczną stanowią realny kontrimpuls popytowy wobec deindustrializacji UE.",
      counterargument: "Fragmentacja długu strefy euro (wysokie spready Francji i Włoch) oraz wąskie gardła surowcowe (REE) mogą spowolnić realną absorpcję tych środków.",
      sources: [
        { label: "Bruegel – European Fiscal & Defense Analysis", url: "https://www.bruegel.org/" },
        { label: "European Commission – SAFE Instrument", url: "https://commission.europa.eu/" }
      ]
    },

    /* ================= MECHANIZMY (role: "mechanism", jednokierunkowe) ================= */
    {
      id: "protesty_nimby",
      label: "Protesty NIMBY blokują hale",
      domain: "polityka",
      role: "mechanism",
      hover: "Wyższe rachunki za prąd, pobór wody i hałas wywołują lokalne blokady pozwoleń na hale i przesył w USA i UE.",
      metrics: [
        "Zjawisko rosnące w 2025–2026 w gęstych hubach USA i UE (szczegółowe statystyki blokad do weryfikacji)"
      ],
      details: "Mieszkańcy gęstych regionów USA i Europy coraz częściej blokują pozwolenia na nowe centra danych, stacje transformatorowe i linie przesyłowe, wydłużając harmonogramy i podnosząc koszty budowy.",
      counterargument: "Samorządy w biedniejszych regionach wciąż chętnie przyjmują hale dla podatków, a rządy centralne mogą wprowadzać specustawy.",
      sources: [
        { label: "IEA – Energy and AI (Grid & Siting)", url: "https://www.iea.org/reports/energy-and-ai" }
      ]
    },
    {
      id: "lobbing_agi",
      label: "Lobbing lękiem AGI o licencje",
      domain: "polityka",
      role: "mechanism",
      hover: "Część laboratoriów podkręca wizję ryzyka AGI, próbując wywalczyć progi licencyjne przeciw open-source (choć kurs USA 2025–26 jest deregulacyjny).",
      metrics: [
        "Anthropic RSP: raporty ryzyka co 3–6 mies., okna chłodzenia — w kontrze do deregulacyjnego AI Action Plan w USA (2025–26)"
      ],
      details: "W dylemacie więźnia liderzy próbują zastąpić samodzielne zwalnianie zewnętrznymi progami bezpieczeństwa. Na dziś jest to najsłabszy wektor na mapie, bo administracja USA i część UE w 2025–2026 skłaniają się ku deregulacji w imię wyścigu z Chinami.",
      counterargument: "Bez głośnego incydentu bezpieczeństwa lub fali zwolnień białych kołnierzyków Waszyngton nie wprowadzi realnego hamulca na własnych liderów AI.",
      sources: [
        { label: "Anthropic Responsible Scaling Policy", url: "https://www.anthropic.com/responsible-scaling-policy" }
      ]
    },
    {
      id: "skok_produktywnosci",
      label: "Skok produktywności w firmach",
      domain: "rynek",
      role: "mechanism",
      hover: "Masowa adopcja AI (wspierana tanim open-weight i ciągłością dostaw chipów) podnosi efektywność usług, kodu i przemysłu.",
      metrics: [
        "Warunek krytyczny: szeroka adopcja w korporacjach i administracji przed końcem dekady"
      ],
      details: "Gdy firmy realnie oszczędzają czas i automatyzują procesy, rośnie PKB i zwrot z infrastruktury AI. Paradoksalnie tanie modele open-weight — bolesne dla marż laboratoriów — przyspieszają wdrożenia w 95% pozostałych firm.",
      counterargument: "Historycznie (paradoks Solowa: elektryczność, komputery) między przełomem technologicznym a szerokim skokiem PKB mijało 8–12 lat.",
      sources: [
        { label: "IMF – AI and Productivity Analysis", url: "https://www.imf.org/en/Topics/Artificial-Intelligence" },
        { label: "NBER – Economics of AI", url: "https://www.nber.org/" }
      ]
    },
    {
      id: "erozja_podatkow_pracy",
      label: "Paradoks podatkowy pracy (PIT)",
      domain: "dlug",
      role: "mechanism",
      hover: "Ok. 80% wpływów USA pochodzi z opodatkowania pracy (PIT/payroll), a CIT to ~10% — zastępowanie białych kołnierzyków przez AI kurczy bazę podatkową.",
      metrics: [
        "CBO: ~80% federalnych wpływów podatkowych USA pochodzi z PIT i składek od płac (payroll tax), a CIT to ok. 10%"
      ],
      details: "Nawet wysoki skok produktywności firm nie spłaca automatycznie długu USA, jeśli zyski trafiają głównie do marż kapitałowych przy redukcji etatów biurowych i wzroście presji populistycznej na transfery socjalne.",
      counterargument: "Reforma opodatkowania zysków kapitałowych, wyższe wpływy z podatków od zysków giełdowych lub tworzenie nowych dobrze płatnych zawodów mogą częściowo zrekompensować ubytek PIT.",
      sources: [
        { label: "Congressional Budget Office (CBO)", url: "https://www.cbo.gov/" }
      ]
    },
    {
      id: "luka_roi",
      label: "Luka ROI i drogie hale",
      domain: "rynek",
      role: "mechanism",
      hover: "Drogie obejścia sieci, miedź, blokady NIMBY i wojna cenowa API nie pokrywają szybkiej amortyzacji kupionych GPU.",
      metrics: [
        "Amortyzacja księgowa: 5–6 lat vs szybkie starzenie sprzętu i presja cenowa modeli open-weight"
      ],
      details: "Gdy klastry Blackwell generują miliardowe odpisy, a przyłącza, własny gaz, miedź i lokalne protesty podbijają koszty budowy, marże czystych laboratoriów AI pękają.",
      counterargument: "Chmury (AWS, Azure, GCP) zarabiają na rosnącym wolumenie zapytań agentowych (paradoks Jevonsa), a po oczyszczeniu fizyczne hale zostają za ułamek ceny.",
      sources: [
        { label: "SEC EDGAR – Big Tech 10-K Filings", url: "https://www.sec.gov/edgar/searchedgar/companysearch" },
        { label: "BIS – AI and Financial Stability", url: "https://www.bis.org/" }
      ]
    },
    {
      id: "kredyt_prywatny",
      label: "Dźwignia private credit i SPV",
      domain: "dlug",
      role: "mechanism",
      hover: "Ponad 120 mld USD hal AI sfinansowano przez pozabilansowe SPV i fundusze private credit (~34% globalnych umów), zamieniając korektę akcji w ryzyko kredytowe.",
      metrics: [
        "OECD / FSB (2025–2026): transakcje AI sięgnęły ~34% globalnego rynku private credit; >120 mld USD w pozabilansowych SPV",
        "Wzorzec: Meta–Blue Owl Hyperion (27–30 mld USD, X 2025), pakiety Oracle i CoreWeave finansowane przez PIMCO, BlackRock, Apollo"
      ],
      details: "Przerzucenie CapEx z gotówki Big Tech do lewarowanych SPV i niepłynnych funduszy niebankowych (NBFI) sprawiło, że infrastruktura AI stała się silnie wrażliwa na stopy procentowe i margin calle — dokładnie jak ostrzegają IMF GFSR i BIS.",
      counterargument: "Główni najemcy (Meta, Microsoft, Oracle) wciąż mają silne bilanse i długoterminowe umowy najmu, co ogranicza natychmiastowe bankructwa SPV.",
      sources: [
        { label: "IMF – Global Financial Stability Report", url: "https://www.imf.org/en/Publications/GFSR" },
        { label: "Bank for International Settlements (BIS)", url: "https://www.bis.org/" }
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
        { label: "Bank for International Settlements (BIS)", url: "https://www.bis.org/" },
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
        { label: "OpenRouter – LLM Market Data", url: "https://openrouter.ai/" }
      ]
    },
    {
      id: "ucieczka_kapitalu_ue",
      label: "Ucieczka kapitału i fabryk z UE",
      domain: "rynek",
      role: "mechanism",
      hover: "Przemysł energochłonny ucieka z drogiej Europy do USA i Azji, a prostsze podwykonawstwo dla Niemiec przesuwa się z Polski dalej (np. do Turcji).",
      metrics: [
        "Przenoszenie CapEx przemysłowego (chemia, stal) z UE w stronę USA (tańszy prąd) i Azji; kompresja marż europejskich poddostawców"
      ],
      details: "Wysokie ceny prądu w UE (dodatkowo podbijane konkurencją amerykańskich centrów AI o amerykański LNG) oraz wolne regulacje wypychają nowe inwestycje przemysłowe poza Europę, ściskając marże firm w Europie Środkowej.",
      counterargument: "W razie dużego kryzysu w USA lub silnego zwrotu politycznego w UE część kapitału wraca do strefy euro (jak w epizodach „Sell America” w 2025 r.).",
      sources: [
        { label: "European Commission – Draghi Report (2024)", url: "https://commission.europa.eu/" }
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
        { label: "RAND – Taiwan & Semiconductor Risk", url: "https://www.rand.org/" }
      ]
    },

    /* ================= BRAMKI WARUNKOWE (role: "gate", romb „JESLI”) ================= */
    {
      id: "gate_roi",
      label: "Czy ROI wyprzedzi amortyzację?",
      domain: "rynek",
      role: "gate",
      hover: "Główny zakład 2026–2029: czy przychody z AI pokryją CapEx, dadzą płaską dekadę bez krachu, czy wywołają falę odpisów?",
      metrics: [
        "3 możliwe ścieżki zamiast fałszywej binarki: szybki zwrot / płaska dekada (muddle-through) / luka ROI i krach"
      ],
      details: "Z tego samego faktu gigantycznego CapEx mogą wyniknąć trzy różne reżimy: skok produktywności, wieloletnia stagnacja stóp zwrotu (ROI ≈ koszt kapitału) albo ostre załamanie nakładów.",
      counterargument: "Możliwa jest też sekwencja w czasie: najpierw korekta inwestorów CapEx (2027–2029), a potem boom adopcji na tanich, odpisanych halach (2029+).",
      sources: [
        { label: "IMF – AI and Productivity Analysis", url: "https://www.imf.org/en/Topics/Artificial-Intelligence" }
      ]
    },
    {
      id: "gate_chiny",
      label: "Czy USA utrzymają kontrolę chipów?",
      domain: "geopolityka",
      role: "gate",
      hover: "Czy sankcje EUV i kontrola eksportu spowolnią Chiny w modelach frontier 2027–2029, czy chińskie open-weight i obejścia (H200/prototyp EUV) zniwelują mur?",
      metrics: [
        "Rozstrzygnięcie 2026–2029: twarda polityka kontroli USA vs nieszczelność (H200) i komodytyzacja modeli frontier"
      ],
      details: "Ponieważ pierwsza fala cięć cen API przez open-weight już zaszła w 2025–2026, właściwym pytaniem na 2027–2029 jest to, czy Waszyngton utrzyma realną przewagę sprzętową na kolejnej generacji modeli i agentów.",
      counterargument: "Wewnętrzna deflacja i kryzys nieruchomości w Chinach mogą ograniczyć budżety Pekinu na subsydia AI niezależnie od polityki USA.",
      sources: [
        { label: "RAND – Semiconductor Export Controls", url: "https://www.rand.org/" }
      ]
    },
    {
      id: "gate_tajwan",
      label: "Czy dojdzie do blokady Tajwanu?",
      domain: "geopolityka",
      role: "gate",
      hover: "Czy cieśnina tajwańska utrzyma ciągłość dostaw (nawet przy szarej strefie), czy dojdzie do blokady odcinającej 90% chipów?",
      metrics: [
        "Horyzont największego napięcia (analizy obronne USA): 2027–2030"
      ],
      details: "Ciągłość dostaw z TSMC jest warunkiem koniecznym skalowania AI (nie przyczyną spowolnienia). Blokada lub ostra kwarantanna natychmiast uruchamia globalny szok podażowy i inflacyjny.",
      counterargument: "Najbardziej prawdopodobny wariant pośredni to przewlekła szara strefa (cła, wyższe ubezpieczenia morskie, incydenty bez pełnej blokady).",
      sources: [
        { label: "RAND – Taiwan & Semiconductor Risk", url: "https://www.rand.org/" }
      ]
    },
    {
      id: "gate_fed",
      label: "Recesja czy ratunek Fed?",
      domain: "dlug",
      role: "gate",
      hover: "W razie krachu CapEx i kredytu: czy Fed wybierze obronę dolara (twarda recesja jak w 2000 r.), czy ratunek rynku (QE / YCC i inflacja)?",
      metrics: [
        "Dylemat mandatu Fed: wysoka inflacja i niezależność banku centralnego vs presja polityczna i ryzyko kryzysu długu"
      ],
      details: "Krach na giełdzie sam w sobie nie wymusza automatycznie dodruku (w 2000 r. Fed pozwolił na oczyszczenie). Decyzja zależy od tego, czy krach przerodzi się w kryzys płynności obligacji skarbowych i masowe bezrobocie.",
      counterargument: "W praktyce często występuje sekwencja: najpierw krótki szok deflacyjny (silny USD), a po kilku miesiącach zwrot Fed w stronę łagodzenia.",
      sources: [
        { label: "Bank for International Settlements (BIS)", url: "https://www.bis.org/" }
      ]
    },

    /* ================= SCENARIUSZE KONCOWE (role: "outcome", 6 wynikow) ================= */
    {
      id: "spowolnienie",
      label: "Kontrolowane spowolnienie wyścigu",
      domain: "geopolityka",
      role: "outcome",
      horizon: "~2029",
      prob: null,
      signalNote: "brak wskaźników makro w FRED (zależy od sieci i kontroli chipów)",
      consequences: [
        "Dłuższy cykl życia GPU",
        "Stabilne marże gigantów AI",
        "Wolniejszy wzrost bez krachu"
      ],
      hover: "Fizyczny limit sieci w USA połączony ze skuteczną barierą chipową wobec Chin i ewentualnymi limitami tempa chroni przed krachem.",
      metrics: [
        "Wymaga jednoczesnego hamowania po stronie USA (sieci/regulacje) i Chin (skuteczna kontrola chipów)"
      ],
      details: "Scenariusz miękkiego lądowania: ograniczenia mocy energetycznych i utrzymana bariera sprzętowa wobec Chin pozwalają rozciągnąć nakłady w czasie i uniknąć nagłego załamania marż.",
      counterargument: "Deregulacyjny kurs USA (2025–2026) i tanie modele open-weight mocno utrudniają zsynchronizowane spowolnienie obu stron.",
      sources: [
        { label: "Anthropic RSP", url: "https://www.anthropic.com/responsible-scaling-policy" }
      ]
    },
    {
      id: "ai_splaca_dlug",
      label: "AI stabilizuje dług USA",
      domain: "rynek",
      role: "outcome",
      horizon: "~2031",
      prob: 0.33,
      signalNote: "1/3 sygnały FRED (produktywność 2,4%, PKB kw/kw 4,3%, 10y 4,93%)",
      consequences: [
        "Skok produktywności i PKB",
        "Wyhamowanie wzrostu długu/PKB",
        "Przewaga USA i silny dolar"
      ],
      hover: "Realny skok produktywności (wsparty ciągłością dostaw chipów i tanim open-weight) pozwala USA ustabilizować trajektorię długu.",
      metrics: [
        "Realna skala do 2031: nawet +0,5 pp produktywności/rok nie spłaci >40 bln USD, ale może zatrzymać wzrost relacji dług/PKB"
      ],
      details: "Optymistyczny scenariusz: szeroka adopcja AI w firmach i administracji podnosi realny wzrost PKB wystarczająco szybko, by ustabilizować finanse publiczne USA bez kryzysu zadłużenia.",
      counterargument: "Na drodze stoi aż 6 hamulców: korek w sieciach, protesty NIMBY, odsetki 1,05–1,10 bln USD, demografia, ryzyko Tajwanu oraz paradoks podatkowy (spadek PIT przy zwolnieniach biurowych).",
      sources: [
        { label: "IMF – Artificial Intelligence & Growth", url: "https://www.imf.org/en/Topics/Artificial-Intelligence" },
        { label: "Congressional Budget Office (CBO)", url: "https://www.cbo.gov/" }
      ]
    },
    {
      id: "plaska_dekada",
      label: "Płaska dekada bez krachu",
      domain: "rynek",
      role: "outcome",
      horizon: "~2031",
      prob: 0.80,
      signalNote: "4/5 sygnały FRED (PKB +2,3%, bezrobocie 4,0%, HY 3,76%, CPI 3,7%)",
      consequences: [
        "Umiarkowany wzrost 1–2%/rok",
        "Niskie stopy zwrotu z CapEx",
        "Powolna erozja bez paniki"
      ],
      hover: "Scenariusz środka (muddle-through): AI daje umiarkowane zyski (ROI ≈ koszt kapitału) — bez krachu jak w 2000 r., ale też bez cudownej spłaty długu.",
      metrics: [
        "Najbardziej prawdopodobny wariant pośredni między boomem a krachem (stopy zwrotu z giełdy bliskie zeru realnie przez lata)"
      ],
      details: "Zamiast spektakularnego załamania albo rewolucji PKB, firmy powoli trawią nakłady na infrastrukturę AI. Dług USA rośnie dalej w umiarkowanym tempie, ale bez ostrego szoku płynnościowego.",
      counterargument: "Przy deficycie ~6,2% PKB i wyczerpaniu funduszu Social Security (~2032) długotrwała stagnacja może ostatecznie i tak wymusić kryzys fiskalny po 2031 r.",
      sources: [
        { label: "IMF – World Economic Outlook", url: "https://www.imf.org/en/Publications/WEO" }
      ]
    },
    {
      id: "recesja_oczyszczenie",
      label: "Twarda recesja i oczyszczenie",
      domain: "rynek",
      role: "outcome",
      horizon: "~2029",
      prob: 0.70,
      signalNote: "3,5/5 sygnały FRED/Kalshi (77% podwyżka Fed, HY +1,06 pkt, USD +5,5%)",
      consequences: [
        "Głęboka korekta S&P 500 i SPV",
        "Obrona dolara kosztem bezrobocia",
        "Tanie hale zostają na kolejną falę"
      ],
      hover: "Fed nie ulega panice (jak w 2000 r.) — pozwala na falę odpisów CapEx i delewarowanie private credit, broniąc wiarygodności dolara.",
      metrics: [
        "Horyzont ~2029: bolesne 2–3 lata oczyszczenia bilansów przy wyższych stopach i silnym dolarze"
      ],
      details: "Jeśli wysoka inflacja lub niezależność Fed zablokują szybkie QE, rynek przechodzi twarde oczyszczenie. Inwestorzy w SPV i akcje AI ponoszą ciężkie straty, ale fizyczne hale i sieci zostają w gospodarce za ułamek ceny.",
      counterargument: "Automatyczne stabilizatory (spadek podatków i wyższe zasiłki w recesji) gwałtownie powiększają deficyt USA, tworząc pętlę powrotną ku pułapce długu.",
      sources: [
        { label: "Bank for International Settlements (BIS)", url: "https://www.bis.org/" }
      ]
    },
    {
      id: "dodruk_usd",
      label: "Dodruk i presja na dolara",
      domain: "dlug",
      role: "outcome",
      horizon: "~2031",
      prob: 0.10,
      signalNote: "0,5/5 sygnały FRED/Kalshi (tylko VIX 26,2; brak QE, 1% szans na obniżkę)",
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
      details: "Przy deficycie 6,2% PKB, sztywnych emeryturach i kryzysie kredytowym Fed uruchamia interwencję na rynku obligacji (QE / kontrola krzywej dochodowości). Politycznie cichy podatek inflacyjny jest łatwiejszy niż cięcie emerytur czy głęboka recesja.",
      counterargument: "Globalny brak równie płynnej alternatywy dla dolara oraz wysoki popyt na amerykańskie bony skarbowe mogą wydłużyć czas, zanim rynek wymusi premię inflacyjną.",
      sources: [
        { label: "Congressional Budget Office (CBO)", url: "https://www.cbo.gov/" },
        { label: "U.S. Treasury TIC Data", url: "https://home.treasury.gov/data/treasury-international-capital-tic-system" }
      ]
    },
    {
      id: "deindustrializacja_ue",
      label: "Deindustrializacja i margines UE",
      domain: "geopolityka",
      role: "outcome",
      horizon: "~2030",
      prob: 1.00,
      signalNote: "3/3 sygnały Eurostat (DE -2,6% r/r, EA20 -0,9%, chemia 78,0)",
      consequences: [
        "Spadek przemysłu ciężkiego w UE",
        "Zależność od AI USA i towarów Chin",
        "Rosnące napięcia polityczne w UE"
      ],
      hover: "Europa w kleszczach drogiego prądu, chińskiej nadwyżki eksportowej i licencji REE traci bazę przemysłową — chyba że zbrojenia odwrócą trend.",
      metrics: [
        "Raport Draghiego (IX 2024): bez obniżki cen prądu i skali inwestycji UE grozi trwała utrata konkurencyjności (oś regionalna — może zajść równolegle ze scenariuszami USA)"
      ],
      details: "Uderzenie dwóch młotów (prąd 2–2,5× droższy niż w USA + subsydiowany eksport z deflacyjnych Chin + licencje REE) wypycha przemysł ciężki i podwykonawstwo poza UE, zamieniając Europę w rynek zbytu.",
      counterargument: "Historyczny zwrot fiskalny (niemiecki fundusz 500 mld EUR, cel NATO 5%, pożyczki SAFE 150 mld EUR) oraz wbudowanie taniego open-weight w europejskie nisze (ASML, automatyka, Airbus) bezpośrednio hamują ten scenariusz.",
      sources: [
        { label: "European Commission – Draghi Report (2024)", url: "https://commission.europa.eu/" },
        { label: "Bruegel – European Competitiveness", url: "https://www.bruegel.org/" }
      ]
    }
  ],
  edges: [
    /* ================= DRIVES (+1) ================= */
    {
      source: "boom_gpu",
      target: "gate_roi",
      kind: "drives",
      label: "fala inwestycji GPU",
      logic: "Gigantyczne nakłady na starzejące się GPU otwierają wyścig o realny zwrot z inwestycji."
    },
    {
      source: "boom_gpu",
      target: "kredyt_prywatny",
      kind: "drives",
      label: "SPV i dług pozabilansowy",
      logic: "Skala CapEx (730–900 mld USD/rok) wypycha finansowanie hal z gotówki Big Tech do pozabilansowych SPV i private credit."
    },
    {
      source: "boom_gpu",
      target: "lobbing_agi",
      kind: "drives",
      label: "narracja ryzyka AGI",
      logic: "Część laboratoriów AI próbuje wykorzystać lęk przed AGI jako argument za licencjami chroniącymi ich pozycję."
    },
    {
      source: "bariera_energii",
      target: "protesty_nimby",
      kind: "drives",
      label: "wyższe rachunki prądu",
      logic: "Obciążenie lokalnych sieci w hubach danych podbija rachunki mieszkańców i wywołuje protesty NIMBY."
    },
    {
      source: "bariera_energii",
      target: "luka_roi",
      kind: "drives",
      label: "droższe obejścia sieci",
      logic: "Brak transformatorów (2,5–3+ lata) zmusza Big Tech do drogiego własnego gazu, co ściska marże hal."
    },
    {
      source: "bariera_energii",
      target: "spowolnienie",
      kind: "drives",
      label: "fizyczny limit mocy",
      logic: "Kolejki przyłączeniowe (4–7 lat) i brak transformatorów naturalnie ograniczają tempo rozbudowy w USA."
    },
    {
      source: "bariera_energii",
      target: "ucieczka_kapitalu_ue",
      kind: "drives",
      label: "konkurencja o LNG",
      logic: "Amerykańskie turbiny gazowe dla hal AI konkurują o ten sam amerykański gaz/LNG co Europa, utrwalając wysokie koszty w UE."
    },
    {
      source: "protesty_nimby",
      target: "luka_roi",
      kind: "drives",
      label: "blokady budów",
      logic: "Lokalny opór blokuje pozwolenia na hale i przesył, opóźniając uruchomienie mocy i zwrot z inwestycji."
    },
    {
      source: "lobbing_agi",
      target: "spowolnienie",
      kind: "drives",
      label: "ewentualna fosa regulacyjna",
      logic: "Gdyby lobbing za licencjami przełamał obecny kurs deregulacyjny USA, giganci zyskaliby regulacyjny hamulec tempa."
    },
    {
      source: "skok_produktywnosci",
      target: "ai_splaca_dlug",
      kind: "drives",
      label: "wyższy PKB i wpływy",
      logic: "Szeroki wzrost produktywności w firmach i administracji podnosi PKB, pomagając wyhamować wzrost długu/PKB."
    },
    {
      source: "skok_produktywnosci",
      target: "erozja_podatkow_pracy",
      kind: "drives",
      label: "automatyzacja biurowa",
      logic: "Szybkie zastępowanie pracy biurowej przez AI przesuwa dochód z płac (wysoki PIT) na zyski kapitałowe (niski CIT)."
    },
    {
      source: "luka_roi",
      target: "kredyt_prywatny",
      kind: "drives",
      label: "stres w SPV hal AI",
      logic: "Opóźnione przychody z hal AI podważają spłacalność lewarowanych SPV i wywołują napięcia w funduszach private credit."
    },
    {
      source: "pulapka_dlugu",
      target: "kredyt_prywatny",
      kind: "drives",
      label: "wysokie stopy i koszt długu",
      logic: "Wysokie rentowności obligacji USA i zwijanie carry trade podnoszą koszt finansowania w niepłynnych NBFI."
    },
    {
      source: "kredyt_prywatny",
      target: "krach_capex",
      kind: "drives",
      label: "margin calle i zamrożenie",
      logic: "Zaciśnięcie kredytu w private credit i SPV zamienia korektę wycen Big Tech w systemowy krach CapEx i S&P 500."
    },
    {
      source: "krach_capex",
      target: "gate_fed",
      kind: "drives",
      label: "recesja i spadek podatków",
      logic: "Krach giełdowy i kredytowy uderza w zatrudnienie oraz wpływy podatkowe, stawiając Fed przed wyborem reżimu."
    },
    {
      source: "pulapka_dlugu",
      target: "dodruk_usd",
      kind: "drives",
      label: "kryzys popytu na dług",
      logic: "Przy odsetkach ~1,05–1,10 bln USD i słabnącym popycie zagranicznym Fed staje pod presją stabilizacji rynku obligacji skupem."
    },
    {
      source: "demografia_klincz",
      target: "dodruk_usd",
      kind: "drives",
      label: "sztywny deficyt 75–80%",
      logic: "Brak przestrzeni do cięć w budżecie USA i polityczny klincz wyborczy faworyzują cichy podatek inflacyjny."
    },
    {
      source: "blokada_asml",
      target: "gate_chiny",
      kind: "drives",
      label: "wyścig sankcji i obejść",
      logic: "Konfrontacja między ograniczeniami EUV/H200 a chińskimi prototypami i algorytmami otwiera kluczową bramkę 2027–2029."
    },
    {
      source: "wojna_open_weight",
      target: "luka_roi",
      kind: "drives",
      label: "kompresja marż API",
      logic: "Darmowe wagi (DeepSeek/Qwen) i cięcia cen API o 50–80% podcinają marże zamkniętych laboratoriów AI w USA."
    },
    {
      source: "wojna_open_weight",
      target: "skok_produktywnosci",
      kind: "drives",
      label: "tanie AI dla 95% firm",
      logic: "Spadek ceny inteligencji do poziomu towaru obniża barierę wdrożeń i przyspiesza realną produktywność w gospodarce poza Big Tech."
    },
    {
      source: "drogi_prad_ue",
      target: "ucieczka_kapitalu_ue",
      kind: "drives",
      label: "prąd 2–2,5× droższy niż USA",
      logic: "Wysokie ceny energii i regulacje wypychają przemysł energochłonny i podwykonawstwo z Europy do USA, Turcji i Azji."
    },
    {
      source: "ucieczka_kapitalu_ue",
      target: "deindustrializacja_ue",
      kind: "drives",
      label: "odpływ fabryk i CapEx",
      logic: "Trwały odpływ inwestycji przemysłowych kurczy bazę produkcyjną UE i uzależnia Europę od USA i Chin."
    },
    {
      source: "nadwyzka_chin",
      target: "deindustrializacja_ue",
      kind: "drives",
      label: "dumping EV, stali i OZE",
      logic: "Subsydiowany eksport nadwyżek z borykających się z deflacją Chin dobija marże europejskich fabryk."
    },
    {
      source: "monopol_tsmc",
      target: "gate_tajwan",
      kind: "drives",
      label: "90% chipów na 1 wyspie",
      logic: "Koncentracja niemal całej produkcji topowych chipów AI w TSMC czyni cieśninę tajwańską pojedynczym punktem awarii."
    },
    {
      source: "szok_chipow",
      target: "krach_capex",
      kind: "drives",
      label: "odcięcie dostaw GPU",
      logic: "Zatrzymanie dostaw z TSMC natychmiast zamraża budowę hal AI w USA i wywołuje panikę giełdową."
    },
    {
      source: "szok_chipow",
      target: "dodruk_usd",
      kind: "drives",
      label: "szok inflacyjny i zbrojenia",
      logic: "Kryzys podażowy elektroniki oraz gwałtowny wzrost wydatków obronnych USA wymuszają finansowanie długiem i dodrukiem."
    },
    {
      source: "szok_chipow",
      target: "deindustrializacja_ue",
      kind: "drives",
      label: "paraliż elektroniki w UE",
      logic: "Odcięcie półprzewodników z Tajwanu natychmiast zatrzymuje europejskie fabryki aut, maszyn i elektroniki."
    },
    {
      source: "surowce_krytyczne",
      target: "luka_roi",
      kind: "drives",
      label: "droższa miedź i sprzęt",
      logic: "Sztywna podaż miedzi (27–47 t/MW, 15–18 lat na kopalnię) podbija koszty budowy hal AI i sieci."
    },
    {
      source: "surowce_krytyczne",
      target: "deindustrializacja_ue",
      kind: "drives",
      label: "licencje REE dławią fabryki",
      logic: "Chińskie licencje na metale ziem rzadkich i magnesy (91–94% rynku) podbijają koszty i hamują europejski przemysł."
    },

    /* ================= BRANCH (z 4 bramek warunkowych) ================= */
    {
      source: "gate_roi",
      target: "skok_produktywnosci",
      kind: "branch",
      condition: "TAK: szybka adopcja",
      label: "TAK: ROI się spina",
      logic: "JEŚLI firmy masowo zapłacą za AI szybciej, niż starzeją się GPU → następuje realny skok produktywności."
    },
    {
      source: "gate_roi",
      target: "plaska_dekada",
      kind: "branch",
      condition: "CZĘŚCIOWO: ROI ≈ koszt kapitału",
      label: "CZĘŚCIOWO: płaska dekada",
      logic: "JEŚLI AI daje umiarkowany wzrost 1–2%/rok bez przełomu i bez paniki → rynek grzęźnie w płaskiej dekadzie (muddle-through)."
    },
    {
      source: "gate_roi",
      target: "luka_roi",
      kind: "branch",
      condition: "NIE: przychody opóźnione",
      label: "NIE: luka przychodów",
      logic: "JEŚLI adopcja zajmie 8–12 lat (paradoks Solowa) → narasta luka między CapEx a przychodami."
    },
    {
      source: "gate_chiny",
      target: "spowolnienie",
      kind: "branch",
      condition: "TAK: skuteczna blokada EUV",
      label: "TAK: blokada działa",
      logic: "JEŚLI USA utrzymają szczelną przewagę sprzętową nad Chinami w 2027–2029 → możliwy jest scenariusz kontrolowanego spowolnienia."
    },
    {
      source: "gate_chiny",
      target: "wojna_open_weight",
      kind: "branch",
      condition: "NIE: open-weight / obejścia",
      label: "NIE: nieszczelny mur",
      logic: "JEŚLI Chiny utrzymają dystans algorytmami, open-weight i obejściami (H200/EUV) → trwa globalna wojna cenowa."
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
      label: "RATUNEK: QE i inflacja",
      logic: "JEŚLI Fed ulegnie presji długu i kryzysu kredytowego → uruchamia skup obligacji i represję finansową (Faza II: słabszy USD)."
    },
    {
      source: "gate_fed",
      target: "recesja_oczyszczenie",
      kind: "branch",
      condition: "RECESJA: obrona dolara",
      label: "RECESJA: twarde oczyszczenie",
      logic: "JEŚLI wysoka inflacja lub niezależność Fed zablokują QE → gospodarka przechodzi bolesną recesję i delewarowanie (jak w 2000 r.)."
    },

    /* ================= BLOCKS (-1, hamulce T-bar ┤) ================= */
    {
      source: "bariera_energii",
      target: "skok_produktywnosci",
      kind: "blocks",
      label: "korek w prądzie",
      logic: "Brak transformatorów i przyłączy (4–7 lat) bezpośrednio utrudnia szybkie skalowanie AI w firmach."
    },
    {
      source: "protesty_nimby",
      target: "skok_produktywnosci",
      kind: "blocks",
      label: "blokady lokalne",
      logic: "Lokalne protesty opóźniają budowę hal i sieci, hamując szybki zwrot z inwestycji."
    },
    {
      source: "pulapka_dlugu",
      target: "ai_splaca_dlug",
      kind: "blocks",
      label: "odsetki ~1,1 bln/rok",
      logic: "Rosnący ciężar odsetek i deficyt 6,2% PKB podnoszą poprzeczkę wzrostu PKB potrzebnego do stabilizacji długu."
    },
    {
      source: "pulapka_dlugu",
      target: "plaska_dekada",
      kind: "blocks",
      label: "deficyt 6,2% PKB",
      logic: "Nawet spokojny scenariusz środka (wzrost 1–2% bez krachu) jest podkopywany przez deficyt 6,2% PKB i rosnące odsetki USA."
    },
    {
      source: "demografia_klincz",
      target: "ai_splaca_dlug",
      kind: "blocks",
      label: "ciężar emerytur i popytu",
      logic: "Sztywne koszty Medicare/Social Security i słabsza konsumpcja emerytów hamują wyrastanie USA z długu."
    },
    {
      source: "erozja_podatkow_pracy",
      target: "ai_splaca_dlug",
      kind: "blocks",
      label: "spadek PIT i populizm",
      logic: "Zastępowanie białych kołnierzyków przez AI kurczy wpływy z podatków od pracy (~80% budżetu USA) i rodzi żądania transferów."
    },
    {
      source: "szok_chipow",
      target: "ai_splaca_dlug",
      kind: "blocks",
      label: "brak chipów TSMC",
      logic: "Odcięcie dostaw z Tajwanu uniemożliwia skalowanie AI i przekreśla scenariusz stabilizacji długu."
    },
    {
      source: "wojna_open_weight",
      target: "spowolnienie",
      kind: "blocks",
      label: "Chiny nie zwalniają",
      logic: "Tanie modele open-weight nie pozwalają USA wcisnąć hamulca tempa bez oddania globalnego standardu."
    },
    {
      source: "zbrojenia_ue",
      target: "deindustrializacja_ue",
      kind: "blocks",
      label: "impuls zbrojeniowy 650+ mld",
      logic: "Niemiecki fundusz 500 mld EUR, cel NATO 5% i pożyczki SAFE 150 mld EUR tworzą potężny popyt podtrzymujący europejski przemysł ciężki."
    },

    /* ================= FEEDBACK (5 petli ↺+ / ↺-) ================= */
    {
      source: "dodruk_usd",
      target: "luka_roi",
      kind: "feedback",
      polarity: 1,
      label: "inflacja kosztów",
      logic: "Dodruk i represja finansowa podbijają inflację energii, materiałów i pracy, pogłębiając lukę ROI."
    },
    {
      source: "dodruk_usd",
      target: "pulapka_dlugu",
      kind: "feedback",
      polarity: 1,
      label: "premia terminowa",
      logic: "Utrwalona inflacja podbija premię terminową na obligacjach USA (bond vigilantes), zwiększając koszt rolowania długu."
    },
    {
      source: "krach_capex",
      target: "luka_roi",
      kind: "feedback",
      polarity: 1,
      label: "cięcie budżetów IT",
      logic: "Krach giełdowy i kredytowy zmusza korporacje do cięcia budżetów IT, jeszcze bardziej opóźniając przychody z AI."
    },
    {
      source: "krach_capex",
      target: "bariera_energii",
      kind: "feedback",
      polarity: -1,
      label: "zwolnienie kolejek sieci",
      logic: "Anulowanie części projektów hal AI oczyszcza kolejki przyłączeniowe z „fantomowych” zgłoszeń, rozładowując korek sieciowy."
    },
    {
      source: "recesja_oczyszczenie",
      target: "pulapka_dlugu",
      kind: "feedback",
      polarity: 1,
      label: "spadek podatków w recesji",
      logic: "Twarda recesja obniża wpływy podatkowe i uruchamia zasiłki, ponownie powiększając deficyt budżetowy USA."
    }
  ]
};
