# Przegląd mapy przez 8 soczewek sensu (2026-12-14)

Przegląd całej mapy (27 węzłów, 44 relacje) przez listę kontrolną z reguły 6 w `AGENTS.md`. Audyt A/B sprawdzał logikę; ten przegląd sprawdza **sens**: czy etykiety, sygnały i scenariusze mówią to, co sugerują.

> **Status:** porządki zrobione; teksty K5, K6, K7, K9 wdrożone, K10 wpisane do kolejki w `MAPA.md`; K1 i K4 wdrożone (nowe sygnały, 2026-12-14); K3 i K8 policzone (zbrojenia → Adaptacja UE obniżone do `hipoteza`, erozja podatków: efekt raczej po 2031). K2 wdrożone (fakt `presja_na_fed`, fakty sprawdzone w źródłach). **Przegląd zamknięty.**

## Porządki (zrobione, bez decyzji — resztki po audytach)
- [x] `luka_roi`: opis wciąż wymieniał miedź i NIMBY (strzałki usunięte w B3).
- [x] `recesja_oczyszczenie`: kontrargument mówił o „pętli powrotnej ku pułapce długu” (pętla usunięta w A1) → teraz: rosnący deficyt zwiększa presję na Fed, by przerwać recesję dodrukiem.
- [x] `monopol_tsmc`: metryka o wojnach celnych (martwy wątek, etykieta poprawiona w A6, metryka została).

## Kandydaci do decyzji (od najważniejszych)

| # | Soczewka | Gdzie | Problem | Propozycja | Koszt | Moja ocena |
|---|---|---|---|---|---|---|
| **K1** | Miara ≠ nazwa | `deindustrializacja_ue` / `adaptacja_ue` | „Deindustrializacja” to zmiana **strukturalna** (na lata), a sygnały to roczna zmiana produkcji — czyli **cykl**. Niemcy −2,6% r/r może być zwykłym dołkiem koniunktury. Oba scenariusze UE rozstrzyga dziś wskaźnik cykliczny. | Dodać 1 sygnał strukturalny, np. udział przetwórstwa w wartości dodanej UE albo trend 3–5 lat (Eurostat); jeśli brak danych — nazwać sygnały uczciwie („spadek produkcji, cykl”). | skrypt pomiaru + `data.js` | **tak**, najważniejsze |
| **K2** | Kogo brakuje | `gate_fed` | Bramkę Fed przechylają koszt długu, demografia i inflacja, ale **nie ma presji politycznej na Fed** (niezależność banku, nominacje). To akurat temat TOP 1 w Trending News. | Nowy fakt „Presja polityczna na Fed” (`drives` → `dodruk_usd`). **Najpierw weryfikacja faktów** (kto kieruje Fed, jakie zmiany) — nie piszemy z pamięci. | 1 węzeł + 1 strzałka + źródła | **tak**, po sprawdzeniu faktów |
| **K3** | Skala | `zbrojenia_ue → adaptacja_ue` | Czy przemysł obronny jest dość duży, by zrównoważyć chemię, stal i motoryzację? Zbrojeniówka to prawdopodobnie mały ułamek przetwórstwa UE (szacunek, **nie policzony**). | Policzyć: wartość produkcji obronnej UE vs całe przetwórstwo, przyrost wydatków vs spadek produkcji. Jeśli mało → siła `hipoteza` i zdanie w opisie. | research + tekst | **tak** |
| **K4** | Miara ≠ nazwa | `ai_splaca_dlug` | Scenariusz nazywa się „AI stabilizuje **dług**”, a żaden sygnał nie mierzy długu ani deficytu — tylko produktywność, PKB i rentowności. Do tego produktywność 2,4% nie musi pochodzić z AI. | Dodać sygnał relacji dług/PKB albo deficytu (FRED); w opisie sygnału produktywności dopisać „nie wiemy, ile z tego to AI”. | skrypt pomiaru + `data.js` | **tak** |
| **K5** | Ukryta ocena | `recesja_oczyszczenie`, `ai_splaca_dlug` | „Oczyszczenie” brzmi zdrowo (język inwestora); dla pracownika to bezrobocie. A „AI stabilizuje dług” brzmi jak dobry koniec, choć zakłada zwolnienia biurowe — konsekwencje tego nie mówią. | Etykieta „Twarda recesja i delewarowanie”; w konsekwencjach AI dodać „Presja na płace i etaty biurowe”. | tylko teksty | **tak**, tanie |
| **K6** | Precedens | `dodruk_usd` | Scenariusz dodruku ma dobry precedens, którego mapa nie używa: USA 1942–1951 (Fed trzymał nisko rentowności, dług/PKB spadał m.in. przez inflację i represję finansową) oraz presja polityczna na Fed w latach 70. | Dopisać precedens w `details` (z liczbami ze źródła, nie z pamięci). | tylko tekst + źródło | **tak**, tanie |
| **K7** | Worek | `pulapka_dlugu` | Łączy dwie rzeczy: koszt odsetek USA (budżet) i odpływ kapitału z Japonii (popyt zagraniczny, carry trade). Etykieta „USA i Japonia” to sygnalizuje, ale strzałki mieszają kanały. | Zostawić węzeł; w opisie rozdzielić oba kanały i powiedzieć, który karmi którą strzałkę. | tylko tekst | może, niski priorytet |
| **K8** | Skala | `erozja_podatkow_pracy` | Czy do 2031 AI zastąpi tyle etatów biurowych, by było to widać w 85% wpływów federalnych? Pewnie efekt jest mały w tym horyzoncie (szacunek). Strzałki już są `hipoteza`. | Dopisać metrykę skali (ile etatów / jaki % wpływów) albo zdanie „efekt raczej po 2031”. | research + tekst | może |
| **K9** | Miara ≠ nazwa | `plaska_dekada` | Sygnały płaskiej dekady (PKB 1–2,5%, stabilne bezrobocie, produktywność w normie) zapalają się w każdym „zwykłym roku”. Scenariusz działa jak domyślny „nic się nie dzieje”, a nie jak dowód na wolną adopcję AI. | Uczciwe zdanie w opisie: „scenariusz domyślny — zapala się, gdy brak szoków”. | tylko tekst | **tak**, tanie |
| **K10** | Kogo brakuje | cała mapa | Pominięci aktorzy: **Chiny jako wynik** (dziś tylko źródło szoków), **ropa i Bliski Wschód** (główne źródło szoków inflacyjnych w historii), **rynek pracy i gospodarstwa domowe** (bezrobocie tylko w sygnałach), **Polska**. | Nie dodawać teraz (reguła 4). Wpisać do kolejki w `MAPA.md` jako tematy do rozmowy. | tylko `MAPA.md` | **tak**, jako kolejka |

## Soczewki bez ważnych znalezisk
- **Kto płaci:** po poprawce zbrojeń większość przepływów ma płatnika (dodruk → oszczędzający, recesja → bezrobotni, AI → pracownicy biurowi; to ostatnie dopisuje K5).
- **Co potem:** recesja („tanie hale na kolejną falę”), płaska dekada („kryzys fiskalny po 2031”) i adaptacja UE (dług) już mówią, co zostaje po 2031.

## Proponowana kolejność
1. ✅ **Tanie teksty od razu:** K5, K6, K9, K7, K10 (jedna zmiana, bez nowych węzłów).
2. **Pomiar:** K1 i K4 (skrypt sygnałów + `data.js`), K3 i K8 (liczenie skali ze źródłami).
3. **Nowy węzeł:** K2 po weryfikacji faktów o Fed.
