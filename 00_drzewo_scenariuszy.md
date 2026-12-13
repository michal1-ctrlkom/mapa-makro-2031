# Drzewo rozwidleń i scenariusze (2026–2031) — Warstwa 2

> **Status:** Szkic logiczny (Faza 1). Po opracowaniu węzłów `01`–`06` zweryfikujemy prawdopodobieństwa, uzupełnimy progi liczbowe sygnałów i poddamy całość recenzji spójności (EGM).
> **Warstwa 1 (siły i mechanizmy):** [[00_mapa_sil]]

---

## 3 główne osie rozwidlenia (Bifurkacje)

Zamiast zgadywać „jedną przyszłość”, sprowadzamy niepewność do 3 pytań rozwidlających:

1. **Oś A — Produktywność vs Dług** *(węzły [[04_technologia_i_ai]] × [[02_dlug_i_waluty]] × [[01_demografia]])*
   - **A1 (Przełom):** AI i automatyzacja przekładają się na realny, szeroki wzrost produktywności w gospodarce przed 2029 r.
   - **A2 (Rozczarowanie / opóźnienie):** Gigantyczne nakłady na AI zwracają się wolniej niż oczekiwano; dług i demografia rosną szybciej niż PKB.
2. **Oś B — Rywalizacja kontrolowana vs Ostry szok** *(węzły [[05_geopolityka_i_handel]] × [[06_klimat_i_lancuchy_dostaw]])*
   - **B1 (Zarządzane tarcie):** Cła, sankcje i zbrojenia są wysokie, ale bez gwałtownego zerwania kluczowych szlaków i bez dużego konfliktu o Tajwan/NATO.
   - **B2 (Szok systemowy):** Gwałtowna eskalacja geopolityczna lub kryzys zaufania do obligacji skarbowych wymusza nagły reset handlu i reguł finansowych.
3. **Oś C — Fizyczna podaż energii** *(węzły [[03_energia_i_surowce]] × [[06_klimat_i_lancuchy_dostaw]])*
   - **C1 (Nadąża):** Rozbudowa mocy (gaz, atom, OZE + magazyny) i sieci zdejmuje wąskie gardło.
   - **C2 (Wąskie gardło):** Brak mocy, sieci i surowców dusi przemysł i centra danych; rozjazd między regionami z tanią energią a Europą.

---

## Drzewo logiczne rozwidleń

```mermaid
flowchart TD
    Start["Stan wyjściowy 2026"] --> B{"Oś B: Czy dochodzi do<br/>ostrego szoku geopolitycznego<br/>lub kryzysu długu?"}

    B -->|"TAK (B2)"| S4["Scenariusz 4:<br/>Ostry szok i reset reguł"]
    B -->|"NIE – tarcie kontrolowane (B1)"| A{"Oś A: Czy AI dowozi<br/>realny skok produktywności<br/>szybciej niż rośnie dług?"}

    A -->|"TAK (A1)"| C{"Oś C: Czy energia i sieci<br/>nadążają za popytem?"}
    A -->|"NIE (A2)"| S2["Scenariusz 2:<br/>Zimna fragmentacja<br/>i stagflacja"]

    C -->|"TAK (C1)"| S1["Scenariusz 1:<br/>Technologiczna ucieczka<br/>do przodu"]
    C -->|"NIE (C2)"| S3["Scenariusz 3:<br/>Wąskie gardło fizyczne<br/>(świat dwóch prędkości)"]
```

---

## 4 robocze scenariusze na 2031 r.

### Scenariusz 1: „Technologiczna ucieczka do przodu” *(B1 + A1 + C1)*
- **Logika:** Wzrost produktywności z AI i robotyki równoważy braki demograficzne i pozwala stopniowo „wyrastać” z długu; energia nadąża.
- **Kto wygrywa / traci:** Wygrywają gospodarki z kapitałem, tanią energią i skalą wdrożeń AI; państwa wolniej adaptujące się tracą względnie, ale globalny tort rośnie.
- **Główny warunek kruchości:** Wymaga jednoczesnego sukcesu AI, energetyki i braku dużego konfliktu — historycznie trudne zgranie.

### Scenariusz 2: „Zimna fragmentacja i stagflacja” *(B1 + A2)*
- **Logika:** Brak wielkiej wojny, ale permanentne cła, wysokie zbrojenia i starzenie społeczeństw przy rozczarowującym tempie monetyzacji AI. Podwyższona inflacja lub represja finansowa (stopy poniżej inflacji, by zjadać dług).
- **Kto wygrywa / traci:** Wygrywają aktywa realne, surowce i sektory zbrojeniowe/infrastrukturalne; traci klasa średnia i zadłużone państwa bez własnej bazy surowcowej.
- **Główny warunek kruchości:** Wieloletnia stagflacja podbija napięcia w [[06_klimat_i_lancuchy_dostaw]] i może zepchnąć świat do Scenariusza 4.

### Scenariusz 3: „Wąskie gardło fizyczne — świat dwóch prędkości” *(B1 + A1 + C2)*
- **Logika:** Technologia AI działa świetnie, ale zderza się ze ścianą fizyki: brakuje transformatorów, sieci, stabilnej mocy i miedzi.
- **Kto wygrywa / traci:** Przewagę przejmują regiony z tanią, stabilną energią i luźniejszymi regulacjami inwestycyjnymi; regiony z drogą energią (np. część UE) przechodzą przyspieszoną deindustrializację.

### Scenariusz 4: „Ostry szok i reset reguł” *(B2)*
- **Logika:** Pęka jedno z głównych ogniw: blokada/kryzys wokół Tajwanu, bezpośrednia eskalacja w Europie albo kryzys zaufania do obligacji USA/dużego kraju G7.
- **Konsekwencje:** Gwałtowne zerwanie łańcuchów dostaw (szczególnie półprzewodników), kontrola kapitału, skokowa inflacja, przyspieszona przebudowa systemu walutowego i handlowego.

---

## Tablica sygnałów wczesnego ostrzegania *(do wypełnienia w Fazie 2)*

Każdy opracowany węzeł dopisze tu 2–3 **mierzalne wskaźniki** (z konkretnym progiem i źródłem), po których co kwartał poznamy, w którą gałąź skręca świat:

| Oś / Scenariusz | Wskaźnik (co mierzymy) | Próg ostrzegawczy | Źródło danych | Powiązany węzeł |
|---|---|---|---|---|
| Oś A (AI vs Dług) | *do uzupełnienia* | *do uzupełnienia* | *do uzupełnienia* | [[04_technologia_i_ai]], [[02_dlug_i_waluty]] |
| Oś B (Geopolityka) | *do uzupełnienia* | *do uzupełnienia* | *do uzupełnienia* | [[05_geopolityka_i_handel]] |
| Oś C (Energia) | *do uzupełnienia* | *do uzupełnienia* | *do uzupełnienia* | [[03_energia_i_surowce]] |
| Stabilność społeczna | *do uzupełnienia* | *do uzupełnienia* | *do uzupełnienia* | [[06_klimat_i_lancuchy_dostaw]] |
