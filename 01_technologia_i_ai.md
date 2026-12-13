# 01 — Technologia i AI (Szkic po 1. turze)

> **Status:** `Szkic po 1. turze (2026-12-13)` | **Spis:** [[MAPA]] | **Graf:** [[mapa.canvas]]

## W skrócie (na 30 sekund)
Inwestycje w infrastrukturę AI w USA osiągnęły skalę historycznej gorączki kolejowej (~3,2–4% PKB rocznie), ale najdroższy element (chipy GPU) starzeje się w 3–5 lat, nie w 50–100 jak tory. Big Tech właśnie wszedł w nową falę hal i klastrów (Blackwell 2025–2026) amortyzowanych w księgach przez 5–6 lat, więc musi utrzymać popyt i wyceny przez najbliższą pięciolatkę. To tworzy główne napięcie całego węzła: **chęć spowolnienia morderczego tempa dla ochrony marż** zderza się z **wyścigiem USA–Chiny** i **ryzykiem pęknięcia bańki CapEx**.

**Jak to rusza resztę mapy:** AI stało się głównym filarem amerykańskiej giełdy (S&P 500) i wzrostu PKB — załamanie w tym węźle uderza bezpośrednio w **Dług i waluty** (podatki, emerytury 401k, reakcja Fed) oraz zależy od **Energii** i **Geopolityki**.

---

## 1. [FAKT / TREND TWARDY] — zweryfikowane dane (stan 2025–2026)

| Obszar | Fakt / liczba | Źródło |
|---|---|---|
| Skala inwestycji AI w USA (CapEx) | ~3,2–4% PKB USA rocznie (~900 mld–1,2 bln USD/rok); tempo w pierwszych 3 latach wyższe niż w brytyjskiej gorączce kolejowej z lat 40. XIX w. | Goldman Sachs / Columbia Business School / BIS (2025–2026) |
| Koncentracja S&P 500 | Udział spółek AI i półprzewodnikowych zbliża się do historycznych ekstremów dominacji spółek kolejowych w latach 80. XIX w. (~63% rynku). | Bank of America / analizy rynkowe (2025–2026) |
| Cykl sprzętowy NVIDIA | Przejście na coroczny rytm premier: Hopper (H100/H200, 2023–2024) → Blackwell (B200/GB200, wdrożenia 2025–2026) → Vera Rubin (kolejna generacja). | NVIDIA GTC / raporty rynkowe (2025–2026) |
| Księgowa amortyzacja GPU (Big Tech) | Microsoft, Google, Meta, Amazon amortyzują serwery przez **5–6 lat** (Meta: 5,5 roku; AWS skrócił część z 6 do 5 lat). | Raporty finansowe hyperscalerów (2025–2026) |
| Micron i rynek pamięci | Cięcia/wygaszanie linii konsumenckich (m.in. Crucial, część mobilnego NAND) i przerzucenie mocy na wysokomarżowe **HBM** pod AI (wyprzedane naprzód na kontraktach *take-or-pay* z zaliczkami). | Raporty Micron / analizy branżowe (2025–2026) |
| Polityka bezpieczeństwa Anthropic (RSP) | Progi bezpieczeństwa (ASL), raporty ryzyka co 3–6 mies., krótkie okna chłodzenia (np. 14 dni przed użyciem modelu do treningu kolejnego) i warunkowe wstrzymania przy przekroczeniu progów. | Anthropic Responsible Scaling Policy (2023–2026) |

---

## 2. Łańcuchy logiczno-wynikowe (z 1. tury rozmowy)

### A. Dylemat więźnia i regulacje jako „hamulec”
- **Przyjmując, że** tempo wyścigu AI zmusza laboratoria do przepalania miliardów dolarów na nowe klastry bez pewności zwrotu, a żadna firma nie może zwolnić sama (bo konkurencja przejmie rynek) → **wtedy** najsensowniejszą strategią biznesową liderów jest lobbowanie za zewnętrznymi regulacjami i standardami bezpieczeństwa (*regulatory capture*) → **co prowadzi do** próby narzucenia całej branży wspólnego „limitu prędkości” i ochrony marż.

### B. Cykl życia chipów i zmiana narracji strachu (2 warianty czasowe)
- **Wariant 1 — krótki horyzont (gdyby obecne klastry kończyły się za ~6 miesięcy):**
  - **Przyjmując, że** kluczowe klastry GPU zaraz się zużyją i nie zdążą się spłacić → **wtedy** firmy mają interes w szybkim zamrożeniu/uspokojeniu wyścigu tu i teraz → **co prowadzi do** agresywnej narracji „natychmiastowego zagrożenia” (wymuszenie szybkiej interwencji polityków).
- **Wariant 2 — długi horyzont 3–5 lat *(bardziej spójny z faktami: nowe hale i Blackwell ruszyły w 2025–2026)*:**
  - **Przyjmując, że** Big Tech dopiero zainstalował nowe klastry (Blackwell) i amortyzuje je w księgach przez 5–6 lat → **wtedy** musi utrzymać wysokie wyceny giełdowe i rosnący popyt korporacyjny przez najbliższe 3–5 lat, aby uniknąć gigantycznych odpisów strat → **co prowadzi do** ewolucji narracji w social mediach:
    1. Ponieważ straszenie „boskim AI / Terminatorem” (2023–2024) się zużyło i przestaje działać, narracja przesuwa się na **realne lęki wyborców** (cyberataki, biozagrożenia, dzieci, miejsca pracy) — co nadal uzasadnia regulacje.
    2. Jednocześnie komunikat *„nasze modele są tak potężne, że aż niebezpieczne”* działa jako **darmowy marketing siły produktu dla giełdy**, podtrzymujący wiarę inwestorów w zwrot z inwestycji za 3–5 lat.

### C. Analogia do bańki kolejowej (*Railway Mania*, XIX w.) i różnica wobec roku 2000
- **Przyjmując, że** wydatki na AI osiągnęły skalę ~3–4% PKB USA (w tym coraz częściej na długu korporacyjnym), a przychody z firm nie nadążą za amortyzacją chipów (ekonomicznie 2–3 lata vs księgowo 5–6 lat) → **wtedy** grozi korekta CapEx przypominająca krach kolejowy (1847/1873) lub dot-com (2000), ale z dwoma ostrzejszymi haczykami:
  1. **Mniej trwały „spadek”:** po kolei zostały tory na 50–100 lat; po AI zostaną hale i sieci energetyczne, ale najdroższe chipy GPU szybko tracą wartość.
  2. **Słabsza poduszka finansowa USA:** w 2000 r. USA miały nadwyżkę budżetową i dług ~55% PKB; dziś dług przekracza 120% PKB (>40 bln USD). **Przyjmując, że** krach S&P 500 obniży wpływy podatkowe USA i uderzy w emerytury 401k → **wtedy** USA stają przed wyborem: bolesna recesja (2–3 lata oczyszczenia) **albo** ratowanie giełdy dodrukiem Fed (powrót inflacji i presja na dolara).

---

## 3. Kontrargumenty i słabe punkty (co może obalić powyższe tezy)

1. **Hamulec regulacyjny vs Geopolityka (Chiny):**
   - **Przyjmując, że** USA nałożą ostre regulacje spowalniające własne firmy AI, a Chiny nie zwolnią → **wtedy** Waszyngton ryzykuje utratę przewagi strategicznej → **co sprawia, że** interes państwa USA (przyspieszać) stoi w bezpośredniej sprzeczności z interesem części firm (zwolnić dla marż).
   - *Kontr-hipoteza do sprawdzenia w węźle Geopolityka:* Chiny również mogą uderzyć w ścianę (brak najnowocześniejszych maszyn ASML + własne problemy gospodarcze), przez co obie strony zwolnią mimowolnie.
2. **Czy darmowe modele *open-weight* zabiją marże laboratoriów USA?**
   - *Argument przeciw (na dziś):* duże korporacje nie biorą „gołego” *open-source* z Chin bez supportu, gwarancji prawnych (compliance/RODO) i SLA.
   - *Haczyk na kolejną pętlę (2027–2031):* **Przyjmując, że** firmy najpierw uzależnią się od AI, a laboratoria podniosą ceny, aby spłacić hale → **wtedy** amerykańskie chmury (AWS, Azure) mogą hostować darmowe modele *open-weight* na serwerach w USA z pełnym SLA za ułamek ceny → **co przeniesie** marżę do chmur i wykrwawi same laboratoria (OpenAI/Anthropic).

---

## 4. Otwarte pytania do kolejnych tur (połączenia z innymi węzłami)
- **→ Dług i waluty:** Kto kupuje dług USA (>40 bln USD) i jak wstrząs w **Japonii** (*yen carry trade*, nr 1 wierzyciel zagraniczny USA: ~1,1 bln USD) może podbić koszt pieniądza dla hal AI?
- **→ Geopolityka:** Czy bariera ASML realnie zatrzyma Chiny przed 2031 r., czy wymusi przewagę wydajności algorytmicznej i taniej energii?
- **→ Energia:** Czy brak prądu i transformatorów stanie się naturalnym „hamulcem tempa”, nawet bez żadnych regulacji rządowych?
