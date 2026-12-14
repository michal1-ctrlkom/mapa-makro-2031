# Audyt połączeń mapy — 2026-12-14

> **Kto:** niezależny recenzent — Gemini 4 Neon (XHigh) przez Antigravity CLI, tryb tylko do odczytu, bez znajomości wcześniejszych rozmów i raportu spójności. Dostał `data.js`, `AGENTS.md` i wynik `validate.js`.
> **Weryfikacja:** Claude sprawdził kluczowe tezy w `data.js` i surowych danych pomiaru. Werdykty poniżej. Pełny tekst recenzji — w drugiej części pliku.
> **Status (2026-12-14):** A1–A6 wdrożone i opublikowane na `main`. B1–B6 zdecydowane i wdrożone (gałąź `naprawy/audyt-b`).
>
> **Jak wdrożono B:** B1 — oś Tempo usunięta razem z `spowolnienie`, `lobbing_agi` i `gate_chiny`; `wojna_open_weight` zasila teraz bezpośrednio `blokada_asml` („asymetryczna odpowiedź”, zgodnie z opisem węzła). B2 — nowy scenariusz `adaptacja_ue` (zbrojenia i tanie AI napędzają; drogi prąd i chiński dumping hamują), bez bramki; `ucieczka_kapitalu_ue` usunięta (drogi prąd → deindustrializacja bezpośrednio); `bariera_energii → ucieczka` usunięta (wątek LNG zostaje w opisie). B3 — usunięte `protesty_nimby` (opis w `bariera_energii`) i `surowce → luka_roi`. B4 — pętla `dodruk → luka_roi` usunięta. B5 — `gate_roi` pyta „Czy firmy zarobią na AI?”, gałęzie: szeroka adopcja / wolna adopcja / opóźniony zwrot. B6 — pełna skala 3 poziomów (`silna | umiarkowana | hipoteza`) na każdej krawędzi poza gałęziami.
>
> **Jak wdrożono A1:** `pulapka_dlugu → dodruk_usd` (dominacja fiskalna) zamiast wejścia do bramki; `demografia_klincz ┤ recesja_oczyszczenie`; do `gate_fed` wchodzą już tylko wyzwalacze (krach CapEx, szok chipowy). Pętlę `recesja → pułapka długu` **usunięto** zamiast zmieniać znak: po przepięciu jedyna ścieżka zamykająca cykl idzie przez kanał kredytowy (znak +), a w recesji rentowności zwykle spadają (ucieczka do bezpiecznych obligacji), więc pętla była wątpliwa w obu wersjach. Efekt „recesja powiększa deficyt i wypycha Fed ku dodrukowi” opisuje teraz `gate_fed.details`. Walidator zamiast „Omija bramkę” ostrzega o „Podwójnym liczeniu”.

## Werdykt Claude’a po sprawdzeniu

### A. Błędy potwierdzone (rekomenduję poprawić)
- [x] **A1. Kierunkowe presje w `gate_fed` (najważniejsze).** Etap 2 wpiął dług (`pulapka_dlugu`), demografię i szok chipowy do bramki Fed. Ale opisy tych krawędzi mówią wprost, że pchają Fed *w stronę dodruku zamiast recesji* — a wejście do bramki wspiera w widoku **obie** jej odpowiedzi. Skutek: recesja i dodruk mają identyczny stożek 18 węzłów i **zero hamulców**, a scenariusz optymistyczny ma 5 hamulców. Mapa wizualnie przechyla się ku kryzysowi. Poprawka: do bramki wchodzi tylko to, co *wymusza decyzję* (krach, szok chipowy); presje *kierunkowe* działają jako hamulec przeciwnej odpowiedzi (np. dług i demografia ┤ recesja). Wymaga doprecyzowania reguły „bramki zbierają presje” w `AGENTS.md`. Konsekwencja: pętla `recesja → pułapka długu` zmienia znak z +1 na −1 (recesja powiększa deficyt, a to wypycha Fed z recesji ku dodrukowi — pętla równoważąca).
- [x] **A2. Brak lepkiej inflacji i jastrzębiego Fed.** CPI 3,7% i podwyżki stóp to dziś główny fakt makro, a na mapie go nie ma (jest tylko w prognozach). Nowy fakt `lepka_inflacja` hamowałby `dodruk_usd` — to daje scenariuszowi dodruku pierwszy hamulec. (+1 węzeł)
- [x] **A3. Podwójne liczenie Tajwanu.** `szok_chipow ┤ ai_splaca_dlug` dubluje warunek, który już stawia bramka Tajwanu, a płaska dekada „bez krachu” nie ma hamulca od blokady. Przepiąć na `szok_chipow ┤ plaska_dekada`.
- [x] **A4. Arytmetyka długu w `ai_splaca_dlug`.** Metryka „+0,5 pp produktywności może zatrzymać wzrost długu/PKB” jest za optymistyczna: przy deficycie 6,2% PKB i długu ~100% PKB stabilizacja wymaga nominalnego wzrostu PKB ≥ ~6%/rok. Przeformułować: produktywność pomaga, ale bez konsolidacji fiskalnej albo wyższej inflacji nie wystarczy.
- [x] **A5. Różne miary PKB w sygnałach.** `ai_splaca_dlug` liczy PKB kw/kw w ujęciu rocznym (4,3%), a `plaska_dekada` PKB r/r (2,3%) — wykluczające się scenariusze nie mogą używać różnych miar. Poprawka w skrypcie pomiaru i w `signals`.
- [x] **A6. Martwy wątek w etykiecie.** „Monopol TSMC i wojny celne” — cła nie mają na mapie żadnej krawędzi. Skrócić do „Monopol TSMC na Tajwanie”.

### B. Ocena dyskusyjna (twoja decyzja)
- [x] **B1. Oś Tempo (`spowolnienie`).** Recenzent ma rację, że opis jest sprzeczny: rodzina mówi „może zajść razem z innymi”, a scenariusz „chroni przed krachem”. Proponuje usunąć oś razem z `lobbing_agi` i `gate_chiny` (−3 węzły). Nie zgadzam się, że `gate_chiny → spowolnienie` to „non sequitur” — jest argument wyścigu: gdy Chiny zostają w tyle, USA mogą zwolnić. Opcje: **usunąć** albo **przedefiniować** (najpewniejsza przyczyna spowolnienia według premortemu to plateau skalowania i dyscyplina kapitałowa, a nie lobbing).
- [x] **B2. Oś UE: drugi scenariusz.** Potwierdza naszą wcześniejszą diagnozę: jedna, pesymistyczna karta. Recenzent proponuje wynik `adaptacja_ue` (zbrojenia i adaptacja) i usunięcie `ucieczka_kapitalu_ue` jako tautologii („ucieczka fabryk” ≈ deindustrializacja). Ja dodałbym też **bramkę UE**, bo dwie wykluczające się odpowiedzi według konwencji projektu rozstrzyga bramka.
- [x] **B3. Odchudzenie `luka_roi`.** Usunąć `protesty_nimby` (przekaźnik 1 wejście / 1 wyjście, dubluje barierę energii) i krawędź `surowce_krytyczne → luka_roi` (miedź to <1% kosztu hali AI; jest wąskim gardłem czasu, nie rentowności). −1 węzeł.
- [x] **B4. Pętla `dodruk_usd → luka_roi`.** Kanał kosztowy (inflacja kosztów) istnieje, ale QE jednocześnie ratuje zadłużone SPV — znak niepewny. Usunąć albo oznaczyć jako hipotezę.
- [x] **B5. Bramka ROI.** Zmienić pytanie z księgowego „Czy ROI wyprzedzi amortyzację?” na „Czy firmy monetyzują adopcję AI?” — przyczynowość idzie od adopcji do zwrotu.
- [x] **B6. Pole siły strzałek.** Oznaczyć hipotezy (np. `erozja_podatkow_pracy`, `lobbing_agi`). Pokazywać siłę w szufladzie, a hipotezy cieńszą linią.

### C. Gdzie recenzent się myli albo przesadza
- **Prognoza P3 przypięta do recesji:** podwyżki stóp to właśnie mechanizm scenariusza „Fed broni dolara kosztem recesji”, nie objaw przegrzania przeciwny recesji. Zostawiam.
- **Bilans Fed +3,2% r/r przy podwyżkach:** sprawdzone w surowych danych FRED (`WALCL` 6 539 → 6 743 mld USD, XII 2025 → XII 2026) — liczba jest poprawna.
- **„Non sequitur” `gate_chiny → spowolnienie`:** przesada (patrz B1).

### D. Fakty do sprawdzenia (niski priorytet)
- `boom_gpu`: dopisek „plany 2026 po Q2” przy danych z grudnia — zaktualizować po wynikach Q3 albo Q4.
- `pulapka_dlugu`: spadek portfela Japonii o ~122 mld liczony od wartości oznaczonej „do sprawdzenia”; to także efekt wyceny, nie tylko sprzedaż.
- `erozja_podatkow_pracy`: hover sugeruje, że cały PIT to podatek od płac (metryki mówią poprawnie, że nie).

---

# Pełny tekst recenzji (Gemini 4 Neon XHigh)

Audyt [data.js](03_skrypty/data.js) przeprowadzony względem konwencji projektu oraz [validate.js](03_skrypty/validate.js) (bez edycji plików).

---

### 1. Najważniejsze wnioski

- **Brak zróżnicowania i zero hamulców przy `gate_fed` (silne skrzywienie kryzysowe):** `recesja_oczyszczenie` i `dodruk_usd` mają po **18 identycznych węzłów wspierających i 0 hamulców**, podczas gdy scenariusz optymistyczny `ai_splaca_dlug` ma aż **5 hamulców**. Co więcej, główny czynnik z danych XII 2026 — **lepka inflacja (CPI 3,7%) i jastrzębi Fed/Warsh** — w ogóle nie istnieje jako węzeł w grafie, a `demografia_klincz` widnieje w stożku wsparcia `recesja_oczyszczenie`, mimo że jego własny opis mówi, iż wypycha Fed *od* recesji w stronę dodruku.
- **Dwie z pięciu pętli zwrotnych mają błędną logikę lub znak:** `recesja_oczyszczenie -> pulapka_dlugu (feedback)` ma `polarity: +1`, choć wysoki deficyt popycha `gate_fed` *przeciw* dalszej recesji ku `dodruk_usd` (faktyczna polaryzacja dla reżimu recesji to **−1**); z kolei `dodruk_usd -> luka_roi (feedback, +1)` sugeruje, że ratunkowe QE napędza kolejną fazę kryzysu kredytowego SPV (`kredyt_prywatny -> krach_capex`), co stoi w sprzeczności z mechanizmem finansowym QE.
- **Oś `tempo` (`spowolnienie`) jest wewnętrznie sprzeczna i konstrukcyjnie najsłabsza:** opis rodziny `tempo` głosi, że może zajść równolegle z innymi scenariuszami, lecz `spowolnienie` zakłada „bez krachu” i „stabilne marże” (co wyklucza `recesja_oczyszczenie` i `dodruk_usd`). Ponadto `gate_chiny -> spowolnienie` to *non sequitur* (embargo EUV na Chiny nie zmusza amerykańskiego oligopolu do zwalniania), wynik nie ma sygnałów (`signals: null`), opiera się na słabej hipotezie `lobbing_agi` i dubluje hamulec `wojna_open_weight ┤ spowolnienie` z wykluczeniem XOR w `gate_chiny`.
- **Odwrócona przyczynowość w `gate_roi` i sztuczna gałąź `NIE` w `gate_tajwan`:** w `gate_roi -> skok_produktywnosci` to realna produktywność w firmach umożliwia zwrot z GPU, a nie odwrotnie (i nie wyklucza jednoczesnej kompresji marż laboratoriów przez open-weight). Z kolei `gate_tajwan -> skok_produktywnosci (NIE)` traktuje brak wojny jak przyczynę boomu produktywności, wciąga `monopol_tsmc` („i wojny celne”) jako czynnik *wspierający* `ai_splaca_dlug`, dubluje `szok_chipow ┤ ai_splaca_dlug` i zostawia `plaska_dekada` bez żadnego hamulca od blokady Tajwanu.
- **Jednostronna, pesymistyczna oś `ue`:** rodzina `ue` ma tylko jeden, negatywny scenariusz (`deindustrializacja_ue`), bez alternatywnego scenariusza adaptacji mimo obecności silnego faktu `zbrojenia_ue`, a jej stożek wsparcia zanieczyszcza 3-procentowy globalny szok wojenny (`szok_chipow -> deindustrializacja_ue`) i drugorzędny kanał LNG (`bariera_energii -> ucieczka_kapitalu_ue`).
- **Trzy węzły-worki i „węzły-sklejki” pogarszają czytelność:** `luka_roi` (5 wejść DAG + 2 pętle) przyjmuje zbędny przekaźnik `protesty_nimby` i ilościowo pomijalną miedź (`surowce_krytyczne -> luka_roi`: <1% kosztu hali AI z GPU). Ponadto `monopol_tsmc` dokleja martwe „wojny celne” (0 krawędzi), a `surowce_krytyczne` skleja geologię miedzi z geopolityką licencji REE.
- **Niespójności w `signals` i `forecasts`:** wykluczające się scenariusze `ai_splaca_dlug` i `plaska_dekada` mierzą PKB w różnych jednostkach (`kw/kw ann.` 4,3% vs `r/r` 2,3%), prognoza `p3` i sygnał #1 `recesja_oczyszczenie` traktują podwyżki stóp w rozgrzanej gospodarce jak objaw recesji, a matematyka `ai_splaca_dlug` (+0,5 pp produktywności przy deficycie 6,2% PKB) nie wystarcza do stabilizacji długu bez konsolidacji fiskalnej lub wyższej inflacji.

---

### 2. Top 10 zmian

1. **Zmień znak pętli `recesja_oczyszczenie -> pulapka_dlugu (feedback)` z `+1` na `-1` i zneutralizuj opis `pulapka_dlugu -> gate_fed`**
   - **Zmiana w `data.js`:** ustawić `polarity: -1` na `recesja_oczyszczenie -> pulapka_dlugu (feedback)` z logiką: recesja rozsadza deficyt i podkopuje możliwość dalszego twardego kursu Fed (wypychając reżim ku `dodruk_usd`); w `pulapka_dlugu -> gate_fed (drives)` zmienić `logic` z kierunkowego („zamiast recesji”) na neutralny opis presji na dylemat Fed.
   - **Dlaczego:** obecne `polarity: +1` jest sprzeczne z opisem krawędzi `pulapka_dlugu -> gate_fed` w tym samym cyklu (wyższy dług osłabia, a nie wzmacnia reżim twardej recesji).
   - **Scenariusze:** `recesja_oczyszczenie`, `dodruk_usd`.
   - **Typ:** **błąd pewny** *(netto węzły: 0)*.

2. **Usuń błędną pętlę `dodruk_usd -> luka_roi (feedback)`**
   - **Zmiana w `data.js`:** usunąć krawędź `dodruk_usd -> luka_roi (feedback, +1)`.
   - **Dlaczego:** QE i ujemne realne stopy finansowo *ratują* nominalną spłacalność lewarowanych SPV (`kredyt_prywatny`) i podbijają nominalne przychody, więc nie domykają samonapędzającej się pętli krachu kredytowego (`luka_roi -> kredyt_prywatny -> krach_capex`). Efekt inflacyjny na dług jest już poprawnie ujęty w `dodruk_usd -> pulapka_dlugu (feedback, +1)`.
   - **Scenariusze:** `dodruk_usd` (oraz odchudzenie `luka_roi`).
   - **Typ:** **błąd pewny** *(netto węzły: 0)*.

3. **Usuń niespójną oś `tempo` (`spowolnienie`, `lobbing_agi`, `gate_chiny`) i podepnij `blokada_asml` bezpośrednio jako hamulec `wojna_open_weight`**
   - **Zmiana w `data.js`:** usunąć węzły `lobbing_agi`, `spowolnienie`, `gate_chiny` (oraz rodzinę `tempo` i wpis `lobbing_agi` w `meta.highlights.media`) wraz z 7 przyległymi krawędziami; dodać `boom_gpu -> wojna_open_weight (drives)` (wysokie ceny zamkniętych modeli nakręcają kontrofensywę open-weight) oraz `blokada_asml -> wojna_open_weight (blocks)` (kontrola EUV ogranicza skalowanie chińskich modeli frontier).
   - **Dlaczego:** eliminuje sprzeczność definicyjną osi `tempo` („równoległa” vs „bez krachu”), usuwa *non sequitur* `gate_chiny -> spowolnienie`, oba nienaprawialne obejścia bramki (`bariera_energii` i `lobbing_agi` nie należą do `gate_chiny`), zdublowany hamulec `wojna_open_weight ┤ spowolnienie` oraz najsłabszy spekulatywny węzeł mapy (`lobbing_agi`). Odzwierciedla też fakt przyznany w samej mapie, że pierwsza fala `wojna_open_weight` już zaszła w 2025–2026.
   - **Scenariusze:** usuwa wadliwy `spowolnienie`; porządkuje `ai_splaca_dlug`, `recesja_oczyszczenie`, `dodruk_usd`.
   - **Typ:** sprzeczność `tempo` i *non sequitur* `gate_chiny -> spowolnienie` to **błąd pewny**; wybór usunięcia zamiast rozbudowy osi `tempo` to **ocena dyskusyjna** *(netto węzły: −3)*.

4. **Dodaj brakujący fakt `lepka_inflacja` [NOWY] hamujący `dodruk_usd` i przekieruj `demografia_klincz -> gate_fed` jako hamulec `recesja_oczyszczenie`**
   - **Zmiana w `data.js`:** dodać `lepka_inflacja` (`role: "fact"`, `domain: "dlug"`, „Lepka inflacja i jastrzębi Fed”) z krawędzią `lepka_inflacja -> dodruk_usd (blocks)`; usunąć `demografia_klincz -> gate_fed (drives)` i dodać `demografia_klincz -> recesja_oczyszczenie (blocks)`.
   - **Dlaczego:** wprowadza do grafu brakujący główny czynnik makro z XII 2026 (CPI 3,7%, podwyżki stóp, Warsh), likwiduje asymetrię „0 hamulców” na obu scenariuszach kryzysowych i usuwa absurd, w którym `demografia_klincz` napędza `recesja_oczyszczenie` wbrew własnemu opisowi. (Uwaga: `lepka_inflacja` nie może jednocześnie wchodzić `drives` do `gate_fed`, bo naruszyłoby to Niezmiennik 7.)
   - **Scenariusze:** `dodruk_usd`, `recesja_oczyszczenie`.
   - **Typ:** brak rozróżnienia gałęzi `gate_fed` i błędne napędzanie `recesja_oczyszczenie` to **błąd pewny**; dokładne nazewnictwo jednego węzła inflacji/Fed to **ocena dyskusyjna** *(netto węzły: +1)*.

5. **Napraw krawędzie wokół `gate_tajwan`, `szok_chipow` i `monopol_tsmc`**
   - **Zmiana w `data.js`:** (a) usunąć `szok_chipow -> deindustrializacja_ue (drives)`; (b) przekierować `szok_chipow -> ai_splaca_dlug (blocks)` na `szok_chipow -> plaska_dekada (blocks)`; (c) skrócić etykietę `monopol_tsmc` do „Monopol TSMC na Tajwanie” (usunąć martwe „i wojny celne”, przenosząc cła jako kontekst inflacyjny do `lepka_inflacja` [NOWY]).
   - **Dlaczego:** zdejmuje podwójne liczenie ryzyka Tajwanu z `ai_splaca_dlug` (już wymagającego `gate_tajwan = NIE`), dodaje brakujący hamulec dla `plaska_dekada` (blokada TSMC przekreśla „płaską dekadę bez krachu”), czyści `deindustrializacja_ue` z 3-procentowego szoku globalnego (redukując jej wejścia z 5 do 4) i usuwa martwy wątek ceł z `monopol_tsmc`.
   - **Scenariusze:** `ai_splaca_dlug`, `plaska_dekada`, `deindustrializacja_ue`.
   - **Typ:** podwójne liczenie Tajwanu na `ai_splaca_dlug`, brak hamulca na `plaska_dekada` i martwe „wojny celne” to **błąd pewny**; odpięcie `szok_chipow -> deindustrializacja_ue` to **ocena dyskusyjna** *(netto węzły: 0)*.

6. **Zrównoważ oś `ue`: usuń tautologię `ucieczka_kapitalu_ue` i dodaj alternatywny scenariusz `adaptacja_ue` [NOWY]**
   - **Zmiana w `data.js`:** usunąć `ucieczka_kapitalu_ue` oraz słabą krawędź `bariera_energii -> ucieczka_kapitalu_ue (drives)`, przepinając `drogi_prad_ue -> deindustrializacja_ue (drives)`. Dodać wynik `adaptacja_ue` (`role: "outcome"`, `family: "ue"`, „Adaptacja przemysłowa i zbrojenia UE”) z krawędziami: `zbrojenia_ue -> adaptacja_ue (drives)` oraz hamulcami `drogi_prad_ue -> adaptacja_ue (blocks)`, `nadwyzka_chin -> adaptacja_ue (blocks)`, `surowce_krytyczne -> adaptacja_ue (blocks)`. (Nie podpinać `wojna_open_weight -> adaptacja_ue (drives)`, bo przy `blokada_asml ┤ wojna_open_weight` złamałoby to Niezmiennik 4.) Zaktualizować opis `families.ue` na dwa wykluczające się wyniki.
   - **Dlaczego:** usuwa skrajny pesymistyczny przechył 1-scenariuszowej osi `ue` i eliminuje węzeł przelotowy (`ucieczka_kapitalu_ue` ≈ deindustrializacja) oraz marginalny kanał LNG, zachowując 4 wejścia na obu wynikach UE (zero ostrzeżeń o gęstości).
   - **Scenariusze:** `deindustrializacja_ue`, nowy `adaptacja_ue`.
   - **Typ:** **ocena dyskusyjna** (wysoki zysk symetrii i czytelności przy zerowym bilansie węzłów) *(netto węzły: −1 + 1 = 0)*.

7. **Odchudź `luka_roi`: scal `protesty_nimby` z `bariera_energii` i usuń krawędź miedziową `surowce_krytyczne -> luka_roi`**
   - **Zmiana w `data.js`:** usunąć węzeł 1-in/1-out `protesty_nimby` (przenosząc pozwolenia/NIMBY do opisu `bariera_energii`) oraz krawędź `surowce_krytyczne -> luka_roi (drives)`; zawęzić `surowce_krytyczne` do „Chińskie licencje metali rzadkich”, przenosząc miedź jako wąskie gardło sieci/transformatorów do `bariera_energii`.
   - **Dlaczego:** `protesty_nimby` powiela równoległą ścieżkę `bariera_energii -> luka_roi`, a miedź (~27 t/MW ≈ 0,3 mln USD/MW wobec ~35–50 mln USD/MW hali z GPU = **<1% CapEx**) nie ma istotnego bezpośredniego wpływu na lukę ROI. `luka_roi` spada z 5 wejść DAG (7 z pętlami) do 3 silnych wejść (`gate_roi`, `bariera_energii`, `wojna_open_weight`).
   - **Scenariusze:** `recesja_oczyszczenie`, `dodruk_usd`.
   - **Typ:** przeszacowanie bezpośredniego wpływu miedzi na ROI (<1% CapEx) to **błąd pewny**; scalenie `protesty_nimby` to **ocena dyskusyjna** *(netto węzły: −1)*.

8. **Odwróć przyczynowość w opisie bramki `gate_roi` (z księgowego ROI na realną adopcję AI)**
   - **Zmiana w `data.js`:** przeformułować `gate_roi` z „Czy ROI wyprzedzi amortyzację?” na „Czy firmy monetyzują adopcję AI?”, a gałąź `gate_roi -> skok_produktywnosci` na „TAK: szeroka adopcja” (analogicznie `CZĘŚCIOWO: wolna adopcja`, `NIE: opóźniony zwrot`).
   - **Dlaczego:** obecnie `gate_roi -> skok_produktywnosci` sugeruje, że wysoki zwrot finansowy z GPU *powoduje* skok produktywności gospodarki, podczas gdy kierunek przyczynowości jest odwrotny — i przy tanim open-weight adopcja w firmach może rosnąć nawet przy słabych marżach laboratoriów.
   - **Scenariusze:** `ai_splaca_dlug`, `plaska_dekada`, `recesja_oczyszczenie`, `dodruk_usd`.
   - **Typ:** **błąd pewny** *(netto węzły: 0)*.

9. **Oznacz krawędzie wokół `erozja_podatkow_pracy` jako hipotezę**
   - **Zmiana w `data.js`:** oznaczyć `skok_produktywnosci -> erozja_podatkow_pracy (drives)` oraz `erozja_podatkow_pracy -> ai_splaca_dlug (blocks)` jako hipotezę (np. polem `strength: "hypothesis"` lub prefiksem „Hipoteza:” w `label`/`logic`) i skorygować `hover` `erozja_podatkow_pracy` (PIT obejmuje też zyski kapitałowe, dywidendy i dochody firm osobowych, nie tylko płace).
   - **Dlaczego:** spadek *łącznych* wpływów podatkowych wskutek boomu produktywności w horyzoncie zaledwie 5 lat (2026–2031) jest wysoce niepewny (boomy giełdowe i wzrost zysków historycznie podnosiły wpływy z PIT/CIT), a dziś widnieje z tą samą wagą co twardy deficyt 6,2% PKB.
   - **Scenariusze:** `ai_splaca_dlug`.
   - **Typ:** **ocena dyskusyjna** *(netto węzły: 0)*.

10. **Ujednolić miary PKB w `signals` i odpiąć prognozę `p3` / sygnał podwyżek Fed od `recesja_oczyszczenie`**
    - **Zmiana w `data.js`:** (a) w `ai_splaca_dlug.signals` użyć tej samej serii `PKB r/r` co w `plaska_dekada.signals` (zamiast `kw/kw 4,3% ann.` vs `r/r 2,3%`); (b) przepiąć prognozę `p3` (dalsze podwyżki Fed >4,25% w VI 2027) z `node: "recesja_oczyszczenie"` na nowy `lepka_inflacja` (lub `gate_fed`), a w `recesja_oczyszczenie.signals` zastąpić sam fakt podwyżek stóp wskaźnikiem realnego załamania/krzywej albo obniżyć jego wagę, bo podwyżki przy bezrobociu 4,0% i PKB 4,3% sygnalizują przegrzanie, nie recesję.
    - **Dlaczego:** różne jednostki PKB zapalają jednocześnie „szybki wzrost” i „wzrost umiarkowany” na wykluczających się kartach, a `p3` stoi w sprzeczności z `p1` (gdyby bezrobocie skoczyło do ≥4,5% przed VI 2027, Fed najpewniej wstrzymałby podwyżki).
    - **Scenariusze:** `ai_splaca_dlug`, `plaska_dekada`, `recesja_oczyszczenie`.
    - **Typ:** **błąd pewny** *(netto węzły: 0)*.

*Bilans netto Top 10: **−3 węzły** (z 30 do 27; limit ≤ +3 spełniony z zapasem), **−10 krawędzi** (z 51 do 41), 0 naruszeń niezmienników i 0 ostrzeżeń `validate.js`.*

---

### 3. Audyt krawędzi

| Krawędź | Znak OK? | Siła | Werdykt | Uzasadnienie |
| --- | --- | --- | --- | --- |
| `boom_gpu -> gate_roi (drives)` | TAK | silna | zostaw | Skala ~700+ mld USD CapEx otwiera kluczowy test zwrotu z AI. |
| `boom_gpu -> kredyt_prywatny (drives)` | TAK | silna | zostaw | Potwierdzone danymi BIS/UBS przenoszenie >120 mld USD finansowania hal do SPV. |
| `boom_gpu -> lobbing_agi (drives)` | NIE/słaby | hipoteza | usuń | Motywacją do licencjonowania nie jest amortyzacja GPU, a sam węzeł jest najsłabszą hipotezą mapy. |
| `bariera_energii -> protesty_nimby (drives)` | TAK | umiarkowana | usuń | Realny efekt lokalny, ale `protesty_nimby` to zbędny przekaźnik 1-in/1-out — scalić z `bariera_energii`. |
| `bariera_energii -> luka_roi (drives)` | TAK | silna | zostaw | Kolejki przyłączeniowe i własny gaz realnie opóźniają i podrażają uruchomienie mocy. |
| `bariera_energii -> spowolnienie (drives)` | sporny | umiarkowana | usuń | Omija bramkę i zakłada stabilne marże USA, choć ograniczenie sieci w USA przy braku limitu w Chinach nie daje miękkiego lądowania. |
| `bariera_energii -> ucieczka_kapitalu_ue (drives)` | słaby | hipoteza | usuń | Konkurencja amerykańskich turbin AI o LNG to efekt marginalny wobec cen gazu/ETS/taryf w UE i limitów terminali LNG. |
| `protesty_nimby -> luka_roi (drives)` | TAK | umiarkowana | usuń | Dubluje równoległą ścieżkę `bariera_energii -> luka_roi` i przeładowuje `luka_roi`. |
| `lobbing_agi -> spowolnienie (drives)` | TAK | hipoteza | usuń | Brak dowodów na skuteczność przy deregulacyjnym kursie USA 2025–2026; omija bramkę. |
| `skok_produktywnosci -> ai_splaca_dlug (drives)` | TAK | silna | zostaw | Wyższy wzrost realnego PKB to jedyny nieinflacyjny sposób hamowania długu/PKB (z zastrzeżeniem skali deficytu). |
| `skok_produktywnosci -> erozja_podatkow_pracy (drives)` | TAK | hipoteza | osłab | W 5 lat wpływ automatyzacji na *spadek* całkowitej bazy PIT/składek jest spekulatywny wobec możliwych nowych zawodów i wzrostu płac. |
| `luka_roi -> kredyt_prywatny (drives)` | TAK | silna | zostaw | Opóźnione przychody z AI bezpośrednio podważają zdolność obsługi długu w lewarowanych SPV i NeoClouds. |
| `pulapka_dlugu -> kredyt_prywatny (drives)` | TAK | silna | zostaw | Wysokie rentowności obligacji skarbowych (10Y ~4,93%) podnoszą koszt zmiennoprocentowego finansowania NBFI. |
| `kredyt_prywatny -> krach_capex (drives)` | TAK | umiarkowana | zostaw | Realny wzmacniacz kryzysu, choć SPV (~120 mld USD) to tylko część ~700 mld CapEx finansowanego głównie z gotówki Big Tech. |
| `krach_capex -> gate_fed (drives)` | TAK | silna | zostaw | Bessa skoncentrowanego S&P 500 i załamanie inwestycji wymuszają decyzję reżimową Fed. |
| `pulapka_dlugu -> gate_fed (drives)` | częściowo | silna | zostaw | Wysokie odsetki uruchamiają dylemat Fed, ale opis musi być neutralny, bo wejście do bramki zasila oba jej wyniki. |
| `demografia_klincz -> gate_fed (drives)` | NIE | umiarkowana | przekieruj | Działa pośrednio przez dług i wypycha Fed *od* recesji — przekierować jako `demografia_klincz -> recesja_oczyszczenie (blocks)`. |
| `blokada_asml -> gate_chiny (drives)` | TAK | silna | przekieruj | Po usunięciu zbędnej `gate_chiny` zastąpić bezpośrednim `blokada_asml -> wojna_open_weight (blocks)`. |
| `wojna_open_weight -> luka_roi (drives)` | TAK | silna | zostaw | Komodytyzacja modeli i spadek cen API o 50–80% bezpośrednio tną marże zamkniętych laboratoriów. |
| `wojna_open_weight -> skok_produktywnosci (drives)` | TAK | silna | zostaw | Tanie modele open-weight obniżają barierę wdrożeń AI w 95% firm poza Big Tech. |
| `drogi_prad_ue -> ucieczka_kapitalu_ue (drives)` | TAK | silna | przekieruj | Silny mechanizm, ale przez usunięcie tautologicznego pośrednika podpiąć bezpośrednio `drogi_prad_ue -> deindustrializacja_ue (drives)`. |
| `ucieczka_kapitalu_ue -> deindustrializacja_ue (drives)` | TAK | silna | usuń | Odpływ fabryk z UE to niemal definicja deindustrializacji — zbędny węzeł przelotowy. |
| `nadwyzka_chin -> deindustrializacja_ue (drives)` | TAK | silna | zostaw | Chińska deflacja i subsydiowany eksport (EV, stal, maszyny, OZE) bezpośrednio wypierają przemysł UE. |
| `monopol_tsmc -> gate_tajwan (drives)` | częściowo | umiarkowana | zostaw | Monopol TSMC nie *powoduje* blokady (tarcza krzemowa ją wręcz odstrasza), lecz czyni ją krytyczną — doprecyzować opis i usunąć „wojny celne”. |
| `szok_chipow -> krach_capex (drives)` | TAK | silna | zostaw | Odcięcie 90% topowych chipów AI natychmiast zamraża budowę hal i wywołuje załamanie giełdowe. |
| `szok_chipow -> gate_fed (drives)` | TAK | silna | zostaw | Szok podażowy i wojenne zbrojenia wymuszają klasyczny stagflacyjny wybór Fed. |
| `szok_chipow -> deindustrializacja_ue (drives)` | NIE | hipoteza | usuń | Blokada Tajwanu to globalny kryzys wojenny, nie specyficzna regionalna deindustrializacja UE; niepotrzebnie przeładowuje jej stożek. |
| `surowce_krytyczne -> luka_roi (drives)` | słaby | hipoteza | usuń | 27 t miedzi/MW to ~0,3 mln USD wobec ~35–50 mln USD/MW kosztu hali z GPU (<1% CapEx) — pomijalne dla ROI. |
| `surowce_krytyczne -> deindustrializacja_ue (drives)` | TAK | umiarkowana | zostaw | Chińskie licencje REE i magnesów (91–94% rynku) realnie dławią europejską motoryzację, OZE i przemysł. |
| `gate_roi -> skok_produktywnosci (branch)` | odwrócony | silna | zostaw | Relacja kluczowa, ale przeformułować `gate_roi` z księgowego ROI na adopcję AI, bo to produktywność daje ROI, nie odwrotnie. |
| `gate_roi -> plaska_dekada (branch)` | TAK | silna | zostaw | Kluczowy wariant pośredni (muddle-through) bez fałszywej binarki boom/krach. |
| `gate_roi -> luka_roi (branch)` | TAK | silna | zostaw | Opóźniona adopcja (paradoks Solowa) przy gigantycznym CapEx bezpośrednio tworzy lukę przychodów. |
| `gate_chiny -> spowolnienie (branch)` | NIE | hipoteza | usuń | *Non sequitur*: utrzymanie przewagi sprzętowej nad Chinami nie zatrzymuje wewnętrznego wyścigu amerykańskich gigantów AI. |
| `gate_chiny -> wojna_open_weight (branch)` | TAK | umiarkowana | usuń | Pierwsza fala open-weight (w tym zachodnie modele) już zaszła niezależnie od przyszłej szczelności EUV; zastąpić `boom_gpu -> wojna_open_weight` i `blokada_asml ┤ wojna_open_weight`. |
| `gate_tajwan -> skok_produktywnosci (branch)` | NIE | słaba/sztuczna | osłab | Brak blokady to warunek brzegowy całej mapy (także `plaska_dekada`), nie przyczyna skoku produktywności; istnieje tylko przez wymóg ≥2 gałęzi bramki. |
| `gate_tajwan -> szok_chipow (branch)` | TAK | silna | zostaw | Blokada Tajwanu natychmiast odcina ~90% zaawansowanej produkcji TSMC/CoWoS. |
| `gate_fed -> dodruk_usd (branch)` | TAK | silna | zostaw | Klasyczny wariant dominacji fiskalnej / QE / YCC pod presją długu i kryzysu płynności. |
| `gate_fed -> recesja_oczyszczenie (branch)` | TAK | silna | zostaw | Klasyczny wariant obrony wiarygodności dolara i niezależności Fed kosztem recesji. |
| `bariera_energii -> skok_produktywnosci (blocks)` | TAK | umiarkowana | zostaw | Wąskie gardła sieci spowalniają skalowanie mocy, choć adopcję firm mocniej ogranicza integracja procesów niż moc treningowa. |
| `pulapka_dlugu -> ai_splaca_dlug (blocks)` | TAK | silna | zostaw | Deficyt 6,2% PKB i >1 bln USD odsetek drastycznie podnoszą próg wzrostu potrzebny do stabilizacji długu. |
| `pulapka_dlugu -> plaska_dekada (blocks)` | TAK | silna | zostaw | Przy deficycie 6,2% PKB powolny wzrost 1–2% nie pozwala utrzymać długu pod kontrolą bez ryzyka kryzysu fiskalnego. |
| `demografia_klincz -> ai_splaca_dlug (blocks)` | TAK | silna | zostaw | Rosnące sztywne wydatki na Social Security/Medicare i kurczenie zasobu pracy hamują wyrastanie z długu. |
| `erozja_podatkow_pracy -> ai_splaca_dlug (blocks)` | TAK | hipoteza | osłab | Skala ubytku netto wpływów federalnych do 2031 r. jest dyskusyjna ze względu na opodatkowanie zysków kapitałowych, dywidend i CIT. |
| `szok_chipow -> ai_splaca_dlug (blocks)` | TAK | silna | przekieruj | Redundantna z `gate_tajwan -> skok_produktywnosci (NIE)` i przeładowuje `ai_splaca_dlug`; przekierować na `szok_chipow -> plaska_dekada (blocks)`. |
| `wojna_open_weight -> spowolnienie (blocks)` | TAK | silna | usuń | Redundantna wobec wykluczenia XOR w `gate_chiny` (a po usunięciu `spowolnienie` przestaje być potrzebna). |
| `zbrojenia_ue -> deindustrializacja_ue (blocks)` | TAK | umiarkowana | zostaw | Realny impuls fiskalny (500 mld EUR DE, SAFE, NATO 5%) dla części przemysłu ciężkiego, choć nie obniża cen energii. |
| `dodruk_usd -> luka_roi (feedback, +1)` | NIE | hipoteza | usuń | QE i ujemne realne stopy finansowo ratują SPV i nominalne przychody zamiast zasilać krach kredytowy `kredyt_prywatny -> krach_capex`. |
| `dodruk_usd -> pulapka_dlugu (feedback, +1)` | TAK | silna | zostaw | Realna spirala dominacji fiskalnej (inflacja → premia terminowa bond vigilantes → wyższy koszt długu), z zastrzeżeniem, że pełne YCC dusi rentowności nominalne. |
| `krach_capex -> luka_roi (feedback, +1)` | TAK | silna | zostaw | Procykliczne cięcie budżetów IT w bessie (jak 2001–2002) doraźnie pogłębia lukę przychodów AI. |
| `krach_capex -> bariera_energii (feedback, -1)` | TAK | silna | zostaw | Anulowanie projektów czyści fantomowe kolejki przyłączeniowe w USA, rozładowując korek sieciowy (poprawna pętla równoważąca). |
| `recesja_oczyszczenie -> pulapka_dlugu (feedback, +1)` | NIE (winno −1) | silna | przekieruj | Mechanizm (automatyczne stabilizatory powiększają deficyt) jest mocny, ale dla reżimu `recesja_oczyszczenie` działa równoważąco (`-1`), wypychając Fed ku `dodruk_usd`. |

---

### 4. Pre-mortem scenariuszy

Założenie: jest grudzień 2031 r. i dany scenariusz się ziścił.

1. **`ai_splaca_dlug` (AI stabilizuje dług USA)**
   - *Najważniejsze przyczyny w 2031:* (1) Masowa adopcja agentów/oprogramowania AI w usługach i administracji dająca >1–1,5 pp dodatkowego wzrostu produktywności; (2) **spadek rentowności obligacji i dezinflacja podażowa** ($r < g$, mimo że „Rentowności spadają” jest w `signals`, brak tej strzałki w grafie); (3) **częściowa konsolidacja fiskalna lub porozumienie ws. Social Security** (jak w latach 90.: sam boom IT bez paktów budżetowych 1990/1993/1997 nie ustabilizowałby długu przy deficycie 6,2%).
   - *Brakuje na mapie:* mechanizm dezinflacyjny produktywności ($r < g$) oraz rola polityki fiskalnej Kongresu (jakakolwiek konsolidacja budżetu / dochody celne lub podatkowe).

2. **`plaska_dekada` (Płaska dekada bez krachu)**
   - *Najważniejsze przyczyny w 2031:* (1) Powolne, stopniowe wdrażanie AI (ROI ≈ koszt kapitału); (2) **poduszka gotówkowa rdzennych biznesów Big Tech** (reklama, chmura, oprogramowanie amortyzują odpisy CapEx bez systemowego zarażenia kredytowego — jest tylko w kontrargumencie `krach_capex`, brak w grafie); (3) **brak płynnej alternatywy dla dolara i Treasuries (TINA)** pozwalający USA finansować deficyt mimo stagnacji, oraz brak szoku wojennego na Tajwanie.
   - *Brakuje na mapie:* hamulec `szok_chipow -> plaska_dekada (blocks)`, hamulec `demografia_klincz -> plaska_dekada (blocks)` oraz rola finansowej odporności Big Tech / globalnego popytu na USD.

3. **`recesja_oczyszczenie` (Twarda recesja i oczyszczenie)**
   - *Najważniejsze przyczyny w 2031:* (1) **Lepka inflacja (już 3,7% w XII 2026) i jastrzębi, niezależny Fed (Warsh)** zacieśniający warunki finansowe do momentu pęknięcia kredytu i rynku pracy; (2) załamanie CapEx AI i delewarowanie private credit / SPV; (3) **szok celny / osłabienie konsumenta i rynku pracy USA** (niezależnie od AI).
   - *Brakuje na mapie:* cały węzeł **lepkiej inflacji i jastrzębiego Fed** (`lepka_inflacja` [NOWY]), a także jakiekolwiek poza-AI źródło recesji USA (cła są martwym dopiskiem w `monopol_tsmc`, brak popytu konsumenckiego i nieruchomości komercyjnych).

4. **`dodruk_usd` (Dodruk i presja na dolara)**
   - *Najważniejsze przyczyny w 2031:* (1) Spirala długu i brak kupców na aukcjach obligacji USA (dominacja fiskalna); (2) **utrata niezależności Fed / kapitulacja polityczna pod presją Białego Domu i Kongresu** w obliczu kryzysu kredytowego lub OASI; (3) systemowe zarażenie z rynku obligacji (basis trade) i private credit wymuszające trwałe QE/YCC.
   - *Brakuje na mapie:* kluczowy czynnik różnicujący obie gałęzie `gate_fed` — **presja polityczna vs niezależność Fed** (dziś wyłącznie w tekście `gate_fed.details`) oraz brak jakiegokolwiek hamulca dla `dodruk_usd` (np. `lepka_inflacja`).

5. **`deindustrializacja_ue` (Deindustrializacja i margines UE)**
   - *Najważniejsze przyczyny w 2031:* (1) Trwale drogi prąd i rozdrobnienie regulacyjne UE; (2) chiński dumping przemysłowy i licencje na REE; (3) **amerykański protekcjonizm/cła na europejski eksport (auta, maszyny, farmacja)** oraz **starzenie UE i kryzys fiskalny Francji/Włoch** blokujący absorpcję inwestycji (wzmiankowane w `demografia_klincz.metrics` i `zbrojenia_ue.counterargument`, lecz niepodpięte w grafie).
   - *Brakuje na mapie:* wpływ ceł USA na przemysł UE, podpięcie demografii i fragmentacji długu strefy euro do UE oraz alternatywny scenariusz `adaptacja_ue` [NOWY].

6. **`spowolnienie` (Kontrolowane spowolnienie AI)**
   - *Najważniejsze przyczyny w 2031:* (1) **Malejące przychody ze skalowania samego pre-trainingu (ściana algorytmiczna)** lub dyscyplina kapitałowa inwestorów wygaszająca wyścig o coraz większe klastry; (2) fizyczne limity sieci, transformatorów oraz mocy pakowania TSMC CoWoS/HBM naturalnie rozciągające CapEx w czasie; (3) głośny incydent bezpieczeństwa wymuszający regulacje.
   - *Brakuje na mapie:* najbardziej prawdopodobna przyczyna miękkiego wyhamowania — **plateau skalowania / przesunięcie z gigantycznych klastrów treningowych na efektywną inferencję** oraz dyscyplina kapitałowa Big Tech. Obecne wejścia (`gate_chiny`, `lobbing_agi`) trafiają obok sedna.

---

### 5. Asymetrie i struktura

- **Asymetrie rodzin wyników (`families`):**
  - `usa_ai` (4 scenariusze): zbalansowana tematycznie, ale **skrajnie niesymetryczna pod względem hamulców** (`ai_splaca_dlug` = 5 hamulców, `plaska_dekada` = 1, `recesja_oczyszczenie` = 0, `dodruk_usd` = 0). W widoku użytkownika tworzy to silny wizualny przechył ku kryzysowi.
  - `ue` (1 scenariusz): brak scenariusza alternatywnego — `deindustrializacja_ue` jest jedyną kartą osi, mimo silnego kontrfaktu `zbrojenia_ue`.
  - `tempo` (1 scenariusz): brak alternatywy, `signals: null` (kafelek zawsze wygaszony) i jawna sprzeczność między opisem osi („może zajść razem z innymi scenariuszami”) a treścią `spowolnienie` („bez krachu”, „stabilne marże”).
- **Problemy z bramkami (`gate`):**
  - **Pułapka kierunkowych presji w `gate_fed`:** mechanika `getOutcomeView` (wszystkie wejścia `drives` do bramki trafiają do stożka wsparcia *obu* jej wyników) sprawia, że `recesja_oczyszczenie` i `dodruk_usd` mają 100% identyczny zbiór 18 węzłów wspierających — a presje kierunkowe (jak `demografia_klincz`) fałszywie „napędzają” przeciwny wynik. Czynniki faworyzujące tylko jedną gałąź powinny działać jako `blocks` na drugą gałąź, a nie `drives` do wspólnej bramki.
  - **Sztuczne obejścia przy `spowolnienie`:** ostrzeżenie `validate.js` („podepnij `bariera_energii` i `lobbing_agi` do bramki”) podpowiada złą naprawę, bo te dwa węzły nie mają żadnego związku z pytaniem `gate_chiny` („Czy USA utrzymają kontrolę chipów?”). Źródłem błędu jest wadliwa krawędź `gate_chiny -> spowolnienie`.
  - **Jednostronny szok egzogeniczny w `gate_tajwan`:** ponieważ `validate.js` wymusza ≥2 gałęzie na bramce, brak blokady (`NIE`) podpięto sztucznie pod `skok_produktywnosci`. Jednocześnie w `recesja_oczyszczenie`, `dodruk_usd` i `deindustrializacja_ue` 3-procentowy szok wojenny świeci się w stożku wsparcia na równi z codziennymi faktami (jak deficyt 6,2% PKB).
- **Wątpliwe pętle zwrotne:**
  - `recesja_oczyszczenie -> pulapka_dlugu`: zła polaryzacja (`+1` zamiast `-1`; w rzeczywistości to mechanizm *przełączania reżimu* z recesji na dodruk, a nie samowzmacnianie twardej recesji — chyba że przy założeniu skoku rentowności w recesji wbrew ucieczce do bezpiecznych aktywów).
  - `dodruk_usd -> luka_roi`: wątpliwe domknięcie pętli przez kanał kredytowy SPV (`kredyt_prywatny -> krach_capex`), który QE właśnie łagodzi.
  - `dodruk_usd -> pulapka_dlugu (+1)`: trafna jako spirala premii terminowej (*bond vigilantes*), ale warto doprecyzować, że kłóci się z opisem YCC („kontrola krzywej” tłumi nominalne rentowności, a realny dług maleje kosztem waluty).
- **Węzły przeładowane, sklejone i zbędne (czytelność dla człowieka):**
  - *Przeładowane wejściami:* `luka_roi` (5 DAG + 2 pętle = 7), `ai_splaca_dlug` (5 DAG), `deindustrializacja_ue` (5 DAG). Proponowane Top 10 sprowadza **każdy** węzeł mapy do maksymalnie 4 wejść DAG.
  - *Węzły-sklejki (2 tematy w 1):* `monopol_tsmc` (TSMC + martwe „wojny celne”), `surowce_krytyczne` (geologia miedzi + chińskie licencje REE).
  - *Najtańsze cięcia (minimalna strata wartości wyjaśniającej, duży zysk czytelności):* węzły `lobbing_agi`, `protesty_nimby`, `ucieczka_kapitalu_ue`, `spowolnienie`, `gate_chiny` oraz krawędzie `bariera_energii -> ucieczka_kapitalu_ue`, `surowce_krytyczne -> luka_roi`, `szok_chipow -> deindustrializacja_ue`, `dodruk_usd -> luka_roi`, `szok_chipow -> ai_splaca_dlug`.

---

### 6. Fakty do sprawdzenia

Wyłącznie niespójności wewnętrzne i liczby wątpliwe ilościowo na gruncie samego [data.js](03_skrypty/data.js):

- **Arytmetyka stabilizacji długu w `ai_splaca_dlug.metrics` vs `pulapka_dlugu.metrics`:** `ai_splaca_dlug` twierdzi, że `+0,5 pp produktywności/rok` „może zatrzymać wzrost relacji dług/PKB”. Przy długu publicznym ~100,6% PKB i deficycie **6,2% PKB** (`pulapka_dlugu`) zatrzymanie długu/PKB wymaga wzrostu *nominalnego* PKB >6,2%/rok — czyli przy inflacji ~2% potrzeba realnego wzrostu >4%/rok (+2 pp powyżej trendu, a nie +0,5 pp), chyba że dojdzie do dużych cięć deficytu albo utrzymania inflacji ~3,5–4%.
- **Wpływ miedzi na `luka_roi` w `surowce_krytyczne.metrics`:** podane `~27 t miedzi / 1 MW` to ok. 0,27–0,32 mln USD/MW (przy cenie ~10–12 tys. USD/t), podczas gdy całkowity koszt 1 MW nowoczesnego centrum AI (budynek + zasilanie + GPU) sięga kilkudziesięciu mln USD/MW — zatem miedź stanowi **<1% CapEx** i nie tłumaczy bezpośrednio `luka_roi` (jest wąskim gardłem sieci/transformatorów, nie samej rentowności hal).
- **Niespójne jednostki PKB między `ai_splaca_dlug.signals` a `plaska_dekada.signals`:** pierwsza karta liczy `PKB kw/kw 4,3% ann.` (dając 0,5 punktu za „szybki wzrost”), a rywalizująca karta `PKB r/r 2,3%` (dając 1,0 punktu za „wzrost umiarkowany”) na tej samej dacie `2026-12-13` — wymaga ujednolicenia serii.
- **Rozbieżność bilansu Fed w `forecasts` (`p4`) vs podwyżki stóp (`p3`) i `dodruk_usd.signals`:** `p4` podaje wzrost bilansu Fed `+3,2% r/r` (~+210 mld USD w 2026 r.), podczas gdy w tym samym okresie Fed miał podnosić stopy o `+0,50 pkt` (`p3`), a zmiana 3-miesięczna w `dodruk_usd.signals` wynosi tylko `+0,04%`. Jednoczesne podwyżki stóp i powiększenie bilansu o >200 mld USD w skali roku bez QE wymaga weryfikacji źródłowej serii `FRED WALCL` (czy nie zaszła operacja płynnościowa / błąd liczenia zmiany r/r).
- **Zakres i aktualność `~700–725 mld USD` w `boom_gpu.metrics`:** tekst przypisuje tę kwotę wyłącznie wielkiej czwórce (Amazon, Microsoft, Alphabet, Meta) według planów **„po Q2”** (choć `data.js` jest z `2026-12-13`, a linijkę dalej cytuje dane BEA za **Q3 2026**), tymczasem slug podpiętego URL-a Yahoo Finance wskazuje `magnificent-7-earnings-rush...725-billion`. Do sprawdzenia, czy 725 mld USD to faktycznie tylko 4 spółki i czy nie zaktualizowano tej liczby po wynikach Q3 2026.
- **Nieoznaczona niepewność w `pulapka_dlugu.hover` vs `metrics`:** `hover` podaje jako twardy fakt spadek portfela obligacji USA w Japonii o `~122 mld USD`, co z danych w `metrics` (`1,185 − 1,063 = 122`) wynika z użycia liczby za IX 2026 (`~1,063`), którą same `metrics` oznaczają jako „do sprawdzenia” (od szczytu II 2026 spadek wynosiłby 171–176 mld USD, a wobec VIII 2026: 117 mld USD; ponadto zmiana obejmuje efekt wyceny rynkowej przy wzroście rentowności, nie samą sprzedaż).
- **Uproszczenie udziału „podatków od płac” w `erozja_podatkow_pracy.hover`:** zestawienie „PIT (~50%) + składki (~35%) = 85%” w `hover` sugeruje, że całe 85% pochodzi z pracy najemnej, choć same `metrics` przyznają, że amerykański PIT obejmuje również dywidendy, zyski kapitałowe i dochody firm osobowych (pass-through), co istotnie zmniejsza wrażliwość PIT na przesunięcie z płac na kapitał.
