// NARZEDZIE: mapa_makro_dane
// PROGRAM:   Przegladarka (index.html + D3.js SVG)
// CO ROBI:   Jedno zrodlo prawdy dla Znakowanego Warunkowego Grafu Przyczynowego (2026-2031)
// URUCHOM:   Otworz dwuklikiem C:\Projekty\mapa-makro-2031\03_skrypty\index.html
// ZALEZY:    index.html, validate.js
// REJESTR:   C:\Projekty\mapa-makro-2031\MAPA.md

window.MAP_DATA = {
  meta: {
    title: "Mapa Makro 2026–2031",
    subtitle: "Znakowany graf przyczynowo-skutkowy",
    updated: "2026-12-13",
    activeNodeId: "spowolnienie"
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
    /* --- FAKTY (role: "fact", lewa kolumna — zweryfikowane dzis) --- */
    {
      id: "boom_gpu",
      label: "Boom CapEx na starzejące GPU",
      domain: "ai",
      role: "fact",
      hover: "USA wydają 3–4% PKB/rok na infrastrukturę AI, ale chipy starzeją się w 2–3 lata przy 5–6-letniej amortyzacji.",
      metrics: [
        "Nakłady AI w USA: ~3,2–4% PKB/rok (~900 mld–1,2 bln USD)",
        "Amortyzacja księgowa Big Tech: 5–6 lat vs ekonomiczna: 2–3 lata",
        "Cykl NVIDIA: Hopper (2023–24) → Blackwell (2025–26) → Vera Rubin"
      ],
      details: "Skala nakładów na centra danych AI w USA przewyższa tempo brytyjskiej gorączki kolejowej z lat 40. XIX w. W przeciwieństwie do stalowych torów (50–100 lat), najdroższy składnik centrów danych (procesory GPU) traci konkurencyjność energetyczną w kilka lat. Producenci pamięci (np. Micron) tną linie konsumenckie i przerzucają moce na HBM z przedpłatami, bojąc się cyklicznego krachu.",
      counterargument: "Starsze klastry (np. H100) nie trafiają na złom — są przesuwane z treningu do bieżącej obsługi użytkowników (inferencji), a hale, transformatory i sieci energetyczne zostają na dekady.",
      sources: [
        { label: "NVIDIA GTC Roadmap", url: "https://www.nvidia.com/gtc/" },
        { label: "Bank for International Settlements (BIS)", url: "https://www.bis.org/" }
      ]
    },
    {
      id: "bariera_energii",
      label: "Bariera sieci i transformatorów",
      domain: "energia",
      role: "fact",
      hover: "Trening można wywieźć na tani gaz, ale inferencja musi stać blisko miast — gdzie przesył i transformatory mają 3–7 lat korka.",
      metrics: [
        "IEA: popyt centrów danych ma się podwoić do ~950–1000 TWh w 2030 r. (~75% przyrostu to AI)",
        "USA (Wood Mackenzie / DOE): czekanie na duży transformator mocy 2,5–3+ lata (128–160+ tyg.), przyłącza 4–7 lat",
        "Asymetria: Chiny kontrolują ~60% światowej produkcji transformatorów (dostawy 3–18 mies.) i budują sieci UHV"
      ],
      details: "Zegar krzemu (nowa generacja GPU co 1–2 lata) zderza się z zegarem miedzi i stali. Megaklastry do treningu da się wywieźć na odludzie (Teksas, Zatoka Perska), ale bieżąca obsługa użytkowników (inferencja) wymaga niskiej latencji i suwerenności danych — musi stać blisko Doliny Krzemowej, Wschodniego Wybrzeża USA czy gęstych hubów Europy. Ponieważ w centrum miasta nie da się postawić nowego reaktora ani 500 MW turbin gazowych, jedynym mostem są linie przesyłowe i transformatory wysokiego napięcia — najbardziej zakorkowane ogniwo na Zachodzie.",
      counterargument: "W przeciwieństwie do starzejących się GPU (2–3 lata), sieci, transformatory i elektrownie pracują przez 30–50 lat; skok wydajności energetycznej nowych chipów i mniejszych modeli może też zmniejszyć zapotrzebowanie na waty na zapytanie.",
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
      hover: "Odsetki USA zjadają ~20% podatków (1,14 bln USD/rok), a Japonia sprzedała >120 mld USD obligacji USA w 2026 r.",
      metrics: [
        "CBO (FY 2026): odsetki netto od długu USA ~1,14 bln USD (3,3% PKB — rekord powojenny; ~20% wpływów podatkowych)",
        "CBO (FY 2026): deficyt ~2,0 bln USD (~6,2% PKB) mimo braku recesji; dług brutto >40 bln USD (>120% PKB)",
        "U.S. Treasury TIC (2026): portfel obligacji USA w Japonii spadł z ~1,24 bln USD (luty) do ~1,06 bln USD (wrzesień)"
      ],
      details: "Dług USA tyka niezależnie od tego, czy pęknie bańka AI. Przy deficycie ~6,2% PKB rząd musi stale sprzedawać gigantyczne ilości obligacji. Japonia (największy zagraniczny wierzyciel USA) działa jak zawór „przegrywasz w obie strony”: gdy jen słabnie (>160 za USD), Tokio sprzedaje obligacje USA, żeby bronić waluty; gdy Bank Japonii podnosi stopy, japoński kapitał wraca do domu i zwija się yen carry trade — inwestorzy też sprzedają amerykańskie obligacje i akcje.",
      counterargument: "Większość długu USA (~76%) trzymają podmioty krajowe i Fed, nie zagranica; brak równie płynnej alternatywy dla dolara może utrzymać popyt na amerykańskie obligacje dłużej, niż zakładają pesymiści.",
      sources: [
        { label: "Congressional Budget Office (CBO)", url: "https://www.cbo.gov/" },
        { label: "U.S. Treasury TIC Data", url: "https://home.treasury.gov/data/treasury-international-capital-tic-system" }
      ]
    },
    {
      id: "blokada_asml",
      label: "Blokada EUV (ASML) w Chinach",
      domain: "geopolityka",
      role: "fact",
      hover: "Brak maszyn ASML EUV wymusza w SMIC starszą litografię DUV (2–3× dłuższy cykl, niższy uzysk); własne EUV to horyzont po 2030 r.",
      metrics: [
        "ASML EUV: łańcuch ~5000 dostawców (lustra Zeiss, źródła laserowe) — objęty zakazem eksportu do Chin",
        "SMIC / Huawei Ascend 910C: produkcja 7nm metodą DUV multi-patterning wydłuża czas wafla 2–3× i podnosi koszty",
        "Chiński SSMB-EUV (Tsinghua / Xiongan) i Terafab FEL-EUV: faza R&D, realna skala po 2030 r. (poza oknem 2026–2031)"
      ],
      details: "W przeciwieństwie do aut elektrycznych, paneli PV czy transformatorów (gdzie Chiny przejęły rynek skalą), litografia EUV jest pojedynczym wąskim gardłem materiałowo-optycznym budowanym przez 40 lat. W oknie 2026–2031 Chiny nie dogonią NVIDII w najnowocześniejszych chipach 2–3nm, co zmusza je do walki na innej płaszczyźnie.",
      counterargument: "Mimo niższego uzysku Huawei i SMIC zwiększają wolumeny krajowych chipów Ascend wspieranych przez państwo, a łączenie chipletów (3D stacking) częściowo zmniejsza stratę.",
      sources: [
        { label: "RAND – Semiconductor Export Controls", url: "https://www.rand.org/" }
      ]
    },
    {
      id: "demografia_klincz",
      label: "Starzenie i klincz emerytalny USA",
      domain: "demografia",
      role: "fact",
      hover: "Baby Boomers kończą przechodzić na emeryturę do 2031 r., zjadając ~75–80% budżetu USA i spowalniając naturalny popyt.",
      metrics: [
        "CBO: do 2031 r. praktycznie całe pokolenie Baby Boomers na emeryturze; fundusz Social Security (OASI) wyczerpuje się ~2032 r.",
        "CBO: sztywne wydatki (Social Security, Medicare) + odsetki pochłaniają ~75–80% budżetu USA (zostaje ~10–12% poza obroną)",
        "ONZ / Bruegel / CSIS: równoległe starzenie Europy i spadek liczby pracowników w Chinach („starzeją się przed wzbogaceniem”)"
      ],
      details: "Starzenie społeczeństwa działa dwutorowo: emeryci wydają mniej na dobra trwałe i kredyt (co spowalnia naturalny wzrost popytu, jak w Japonii), a jednocześnie generują sztywno rosnące koszty emerytur i ochrony zdrowia. Ponieważ najstarsi wyborcy mają w USA najwyższą frekwencję, żadna z dwóch partii nie chce uchwalić cięć świadczeń przed wyborami — to politycznie faworyzuje cichy podatek inflacyjny zamiast bolesnych reform.",
      counterargument: "Niedobór rąk do pracy zmusza firmy (zwłaszcza w Chinach i USA) do szybszej automatyzacji i robotyki; historycznie Kongres USA potrafił też uchwalić reformę emerytalną w ostatniej chwili na krawędzi kryzysu (jak w 1983 r.).",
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
      hover: "Prąd przemysłowy w UE jest ~2× droższy niż w USA i ~40–50% droższy niż w Chinach, co wypycha nowe inwestycje z Europy.",
      metrics: [
        "IEA / Raport Draghiego (2025–2026): prąd przemysłowy w UE ~2× droższy niż w USA i ~40–50% droższy niż w Chinach (~0,19–0,20+ EUR/kWh)",
        "Podwójne kleszcze UE: utrata taniego gazu, wysokie opłaty sieciowe/podatki oraz powolne wdrażanie reform między 27 państwami"
      ],
      details: "Według Raportu Draghiego i danych IEA Europa płaci strukturalną premię za energię w porównaniu z USA i Chinami. W połączeniu z długimi pozwoleniami i regulacjami klimatyczno-cyfrowymi wypycha to nowe inwestycje przemysłowe (chemia, stal, fabryki) oraz kapitał poza UE.",
      counterargument: "Rozbudowa tanich OZE, atomu we Francji i potencjalny boom na europejskie wydatki zbrojeniowe mogą częściowo zamortyzować spadek przemysłu ciężkiego.",
      sources: [
        { label: "IEA – Electricity Market Analysis", url: "https://www.iea.org/" },
        { label: "European Commission – Draghi Report", url: "https://commission.europa.eu/" }
      ]
    },
    {
      id: "monopol_tsmc",
      label: "Monopol TSMC i wojny celne",
      domain: "geopolityka",
      role: "fact",
      hover: "Tajwańskie TSMC produkuje ~90% topowych chipów AI świata; fabryki w Arizonie pokryją do 2030 r. tylko ułamek skali.",
      metrics: [
        "TSMC (Tajwan): ~90% światowej produkcji najbardziej zaawansowanych chipów AI (w tym GPU NVIDII) i główny hub pakowania CoWoS",
        "Wojny celne USA–Chiny: już podnoszą koszty importu sprzętu, serwerów i podzespołów"
      ],
      details: "Cały amerykański boom AI wisi na jednym geograficznym punkcie awarii — fabrykach TSMC na Tajwanie. Mimo budowy zakładów w Arizonie pełna niezależność sprzętowa USA nie nastąpi przed końcem dekady, a równoległe wojny celne już dokładają presji kosztowej.",
      counterargument: "Wzajemna zależność gospodarcza (tzw. tarcza krzemowa) oraz ogromny koszt militarny i ekonomiczny blokady Tajwanu dla samych Chin nadal silnie odstraszają Pekin od eskalacji.",
      sources: [
        { label: "RAND – Semiconductor Supply Chain", url: "https://www.rand.org/" }
      ]
    },
    {
      id: "surowce_krytyczne",
      label: "Deficyt miedzi i monopol Chin (REE)",
      domain: "energia",
      role: "fact",
      hover: "Nowa kopalnia miedzi powstaje 12–16 lat, a Chiny kontrolują ~91% rafinacji metali ziem rzadkich i aktywne licencje eksportowe.",
      metrics: [
        "IEA / S&P Global: każdy 1 MW hali AI wymaga 30–47 ton miedzi; czas uruchomienia nowej kopalni miedzi to 12–16 lat",
        "Chiny kontrolują ~91% światowej rafinacji metali ziem rzadkich (REE) i ~94% produkcji magnesów trwałych",
        "Od IV 2025 r.: aktywne chińskie licencje eksportowe MOFCOM na 7 metali ziem rzadkich i magnesy (45–60+ dni na partię, zakaz dla zachodniej zbrojeniówki)"
      ],
      details: "To lustrzany odpowiednik blokady ASML, którym dysponuje Pekin wobec Zachodu. Sztywna podaż miedzi (potrzebnej do kabli, transformatorów i hal AI) podbija koszty CapEx, a chińskie licencje na metale ziem rzadkich i magnesy uderzają bezpośrednio w europejski przemysł motoryzacyjny, OZE i elektronikę.",
      counterargument: "Wysokie ceny przyspieszają „miejskie górnictwo” (np. niemieckie projekty odzysku miedzi z elektrośmieci), zastępowanie miedzi aluminium oraz inwestycje Zachodu i Australii w rafinerie REE — jednak w horyzoncie 2026–2031 skala recyklingu i nowych mocy nie zastąpi w pełni kopalń ani Chin.",
      sources: [
        { label: "IEA – Global Critical Minerals Outlook", url: "https://www.iea.org/topics/critical-minerals" }
      ]
    },

    /* --- MECHANIZMY (role: "mechanism", jednokierunkowe — zakaz wezlow-workow) --- */
    {
      id: "protesty_nimby",
      label: "Protesty NIMBY blokują hale",
      domain: "polityka",
      role: "mechanism",
      hover: "Wyższe rachunki za prąd, pobór wody i hałas wywołują lokalne blokady pozwoleń na hale i przesył w USA i UE.",
      metrics: [
        "Zjawisko rosnące w 2025–2026 w hubach USA i UE (szczegółowe statystyki blokad do weryfikacji)"
      ],
      details: "Mieszkańcy gęstych regionów USA i Europy coraz częściej blokują pozwolenia na nowe centra danych, stacje transformatorowe i linie przesyłowe. W przeciwieństwie do abstrakcyjnych debat w internecie, lokalny opór realnie wydłuża harmonogramy i podnosi koszty budowy tam, gdzie musi stać infrastruktura inferencyjna.",
      counterargument: "Samorządy w biedniejszych regionach wciąż chętnie przyjmują centra danych dla podatków lokalnych, a rządy centralne mogą wprowadzać specustawy skracające pozwolenia.",
      sources: [
        { label: "IEA – Energy and AI (Grid & Siting)", url: "https://www.iea.org/reports/energy-and-ai" }
      ]
    },
    {
      id: "lobbing_agi",
      label: "Lobbing lękiem AGI o licencje",
      domain: "polityka",
      role: "mechanism",
      hover: "Straszenie „rekursywnym AI” w sieci służy gigantom: podbija wyceny i uzasadnia fosę regulacyjną przeciw open-source.",
      metrics: [
        "Anthropic RSP: raporty ryzyka co 3–6 mies., okna chłodzenia (np. 14 dni)"
      ],
      details: "W dylemacie więźnia żadne laboratorium AI nie może zwolnić samo. Podkręcanie narracji o „rekursywnym AI przejmującym kontrolę” działa na korzyść liderów podwójnie: jest darmowym marketingiem potęgi modeli (podtrzymującym wyceny) oraz argumentem za licencjami i progami obliczeniowymi, które odcinają mniejszą konkurencję i otwarte modele.",
      counterargument: "Jeśli lęk w internecie połączy się z realnymi zwolnieniami białych kołnierzyków, politycy mogą uchwalić ostre ograniczenia uderzające także w samych liderów Big Tech.",
      sources: [
        { label: "Anthropic Responsible Scaling Policy", url: "https://www.anthropic.com/responsible-scaling-policy" }
      ]
    },
    {
      id: "skok_produktywnosci",
      label: "Skok produktywności w firmach",
      domain: "rynek",
      role: "mechanism",
      hover: "Masowa, płatna adopcja AI w korporacjach i administracji podnosi realne przychody szybciej, niż starzeją się GPU.",
      metrics: [
        "Warunek krytyczny: trwałe przychody korporacyjne przewyższające CapEx przed 2029 r."
      ],
      details: "Firmy płacą za realne oszczędności czasu i automatyzację procesów, dzięki czemu centra danych spłacają się w ciągu 2–3 lat ekonomicznego życia chipów, a wyższy PKB zwiększa wpływy podatkowe państwa.",
      counterargument: "Historycznie (elektryczność, komputery — paradoks Solowa) między przełomem technologicznym a szerokim skokiem PKB mijało często 8–12 lat, czyli dłużej niż horyzont spłaty GPU.",
      sources: [
        { label: "IMF – AI and Productivity Analysis", url: "https://www.imf.org/en/Topics/Artificial-Intelligence" },
        { label: "NBER – Economics of AI", url: "https://www.nber.org/" }
      ]
    },
    {
      id: "luka_roi",
      label: "Luka ROI i drogie hale",
      domain: "rynek",
      role: "mechanism",
      hover: "Drogie obejścia energetyczne, opóźnienia budów i wolniejsze przychody nie pokrywają szybkiej amortyzacji GPU.",
      metrics: [
        "Amortyzacja w księgach: Meta 5,5 r., AWS 5 r., MSFT/Google do 6 r. vs ekonomiczne 2–3 lata"
      ],
      details: "Gdy nowe klastry Blackwell już stoją i generują odpisy, a przyłącza energetyczne, własne turbiny gazowe i lokalne blokady podbijają koszty, marże pękają — szczególnie jeśli klienci przechodzą na tańsze modele open-weight hostowane w chmurach.",
      counterargument: "Po ewentualnym oczyszczeniu finansowym fizyczne hale, transformatory i sieci zostają w gospodarce za ułamek ceny i mogą napędzać kolejną falę adopcji.",
      sources: [
        { label: "SEC EDGAR – Big Tech 10-K Filings", url: "https://www.sec.gov/edgar/searchedgar/companysearch" },
        { label: "BIS – AI and Financial Stability", url: "https://www.bis.org/" }
      ]
    },
    {
      id: "krach_capex",
      label: "Krach CapEx i S&P 500",
      domain: "rynek",
      role: "mechanism",
      hover: "Pęknięcie bańki nakładów AI i wzrost kosztu kapitału uderzają w wyceny S&P 500, emerytury 401k i podatki USA.",
      metrics: [
        "Koncentracja S&P 500: zbliżona do szczytu spółek kolejowych z lat 80. XIX w.",
        "Finansowanie AI: rosnący udział długu korporacyjnego"
      ],
      details: "Analogia do bańki kolejowej XIX w. i dot-com (2000), ale przy znacznie krótszym życiu sprzętu i znacznie wyższym zadłużeniu państwa. Spadek wycen Big Tech natychmiast obniża wpływy z podatków od zysków kapitałowych i uderza w amerykańskie emerytury (401k).",
      counterargument: "Główne spółki Big Tech wciąż mają wysokie rezerwy gotówkowe i zyskowne biznesy bazowe (reklama, chmura, oprogramowanie), co może zamortyzować głębokość spadku.",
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
      hover: "Chiny rozdają wagi modeli (DeepSeek, Qwen), zamieniając „inteligencję” w darmowy towar i niszcząc wysokie marże USA.",
      metrics: [
        "2025–2026: chińskie modele open-weight wymusiły w USA cięcia cen API o 50–80% i przejście firm na routery modeli",
        "Asymetria („Sztuka wojny”): gdy samo AI jest tanie jak prąd, przewagę przejmuje ten, kto ma tani prąd, transformatory i fabryki"
      ],
      details: "Zamiast przegrywać na amerykańskich zasadach (wyścig na najdroższe chipy 2nm), Chiny udostępniają za darmo wagi swoich najlepszych modeli. Uderza to bezpośrednio w biznesplan amerykańskich laboratoriów AI (OpenAI, Anthropic), które muszą spłacać bilionowy CapEx z wysokich marż za dostęp do modeli, podczas gdy nawet zachodnie chmury (AWS/Azure) zaczynają hostować tanie open-weight.",
      counterargument: "Paradoks Jevonsa: tańsze tokeny uruchamiają masowe użycie agentów AI (tysiące wywołań w tle), co podbija łączny wolumen zużycia serwerów w chmurach USA mimo spadku marży na jednym zapytaniu.",
      sources: [
        { label: "OpenRouter – LLM Market Data", url: "https://openrouter.ai/" }
      ]
    },
    {
      id: "ucieczka_kapitalu_ue",
      label: "Ucieczka kapitału z UE do USA",
      domain: "rynek",
      role: "mechanism",
      hover: "Przemysł energochłonny i kapitał uciekają z drogiej Europy do USA i Azji — osłabiając UE, ale chwilowo wzmacniając dolara.",
      metrics: [
        "Przenoszenie CapEx przemysłowego (chemia, stal, tech) z UE w stronę USA (zachęty IRA, tańszy prąd) i Azji"
      ],
      details: "Gdy europejskie firmy i inwestorzy przenoszą fabryki oraz kapitał z drogiej, wolnej regulacyjnie UE do USA (albo przesuwają prostsze podwykonawstwo dla Niemiec z Polski dalej na zewnątrz, np. do Turcji, ściskając marże europejskich poddostawców), powstaje paradoks makro: Europa słabnie przemysłowo, ale napływ kapitału do Stanów podtrzymuje popyt na dolara i amerykańskie aktywa.",
      counterargument: "W razie dużego krachu na Wall Street lub kryzysu długu USA część europejskiego kapitału może cofnąć się z powrotem do strefy euro i złota.",
      sources: [
        { label: "European Commission – Draghi Report", url: "https://commission.europa.eu/" }
      ]
    },
    {
      id: "szok_chipow",
      label: "Szok podażowy chipów i inflacja",
      domain: "geopolityka",
      role: "mechanism",
      hover: "Blokada Tajwanu odcina ~90% dostaw zaawansowanych chipów AI, wywołując globalny szok cenowy i kryzys CapEx.",
      metrics: [
        "Ryzyko pojedynczego punktu awarii: natychmiastowe zamrożenie dostaw GPU NVIDII i serwerów AI"
      ],
      details: "Nawet częściowa blokada cieśniny tajwańskiej paraliżuje globalny łańcuch dostaw półprzewodników i elektroniki. W USA oznacza to nagłe zatrzymanie budowy hal AI, panikę na S&P 500 oraz skok wydatków zbrojeniowych i inflacji.",
      counterargument: "Część produkcji starszych węzłów oraz pierwsze linie TSMC w Arizonie i Japonii zapewniłyby minimalne dostawy dla wojska i infrastruktury krytycznej.",
      sources: [
        { label: "RAND – Taiwan & Semiconductor Risk", url: "https://www.rand.org/" }
      ]
    },

    /* --- BRAMKI WARUNKOWE (role: "gate", romb „JESLI”) --- */
    {
      id: "gate_tajwan",
      label: "Czy dojdzie do blokady Tajwanu?",
      domain: "geopolityka",
      role: "gate",
      hover: "Największe ryzyko geopolityczne 2026–2031: czy status quo w cieśninie tajwańskiej utrzyma się do końca dekady?",
      metrics: [
        "Horyzont największego napięcia (analizy obronne USA): 2027–2030"
      ],
      details: "To nie jest prognoza pewnego konfliktu, tylko kluczowa bramka warunkowa dla całej mapy: utrzymanie status quo pozwala działać zwykłym mechanizmom rynkowym, natomiast blokada natychmiast uruchamia szok podażowy i inflacyjny.",
      counterargument: "Pekin ma silne powody wewnętrzne (słaba gospodarka, starzenie, ryzyko sankcji), by unikać otwartej konfrontacji i grać raczej szarą strefą oraz przewagą handlową.",
      sources: []
    },
    {
      id: "gate_chiny",
      label: "Czy Chiny obejdą blokadę open-weight?",
      domain: "geopolityka",
      role: "gate",
      hover: "Czy w oknie 2026–2031 optymalizacja algorytmów i darmowe wagi wystarczą Chinom, by podważyć marże USA mimo braku EUV?",
      metrics: [
        "Horyzont rozstrzygnięcia: 2026–2029 (zanim powstanie masowe EUV poza ASML)"
      ],
      details: "Jeśli fizyczny brak maszyn ASML zatrzyma Chiny w tyle, USA zyskają przestrzeń na kontrolowane spowolnienie. Jeśli jednak chińskie modele open-weight utrzymają dystans ~3–6 mies. za czołówką USA za ułamek ceny, amerykański wyścig CapEx nie może zwolnić, a marże laboratoriów są stale podcinane.",
      counterargument: "Przy skokowym wzroście zapotrzebowania na moc obliczeniową dla kolejnych generacji modeli (test-time compute) przewaga sprzętowa NVIDII może ponownie zwiększyć dystans.",
      sources: []
    },
    {
      id: "gate_roi",
      label: "Czy ROI wyprzedzi amortyzację?",
      domain: "rynek",
      role: "gate",
      hover: "Kluczowe rozwidlenie 2026–2029: czy realne przychody firm z AI pojawią się szybciej, niż zestarzeją się kupione GPU?",
      metrics: [
        "Horyzont rozstrzygnięcia: 2026–2029 (okno spłaty fali Blackwell)"
      ],
      details: "To nie jest fakt, tylko główny zakład makroekonomiczny najbliższych 3 lat. Z tego samego faktu (gigantyczny CapEx na GPU) wynikają dwie przeciwne przyszłości w zależności od tego, czy gospodarka realna zdąży wchłonąć technologię przed falą odpisów.",
      counterargument: "Możliwy jest też scenariusz pośredni (płaska dekada jak po 2000 r.), w którym nie ma jednego krachu, ale stopy zwrotu przez lata są bliskie zeru.",
      sources: []
    },

    /* --- SCENARIUSZE KONCOWE 2031 (role: "outcome", prawa kolumna + karta skutkow) --- */
    {
      id: "spowolnienie",
      label: "Kontrolowane spowolnienie wyścigu",
      domain: "geopolityka",
      role: "outcome",
      horizon: "~2029",
      consequences: [
        "Dłuższy cykl życia GPU",
        "Stabilne marże gigantów AI",
        "Wolniejszy wzrost bez krachu"
      ],
      hover: "Fosa regulacyjna + fizyczny limit sieci (i w kolejnej turze bariera ASML w Chinach) hamują wyścig przed krachem.",
      metrics: [
        "Status: do rozwinięcia w turze Chiny i bariera ASML"
      ],
      details: "Scenariusz miękkiego lądowania: regulacyjne limity tempa połączone z fizyczną ścianą sieci w USA i barierą chipową w Chinach chronią liderów przed wyniszczającym przeinwestowaniem.",
      counterargument: "Ograniczenia chipowe dotąd zmuszały chińskie laboratoria (DeepSeek, Qwen) do optymalizacji algorytmów zamiast siły obliczeniowej, co podważa szansę na równe spowolnienie obu stron.",
      sources: [
        { label: "Anthropic RSP", url: "https://www.anthropic.com/responsible-scaling-policy" }
      ]
    },
    {
      id: "ai_splaca_dlug",
      label: "AI spłaca dług USA",
      domain: "rynek",
      role: "outcome",
      horizon: "~2030",
      consequences: [
        "Skok produktywności i PKB",
        "Podatki hamują dług USA",
        "Przewaga USA i silny dolar"
      ],
      hover: "Realny skok produktywności w firmach przed 2029 r. podnosi PKB, podatki i pozwala USA wyrastać z długu.",
      metrics: [
        "Warunek: przekroczenie bariery energetycznej i brak przedwczesnego kryzysu długu"
      ],
      details: "Optymistyczny scenariusz: adopcja AI w korporacjach i administracji daje mierzalny wzrost produktywności szybciej, niż rosną koszty obsługi długu. Amerykańskie centra danych zwracają się na czas, a USA wzmacniają przewagę gospodarczą.",
      counterargument: "Na drodze stoją bezpośrednio korek w sieciach energetycznych, lokalne protesty NIMBY oraz presja odsetek (1,14 bln USD/rok), które mogą nie dać gospodarce wymaganych 8–12 lat (paradoks Solowa).",
      sources: [
        { label: "IMF – Artificial Intelligence & Growth", url: "https://www.imf.org/en/Topics/Artificial-Intelligence" },
        { label: "Congressional Budget Office (CBO)", url: "https://www.cbo.gov/" }
      ]
    },
    {
      id: "dodruk_usd",
      label: "Dodruk i presja na dolara",
      domain: "dlug",
      role: "outcome",
      horizon: "~2031",
      consequences: [
        "Utrwalona inflacja i drogie życie",
        "Spadek siły nabywczej USD",
        "Ucieczka kapitału w aktywa realne"
      ],
      hover: "Przy odsetkach 1,14 bln USD i emeryturach w 401k Fed wybiera represję finansową i inflację zamiast twardej recesji.",
      metrics: [
        "Dług publiczny USA (FY 2026): >40 bln USD brutto (>120% PKB; w 2000 r. było ~55% PKB)",
        "Odsetki netto USA (FY 2026): ~1,14 bln USD/rok — polityczny korek uniemożliwiający trwałe wysokie stopy",
        "Japonia (TIC IX 2026): ~1,06 bln USD w obligacjach USA (spadek o >120 mld USD w 9 mies.)"
      ],
      details: "W 2000 r. USA miały nadwyżkę budżetową i niskie zadłużenie. Dziś przy deficycie ~6,2% PKB i odsetkach zjadających ~20% podatków duży wstrząs giełdowy lub odpływ popytu na obligacje stawia Fed pod ścianą: politycznie twarda recesja jest nie do udźwignięcia, więc realną ścieżką staje się represja finansowa — skup obligacji, ujemne realne stopy i ciche zjadanie długu inflacją.",
      counterargument: "Jeśli globalny popyt na dolara jako bezpieczną przystań utrzyma niskie rentowności obligacji USA, Fed kupi sobie kilka dodatkowych lat bez otwartego dodruku.",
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
      consequences: [
        "Spadek przemysłu ciężkiego w UE",
        "Zależność od AI USA i towarów Chin",
        "Rosnące napięcia polityczne w UE"
      ],
      hover: "Europa między tanim przemysłem Chin a kapitałem i AI z USA traci bazę przemysłową i staje się rynkiem zbytu.",
      metrics: [
        "Raport Draghiego: bez obniżki cen prądu i skali inwestycji UE grozi „powolna agonia” konkurencyjności"
      ],
      details: "Jeśli ceny energii przemysłowej w UE pozostaną ~2× wyższe niż w USA, a reformy wspólnego rynku utkną między 27 rządami, Europa trwale traci przemysł energochłonny i technologiczny, uzależniając się od amerykańskiego AI i chińskich łańcuchów dostaw.",
      counterargument: "Choć Europa jest poza wyścigiem o wielkie modele AI, może skorzystać na tanim open-weight, wbudowując je w swoje twarde nisze fizyczne (ASML, maszyny precyzyjne, automatyka, Airbus), a kryzys bezpieczeństwa wymusza boom zbrojeniowy i przebudowę energetyki.",
      sources: [
        { label: "European Commission – Draghi Report", url: "https://commission.europa.eu/" }
      ]
    }
  ],
  edges: [
    /* --- DRIVES (+1): prawdziwe napedzanie przyczynowe --- */
    {
      source: "boom_gpu",
      target: "gate_roi",
      kind: "drives",
      label: "fala inwestycji GPU",
      logic: "Gigantyczne nakłady na starzejące się GPU otwierają wyścig z czasem o realny zwrot z inwestycji."
    },
    {
      source: "boom_gpu",
      target: "lobbing_agi",
      kind: "drives",
      label: "marketing lęku AGI",
      logic: "Laboratoria AI podkręcają w sieci wizję rekursywnego AI, żeby podtrzymać wyceny i wywalczyć licencje."
    },
    {
      source: "bariera_energii",
      target: "protesty_nimby",
      kind: "drives",
      label: "wyższe rachunki prądu",
      logic: "Obciążenie lokalnych sieci w hubach inferencji podbija rachunki mieszkańców i wywołuje protesty NIMBY."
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
      logic: "Kolejki przyłączeniowe (4–7 lat) i brak transformatorów naturalnie ograniczają tempo rozbudowy w USA i UE."
    },
    {
      source: "protesty_nimby",
      target: "luka_roi",
      kind: "drives",
      label: "blokady budów",
      logic: "Lokalny opór blokuje pozwolenia blisko miast, opóźniając uruchomienie hal i wydłużając czas do zwrotu."
    },
    {
      source: "lobbing_agi",
      target: "spowolnienie",
      kind: "drives",
      label: "fosa regulacyjna",
      logic: "Licencjonowanie modeli daje gigantom pożądany hamulec tempa chroniący ich przed mniejszą konkurencją."
    },
    {
      source: "skok_produktywnosci",
      target: "ai_splaca_dlug",
      kind: "drives",
      label: "wyższy PKB i podatki",
      logic: "Trwały wzrost produktywności podnosi wpływy podatkowe i pozwala gospodarce USA wyrastać z długu."
    },
    {
      source: "luka_roi",
      target: "krach_capex",
      kind: "drives",
      label: "odpisy i cięcie CapEx",
      logic: "Brak zwrotu z nakładów przy 2–3-letnim starzeniu się GPU wywołuje odpisy i gwałtowną korektę wycen."
    },
    {
      source: "pulapka_dlugu",
      target: "krach_capex",
      kind: "drives",
      label: "droższy dług / carry trade",
      logic: "Wyższe rentowności obligacji USA i wyprzedaż z Japonii podnoszą koszt kapitału dla hal AI i giełdy."
    },
    {
      source: "krach_capex",
      target: "dodruk_usd",
      kind: "drives",
      label: "Fed broni 401k",
      logic: "Krach S&P 500 bije w podatki USA i emerytury 401k, zmuszając Fed do ratowania rynku dodrukiem."
    },
    {
      source: "pulapka_dlugu",
      target: "dodruk_usd",
      kind: "drives",
      label: "kryzys popytu na dług",
      logic: "Przy odsetkach 1,14 bln USD i sprzedaży obligacji przez Japonię Fed musi stabilizować rynek długu skupem."
    },
    {
      source: "blokada_asml",
      target: "gate_chiny",
      kind: "drives",
      label: "luka sprzętowa 2–3nm",
      logic: "Brak maszyn ASML EUV zmusza Chiny do wyboru między spowolnieniem a asymetryczną grą algorytmami i open-weight."
    },
    {
      source: "wojna_open_weight",
      target: "luka_roi",
      kind: "drives",
      label: "kompresja marż API",
      logic: "Darmowe wagi DeepSeek/Qwen i cięcia cen API o 50–80% utrudniają amerykańskim laboratoriom spłatę CapEx."
    },
    {
      source: "demografia_klincz",
      target: "dodruk_usd",
      kind: "drives",
      label: "sztywny deficyt 75–80%",
      logic: "Brak miejsca na cięcia w budżecie USA i polityczny klincz wyborczy wypychają państwo w stronę cichego podatku inflacyjnego."
    },
    {
      source: "drogi_prad_ue",
      target: "ucieczka_kapitalu_ue",
      kind: "drives",
      label: "prąd 2× droższy niż USA",
      logic: "Wysokie ceny energii i regulacje w UE wypychają nowe inwestycje przemysłowe oraz kapitał do USA i Azji."
    },
    {
      source: "ucieczka_kapitalu_ue",
      target: "deindustrializacja_ue",
      kind: "drives",
      label: "odpływ fabryk i CapEx",
      logic: "Trwały odpływ inwestycji przemysłowych z Europy kurczy bazę produkcyjną i uzależnia UE od USA i Chin."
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
      logic: "Zatrzymanie dostaw chipów TSMC natychmiast zamraża budowę hal AI w USA i wywołuje panikę na S&P 500."
    },
    {
      source: "szok_chipow",
      target: "dodruk_usd",
      kind: "drives",
      label: "szok inflacyjny i zbrojenia",
      logic: "Kryzys podażowy elektroniki oraz gwałtowny wzrost wydatków obronnych USA wymuszają finansowanie długiem i dodrukiem."
    },
    {
      source: "surowce_krytyczne",
      target: "luka_roi",
      kind: "drives",
      label: "droższa miedź i sprzęt",
      logic: "Sztywna podaż miedzi (30–47 t/MW, 12–16 lat na kopalnię) i drogie komponenty podbijają CapEx hal AI i sieci."
    },
    {
      source: "surowce_krytyczne",
      target: "deindustrializacja_ue",
      kind: "drives",
      label: "licencje REE dławią fabryki",
      logic: "Chińskie licencje na metale ziem rzadkich i magnesy (91–94% rynku) podbijają koszty i hamują europejski przemysł."
    },

    /* --- BRANCH (z bramek): jawne warunki „JESLI” --- */
    {
      source: "gate_tajwan",
      target: "spowolnienie",
      kind: "branch",
      condition: "NIE: status quo w cieśninie",
      label: "NIE: status quo",
      logic: "JEŚLI nie dojdzie do blokady Tajwanu → łańcuchy dostaw działają dalej i możliwy jest scenariusz kontrolowanego spowolnienia."
    },
    {
      source: "gate_tajwan",
      target: "szok_chipow",
      kind: "branch",
      condition: "TAK: blokada / kryzys TSMC",
      label: "TAK: blokada TSMC",
      logic: "JEŚLI dojdzie do blokady Tajwanu → natychmiast wybucha globalny szok podażowy chipów i elektroniki."
    },
    {
      source: "gate_chiny",
      target: "spowolnienie",
      kind: "branch",
      condition: "NIE: ściana chipów hamuje Chiny",
      label: "NIE: ściana chipów",
      logic: "JEŚLI blokada ASML realnie przyhamuje Chiny w 2026–2029 → USA i Big Tech mogą zwolnić tempo bez utraty przewagi."
    },
    {
      source: "gate_chiny",
      target: "wojna_open_weight",
      kind: "branch",
      condition: "TAK: darmowe wagi (DeepSeek/Qwen)",
      label: "TAK: darmowe wagi",
      logic: "JEŚLI Chiny obejdą lukę sprzętową algorytmami i otwartymi wagami → wybuchnie globalna wojna cenowa niszcząca marże USA."
    },
    {
      source: "gate_roi",
      target: "skok_produktywnosci",
      kind: "branch",
      condition: "TAK: adopcja przed 2029",
      label: "TAK: ROI się spina",
      logic: "JEŚLI firmy masowo zapłacą za AI szybciej, niż starzeją się GPU → następuje realny skok produktywności."
    },
    {
      source: "gate_roi",
      target: "luka_roi",
      kind: "branch",
      condition: "NIE: przychody opóźnione",
      label: "NIE: luka przychodów",
      logic: "JEŚLI adopcja w firmach zajmie 8–12 lat (paradoks Solowa) → narasta luka między CapEx a przychodami."
    },

    /* --- BLOCKS (-1): jawne hamulce z T-bar ┤ (nigdy nie udaja przyczyny!) --- */
    {
      source: "bariera_energii",
      target: "skok_produktywnosci",
      kind: "blocks",
      label: "korek w prądzie",
      logic: "Brak transformatorów i mocy w hubach inferencji bezpośrednio utrudnia szybkie skalowanie AI w firmach."
    },
    {
      source: "protesty_nimby",
      target: "skok_produktywnosci",
      kind: "blocks",
      label: "blokady lokalne",
      logic: "Lokalne protesty opóźniają budowę hal blisko użytkowników, hamując szybki zwrot z inwestycji."
    },
    {
      source: "pulapka_dlugu",
      target: "ai_splaca_dlug",
      kind: "blocks",
      label: "odsetki 1,14 bln/rok",
      logic: "Rosnący ciężar odsetek i deficyt 6,2% PKB podnoszą poprzeczkę wzrostu PKB potrzebnego do spłaty długu."
    },
    {
      source: "wojna_open_weight",
      target: "spowolnienie",
      kind: "blocks",
      label: "Chiny nie zwalniają",
      logic: "Tanie modele open-weight z Chin nie pozwalają USA i Big Tech wcisnąć regulacyjnego hamulca bez oddania rynku."
    },
    {
      source: "demografia_klincz",
      target: "ai_splaca_dlug",
      kind: "blocks",
      label: "ciężar emerytur i popytu",
      logic: "Sztywne koszty emerytur/zdrowia oraz wolniejsza konsumpcja starzejącego się społeczeństwa podnoszą poprzeczkę wzrostu PKB potrzebnego do spłaty długu."
    },
    {
      source: "ucieczka_kapitalu_ue",
      target: "dodruk_usd",
      kind: "blocks",
      label: "napływ kapitału z UE",
      logic: "Kapitał i firmy uciekające ze słabnącej Europy do USA chwilowo wzmacniają popyt na dolara i obligacje USA, odsuwając kryzys."
    },
    {
      source: "szok_chipow",
      target: "ai_splaca_dlug",
      kind: "blocks",
      label: "brak chipów do skalowania",
      logic: "Odcięcie dostaw z TSMC uniemożliwia szybkie skalowanie AI i przekreśla scenariusz wyrastania USA z długu."
    },

    /* --- FEEDBACK (↺+ / ↺-): petle sprzezenia zwrotnego --- */
    {
      source: "dodruk_usd",
      target: "luka_roi",
      kind: "feedback",
      polarity: 1,
      label: "inflacja kosztów",
      logic: "Dodruk i represja finansowa podbijają inflację energii, materiałów i pracy, jeszcze bardziej pogłębiając lukę ROI."
    }
  ]
};
