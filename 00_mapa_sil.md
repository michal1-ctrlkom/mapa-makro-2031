# Mapa głównych sił (2026–2031) — Warstwa 1

> **Status:** Szkic logiczny (Faza 1). Liczby, tło historyczne i źródła uzupełniamy węzeł po węźle w Fazie 2.
> **Widok graficzny:** otwórz [[mapa.canvas]] w Obsidianie.
> **Warstwa 2 (rozwidlenia i scenariusze):** [[00_drzewo_scenariuszy]]

---

## 6 głównych sił napędowych

| Nr | Węzeł | Główny mechanizm (w jednym zdaniu) | Status Fazy 2 |
|---|---|---|---|
| 01 | [[01_demografia\|Demografia i rynek pracy]] | Starzenie się Europy, Chin i części Azji kurczy podaż pracy i napędza sztywne wydatki publiczne. | `[ ] szkic` |
| 02 | [[02_dlug_i_waluty\|Dług publiczny, inflacja i waluty]] | Wysokie zadłużenie państw + wyższe stopy procentowe zawężają pole manewru rządów i testują dominację dolara. | `[ ] szkic` |
| 03 | [[03_energia_i_surowce\|Energia, sieci i surowce krytyczne]] | Fizyczna dostępność taniej mocy elektrycznej, sieci przesyłowych i metali limituje tempo rozwoju AI i przemysłu. | `[ ] szkic` |
| 04 | [[04_technologia_i_ai\|Technologia, AI i produktywność]] | Jedyny czynnik zdolny realnie podnieść produktywność i „przeróść” dług, ale ekstremalnie kapitało- i energochłonny. | `[ ] szkic` |
| 05 | [[05_geopolityka_i_handel\|Geopolityka, bloki sił i handel]] | Rywalizacja USA–Chiny, bezpieczeństwo Europy i cła dublują łańcuchy dostaw i podnoszą koszty globalnej gospodarki. | `[ ] szkic` |
| 06 | [[06_klimat_i_lancuchy_dostaw\|Klimat, szoki fizyczne i polityka wewnętrzna]] | Koszty ekstremów pogodowych, transformacji i polaryzacji wyborczej wyznaczają polityczną granicę tego, co rządy mogą zrobić. | `[ ] szkic` |

---

## Graf połączeń przyczynowo-skutkowych

```mermaid
flowchart LR
    D["01 Demografia"] -->|"podbija wydatki socjalne (+)"| F["02 Dług i waluty"]
    D -->|"wymusza automatyzację (+)"| T["04 Technologia i AI"]
    D -->|"osłabia potencjał państw (-)"| G["05 Geopolityka i handel"]

    G -->|"zbrojenia i subsydia (+)"| F
    G -->|"sankcje, cła, kontrola surowców"| E["03 Energia i surowce"]
    G -->|"kontrola chipów / TSMC"| T

    T -->|"głód mocy centrów danych (+)"| E
    T -->|"wzrost PKB / produktywności (-)"| F

    E -->|"fizyczny limit mocy i cen"| T
    E -->|"szoki cenowe / inflacja (+)"| F
    E -->|"koszty życia / przemysłu"| K["06 Klimat i polityka wewn."]

    F -->|"koszt kapitału ogranicza CapEx (-)"| E
    F -->|"presja cięć / podatków"| K

    K -->|"polaryzacja / zwrot protekcjonistyczny"| G
    K -->|"koszty ubezpieczeń i transformacji"| E
```

---

## Najważniejsze pętle sprzężeń zwrotnych (do zbadania w Fazie 2)

1. **Wyścig „AI kontra Dług”:** [[01_demografia]] + [[05_geopolityka_i_handel]] nieustannie pompują [[02_dlug_i_waluty]]. Jedyną bezbolesną drogą wyjścia bez wysokiej inflacji lub kryzysu jest skok produktywności z [[04_technologia_i_ai]].
2. **Hamulec fizyczny:** [[04_technologia_i_ai]] wymaga ogromnych nakładów na [[03_energia_i_surowce]] (sieci, elektrownie, miedź), ale wysokie stopy w [[02_dlug_i_waluty]] i spory w [[05_geopolityka_i_handel]] spowalniają budowę tej infrastruktury.
3. **Pętla polityczna:** Wyższe koszty życia (z [[03_energia_i_surowce]] i [[02_dlug_i_waluty]]) wzmacniają polaryzację w [[06_klimat_i_lancuchy_dostaw]], co popycha rządy ku cłom i populizmowi w [[05_geopolityka_i_handel]] — a to zwrotnie podbija inflację i dług.

---

## Pytania do analizy tego szkicu (przed startem Fazy 2)
- Czy którejś kluczowej siły globalnej brakuje jako osobnego węzła? (np. czy **Polityka wewnętrzna / spójność społeczna** powinna zostać z [[06_klimat_i_lancuchy_dostaw]], czy być osobnym węzłem `07`?)
- Która strzałka na diagramie wydaje Ci się najbardziej dyskusyjna lub nieintuicyjna?
- Od którego węzła (`01`–`06`) chcesz zacząć Fazę 2?
