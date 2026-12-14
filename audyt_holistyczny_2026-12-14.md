# Audyt holistyczny mapy (2026-12-14)

> **Zakres:** cała mapa po dodaniu kanału USA → UE i węzła „Utrata etatów biurowych”, przed scaleniem gałęzi `mapa/praca-biurowa`.
> **Metoda:** skrypt sprawdzający źródła, limity czytelności i równowagę scenariuszy + przegląd danych bieżących (FRED, EIA, CBO). Walidator: 7/7.
> **Status:** 3 obszary wdrożone na tej samej gałęzi.

## Wynik w skrócie

| Obszar | Problem | Co zrobione |
|---|---|---|
| 1. Ropa i Bliski Wschód | Największa luka: od 28 II 2026 trwa wojna z Iranem i blokada cieśniny Ormuz, a mapa nie miała ropy. Brent 101 USD (rok wcześniej 63, szczyt 138), energia w CPI USA +14,1% r/r, gaz w UE 2,6×. „Lepka inflacja” była faktem bez wyjaśnienia. | Nowy fakt `szok_naftowy` → bramka Fed (wyzwalacz stagflacyjny, silna) i → deindustrializacja UE (gaz LNG, silna). Opisy „Lepka inflacja”, bramki Fed i deindustrializacji uzupełnione. |
| 2. Jakość źródeł | 16 z 31 węzłów miało źródła będące stronami głównymi (rand.org, bis.org, commission.europa.eu, bruegel.org, cbo.gov, nber.org, openrouter.ai) — nie dało się sprawdzić liczb. Etap 3 raportu spójności był niedokończony. Trzy etykiety łamały limity (w tym moja: 6 słów). | 0 ogólnych źródeł: konkretne dokumenty (Raport Draghiego, SAFE, Federal Register, SIA/BCG, NBER w31161, BIS 2024 rozdz. III, komunikat FOMC, CBO 61882, Epoch). Walidator ostrzega teraz o stronie głównej zamiast dokumentu, etykiecie >5 słów lub z nawiasem i strzałce >3 słów (Etap 3.1–3.2). Etykiety poprawione. |
| 3. „Płaska dekada” | Scenariusz domyślny miał najsłabsze uzasadnienie w grafie: 2 przyczyny (bramka ROI, boom GPU), 0 prognoz. | Dodane przyczyny: demografia → płaska dekada (umiarkowana; CBO: wzrost potencjalny 2,1% → 1,8%, aktywność zawodowa 62,5% → 61,9%) i bariera energii → płaska dekada (hipoteza). Metryka: bazowa prognoza CBO (PKB śr. 1,8% w 2027–2036) sama wygląda jak płaska dekada. |

## Co jest w porządku
- Logika: 7 niezmienników, brak podwójnego liczenia przy bramkach, pętle z poprawnym znakiem.
- Każda metryka z liczbą ma przynajmniej jedno źródło.
- Siły strzałek rozłożone sensownie: 16 silnych, 25 umiarkowanych, 8 hipotez.

## Co zostaje (nie wdrożone, do decyzji)
- **Gęstość:** deindustrializacja UE ma 7 wejść, adaptacja UE i płaska dekada po 5 (ostrzeżenie walidatora). Wynik UE zbiera wiele nacisków naraz — ewentualnie pogrupować fakty energetyczne (prąd, gaz/ropa, surowce) w jeden mechanizm „koszt energii i surowców w UE”.
- **Prognozy:** „Płaska dekada” i „Adaptacja przemysłu UE” nie mają żadnego pytania w dzienniku.
- **Ropa jako prognoza:** pytanie o otwarcie cieśniny Ormuz (np. ruch statków ≥ 50% normy do 30 VI 2027) dobrze rozliczałoby nowy węzeł.
- **Linki do sprawdzenia ręcznie** (serwery blokują automaty, kod 403): CSIS (gate_tajwan), CBO, SIA/BCG (PDF otwierał się poprawnie).
- **Stan cieśniny Ormuz:** źródła różnią się (od kilku do ok. 20% przedwojennego ruchu) — warto sprawdzić w IMF PortWatch przy następnym pomiarze.
