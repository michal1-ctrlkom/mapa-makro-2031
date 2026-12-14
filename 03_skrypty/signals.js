// WYGENEROWANE przez 03_skrypty/sygnaly.py — nie edytuj recznie. Aktualizacja: python 03_skrypty/sygnaly.py
// Sygnaly = testy progowe na publicznych danych (FRED, Eurostat, Kalshi). To NIE jest prawdopodobienstwo.
// base = odsetek miesiecy od `since`, w ktorych sygnal sie swiecil (choc czesciowo); hist = scenariusz jako calosc.
window.MAP_SIGNALS = {
 "measured": "2026-12-14",
 "generator": "03_skrypty/sygnaly.py",
 "history_from": "2000-01",
 "outcomes": {
  "recesja_oczyszczenie": {
   "lit": 1,
   "of": 4,
   "date": "2026-12-14",
   "items": [
    {
     "name": "Fed podnosi stopy i rynek czeka na kolejną podwyżkę",
     "value": "stopa +0,50 pkt w 12 mies.; Kalshi (KXFEDDECISION-27JAN): podwyżka 81%",
     "threshold": "podwyżki w 12 mies. i >50% szans na kolejną",
     "state": 1,
     "near": false,
     "kind": "koniunktura",
     "src": "https://api.elections.kalshi.com/trade-api/v2/events?series_ticker=KXFEDDECISION&status=open",
     "base": null,
     "since": null,
     "months": 0,
     "en": {
      "name": "The Fed is hiking and the market expects another hike",
      "value": "rate +0.50 pp in 12 mo.; Kalshi (KXFEDDECISION-27JAN): hike 81%",
      "threshold": "hikes over 12 mo. and >50% odds of another"
     }
    },
    {
     "name": "Stres na rynku kredytu",
     "value": "spread HY 3,80% (+1,15 pkt w 3 mies.)",
     "threshold": "HY > 5%; blisko progu: wzrost o ≥1 pkt w 3 mies.",
     "state": 0,
     "near": true,
     "kind": "koniunktura",
     "src": "https://fred.stlouisfed.org/series/BAMLH0A0HYM2",
     "base": 0.0,
     "since": "2024-03",
     "months": 33,
     "en": {
      "name": "Credit-market stress",
      "value": "HY spread 3.80% (+1.15 pp in 3 mo.)",
      "threshold": "HY > 5%; near threshold: rise of ≥1 pp in 3 mo."
     }
    },
    {
     "name": "Rynek pracy słabnie",
     "value": "reguła Sahm −0,03; bezrobocie 4,0% (−0,3 pkt w 6 mies.)",
     "threshold": "Sahm ≥ 0,5; blisko progu: bezrobocie +0,3 pkt w 6 mies.",
     "state": 0,
     "near": false,
     "kind": "koniunktura",
     "src": "https://fred.stlouisfed.org/series/SAHMREALTIME",
     "base": 0.18,
     "since": "2000-01",
     "months": 323,
     "en": {
      "name": "The labour market is weakening",
      "value": "Sahm rule −0.03; unemployment 4.0% (−0.3 pp in 6 mo.)",
      "threshold": "Sahm ≥ 0.5; near threshold: unemployment +0.3 pp in 6 mo."
     }
    },
    {
     "name": "Warunki finansowe się zacieśniają",
     "value": "NFCI −0,42 (+0,12 w 3 mies.; < 0 = luźne)",
     "threshold": "NFCI > 0; blisko progu: wzrost > 0,1 w 3 mies.",
     "state": 0,
     "near": true,
     "kind": "koniunktura",
     "src": "https://fred.stlouisfed.org/series/NFCI",
     "base": 0.093,
     "since": "2000-01",
     "months": 323,
     "en": {
      "name": "Financial conditions are tightening",
      "value": "NFCI −0.42 (+0.12 in 3 mo.; < 0 = loose)",
      "threshold": "NFCI > 0; near threshold: rise > 0.1 in 3 mo."
     }
    }
   ],
   "market": {
    "pl": "Kalshi (KXRECSSNBER-27): recesja USA w 2027 — 29% (rynek prognoz, osobno od sygnałów)",
    "en": "Kalshi (KXRECSSNBER-27): US recession in 2027 — 29% (prediction market, separate from the signals)"
   }
  },
  "dodruk_usd": {
   "lit": 0,
   "of": 5,
   "date": "2026-12-14",
   "items": [
    {
     "name": "Bilans Fed rośnie (QE)",
     "value": "+0,04% w 3 mies.",
     "threshold": "> +2% w 3 mies.",
     "state": 0,
     "near": false,
     "kind": "koniunktura",
     "src": "https://fred.stlouisfed.org/series/WALCL",
     "base": 0.333,
     "since": "2003-03",
     "months": 285,
     "en": {
      "name": "The Fed balance sheet is growing (QE)",
      "value": "+0.04% in 3 mo.",
      "threshold": "> +2% in 3 mo."
     }
    },
    {
     "name": "Rynek oczekuje inflacji",
     "value": "breakeven 10 lat 2,09% (−0,27 pkt w 3 mies.)",
     "threshold": "> 2,6% lub +0,3 pkt w 3 mies.",
     "state": 0,
     "near": false,
     "kind": "koniunktura",
     "src": "https://fred.stlouisfed.org/series/T10YIE",
     "base": 0.141,
     "since": "2003-04",
     "months": 284,
     "en": {
      "name": "The market expects inflation",
      "value": "10-year breakeven 2.09% (−0.27 pp in 3 mo.)",
      "threshold": "> 2.6% or +0.3 pp in 3 mo."
     }
    },
    {
     "name": "Dolar słabnie",
     "value": "indeks dolara +5,5% w 3 mies.",
     "threshold": "< −3% w 3 mies.",
     "state": 0,
     "near": false,
     "kind": "koniunktura",
     "src": "https://fred.stlouisfed.org/series/DTWEXBGS",
     "base": 0.121,
     "since": "2006-04",
     "months": 248,
     "en": {
      "name": "The dollar is weakening",
      "value": "dollar index +5.5% in 3 mo.",
      "threshold": "< −3% in 3 mo."
     }
    },
    {
     "name": "Rynek oczekuje obniżek stóp",
     "value": "Kalshi (KXFEDDECISION-27JAN): obniżka 1%",
     "threshold": "> 50%",
     "state": 0,
     "near": false,
     "kind": "koniunktura",
     "src": "https://api.elections.kalshi.com/trade-api/v2/events?series_ticker=KXFEDDECISION&status=open",
     "base": null,
     "since": null,
     "months": 0,
     "en": {
      "name": "The market expects rate cuts",
      "value": "Kalshi (KXFEDDECISION-27JAN): cut 1%",
      "threshold": "> 50%"
     }
    },
    {
     "name": "Szok płynności (faza I)",
     "value": "VIX 23,2; spread HY 3,80%",
     "threshold": "VIX > 30 i HY > 5%; blisko progu: VIX > 25",
     "state": 0,
     "near": false,
     "kind": "koniunktura",
     "src": "https://fred.stlouisfed.org/series/VIXCLS",
     "base": 0.0,
     "since": "2023-12",
     "months": 36,
     "en": {
      "name": "Liquidity shock (phase I)",
      "value": "VIX 23.2; HY spread 3.80%",
      "threshold": "VIX > 30 and HY > 5%; near threshold: VIX > 25"
     }
    }
   ]
  },
  "plaska_dekada": {
   "lit": 3,
   "of": 5,
   "date": "2026-12-14",
   "items": [
    {
     "name": "Wzrost umiarkowany",
     "value": "PKB r/r 2,3%",
     "threshold": "PKB r/r 1–2,5%",
     "state": 1,
     "near": false,
     "kind": "koniunktura",
     "src": "https://fred.stlouisfed.org/series/GDPC1",
     "base": 0.443,
     "since": "2000-01",
     "months": 323,
     "en": {
      "name": "Moderate growth",
      "value": "GDP y/y 2.3%",
      "threshold": "GDP y/y 1–2.5%"
     }
    },
    {
     "name": "Bezrobocie stabilne",
     "value": "4,0% (−0,3 pkt w 6 mies.)",
     "threshold": "zmiana w 6 mies. w granicach ±0,3 pkt",
     "state": 1,
     "near": false,
     "kind": "koniunktura",
     "src": "https://fred.stlouisfed.org/series/UNRATE",
     "base": 0.567,
     "since": "2000-01",
     "months": 323,
     "en": {
      "name": "Stable unemployment",
      "value": "4.0% (−0.3 pp in 6 mo.)",
      "threshold": "6-month change within ±0.3 pp"
     }
    },
    {
     "name": "Spokojny rynek kredytu",
     "value": "spread HY 3,80% (+1,15 pkt w 3 mies.)",
     "threshold": "HY < 4,5% i zmiana w 3 mies. < +0,5 pkt",
     "state": 0,
     "near": false,
     "kind": "koniunktura",
     "src": "https://fred.stlouisfed.org/series/BAMLH0A0HYM2",
     "base": 0.879,
     "since": "2024-03",
     "months": 33,
     "en": {
      "name": "Calm credit market",
      "value": "HY spread 3.80% (+1.15 pp in 3 mo.)",
      "threshold": "HY < 4.5% and 3-mo. change < +0.5 pp"
     }
    },
    {
     "name": "Produktywność w normie",
     "value": "produktywność r/r 2,4%",
     "threshold": "1–2,5% r/r",
     "state": 1,
     "near": false,
     "kind": "trend",
     "src": "https://fred.stlouisfed.org/series/OPHNFB",
     "base": 0.452,
     "since": "2000-01",
     "months": 323,
     "en": {
      "name": "Productivity in the normal range",
      "value": "productivity y/y 2.4%",
      "threshold": "1–2.5% y/y"
     }
    },
    {
     "name": "Inflacja umiarkowana",
     "value": "CPI 3,7% (bazowa 2,9%)",
     "threshold": "CPI 2–3,5%",
     "state": 0,
     "near": false,
     "kind": "koniunktura",
     "src": "https://fred.stlouisfed.org/series/CPIAUCSL",
     "base": 0.433,
     "since": "2000-01",
     "months": 323,
     "en": {
      "name": "Moderate inflation",
      "value": "CPI 3.7% (core 2.9%)",
      "threshold": "CPI 2–3.5%"
     }
    }
   ],
   "hist": {
    "used": 4,
    "lit": 3,
    "share": 0.263,
    "since": "2000-01",
    "months": 323
   }
  },
  "ai_splaca_dlug": {
   "lit": 0,
   "of": 4,
   "date": "2026-12-14",
   "items": [
    {
     "name": "Skok produktywności",
     "value": "produktywność r/r 2,4%",
     "threshold": "> 2,5%; blisko progu: > 2%",
     "state": 0,
     "near": true,
     "kind": "trend",
     "src": "https://fred.stlouisfed.org/series/OPHNFB",
     "base": 0.307,
     "since": "2000-01",
     "months": 323,
     "en": {
      "name": "Productivity jump",
      "value": "productivity y/y 2.4%",
      "threshold": "> 2.5%; near threshold: > 2%"
     }
    },
    {
     "name": "Szybki wzrost bez inflacji",
     "value": "PKB r/r 2,3%; CPI bazowa 2,9%",
     "threshold": "PKB r/r > 3% i bazowa < 2,5%; blisko progu: sam PKB r/r > 3%",
     "state": 0,
     "near": false,
     "kind": "koniunktura",
     "src": "https://fred.stlouisfed.org/series/GDPC1",
     "base": 0.195,
     "since": "2000-01",
     "months": 323,
     "en": {
      "name": "Fast growth without inflation",
      "value": "GDP y/y 2.3%; core CPI 2.9%",
      "threshold": "GDP y/y > 3% and core < 2.5%; near threshold: GDP y/y > 3% alone"
     }
    },
    {
     "name": "Rentowności spadają",
     "value": "10 lat 4,93% (−0,02 pkt w 3 mies.)",
     "threshold": "spadek o ≥0,25 pkt w 3 mies.",
     "state": 0,
     "near": false,
     "kind": "koniunktura",
     "src": "https://fred.stlouisfed.org/series/DGS10",
     "base": 0.297,
     "since": "2000-01",
     "months": 323,
     "en": {
      "name": "Yields are falling",
      "value": "10-year 4.93% (−0.02 pp in 3 mo.)",
      "threshold": "a fall of ≥0.25 pp in 3 mo."
     }
    },
    {
     "name": "Dług/PKB przestaje rosnąć",
     "value": "dług federalny w rękach publicznych 97,4% PKB, +2,8 pkt r/r (2026-Q2)",
     "threshold": "zmiana r/r ≤ 0; blisko progu: < +1 pkt",
     "state": 0,
     "near": false,
     "kind": "trend",
     "src": "https://fred.stlouisfed.org/series/FYGFGDQ188S",
     "base": 0.288,
     "since": "2000-01",
     "months": 323,
     "en": {
      "name": "Debt/GDP stops rising",
      "value": "federal debt held by the public 97.4% of GDP, +2.8 pp y/y (2026-Q2)",
      "threshold": "y/y change ≤ 0; near threshold: < +1 pp"
     }
    }
   ]
  },
  "adaptacja_ue": {
   "lit": 0,
   "of": 4,
   "date": "2026-12-14",
   "items": [
    {
     "name": "Udział przemysłu w gospodarce trzyma się",
     "value": "przetwórstwo 15,56% wartości dodanej strefy euro, −0,84 pkt w 5 lat (do 2026-Q3)",
     "threshold": "zmiana 5 lat ≥ 0; blisko progu: > −0,5 pkt",
     "state": 0,
     "near": false,
     "kind": "trend",
     "src": "https://ec.europa.eu/eurostat/databrowser/view/namq_10_a10/default/table",
     "base": 0.229,
     "since": "2000-10",
     "months": 314,
     "en": {
      "name": "Industry's share of the economy holds",
      "value": "manufacturing 15.56% of euro-area value added, −0.84 pp over 5 years (to 2026-Q3)",
      "threshold": "5-year change ≥ 0; near threshold: > −0.5 pp"
     }
    },
    {
     "name": "Produkcja Niemiec rośnie",
     "value": "−2,6% r/r (2026-10)",
     "threshold": "> 0% r/r",
     "state": 0,
     "near": false,
     "kind": "koniunktura",
     "src": "https://ec.europa.eu/eurostat/databrowser/view/sts_inpr_m/default/table",
     "base": 0.588,
     "since": "2000-01",
     "months": 323,
     "en": {
      "name": "German output is growing",
      "value": "−2.6% y/y (2026-10)",
      "threshold": "> 0% y/y"
     }
    },
    {
     "name": "Produkcja strefy euro rośnie",
     "value": "−0,9% r/r (2026-09)",
     "threshold": "> 0% r/r",
     "state": 0,
     "near": false,
     "kind": "koniunktura",
     "src": "https://ec.europa.eu/eurostat/databrowser/view/sts_inpr_m/default/table",
     "base": 0.622,
     "since": "2000-01",
     "months": 323,
     "en": {
      "name": "Euro-area output is growing",
      "value": "−0.9% y/y (2026-09)",
      "threshold": "> 0% y/y"
     }
    },
    {
     "name": "Chemia energochłonna odbija",
     "value": "indeks 78,0 (2021 = 100), −0,8% r/r (2026-09)",
     "threshold": "> 0% r/r",
     "state": 0,
     "near": false,
     "kind": "koniunktura",
     "src": "https://ec.europa.eu/eurostat/databrowser/view/sts_inpr_m/default/table",
     "base": 0.545,
     "since": "2000-01",
     "months": 323,
     "en": {
      "name": "Energy-intensive chemicals rebound",
      "value": "index 78.0 (2021 = 100), −0.8% y/y (2026-09)",
      "threshold": "> 0% y/y"
     }
    }
   ]
  },
  "deindustrializacja_ue": {
   "lit": 4,
   "of": 4,
   "date": "2026-12-14",
   "items": [
    {
     "name": "Udział przemysłu w gospodarce maleje",
     "value": "przetwórstwo 15,56% wartości dodanej strefy euro, −0,84 pkt w 5 lat (do 2026-Q3)",
     "threshold": "spadek o ≥ 0,5 pkt w 5 lat; blisko progu: jakikolwiek spadek",
     "state": 1,
     "near": false,
     "kind": "trend",
     "src": "https://ec.europa.eu/eurostat/databrowser/view/namq_10_a10/default/table",
     "base": 0.627,
     "since": "2000-10",
     "months": 314,
     "en": {
      "name": "Industry's share of the economy is shrinking",
      "value": "manufacturing 15.56% of euro-area value added, −0.84 pp over 5 years (to 2026-Q3)",
      "threshold": "a fall of ≥ 0.5 pp over 5 years; near threshold: any fall"
     }
    },
    {
     "name": "Produkcja Niemiec spada",
     "value": "−2,6% r/r (2026-10)",
     "threshold": "< 0% r/r",
     "state": 1,
     "near": false,
     "kind": "koniunktura",
     "src": "https://ec.europa.eu/eurostat/databrowser/view/sts_inpr_m/default/table",
     "base": 0.399,
     "since": "2000-01",
     "months": 323,
     "en": {
      "name": "German output is falling",
      "value": "−2.6% y/y (2026-10)",
      "threshold": "< 0% y/y"
     }
    },
    {
     "name": "Produkcja strefy euro spada",
     "value": "−0,9% r/r (2026-09)",
     "threshold": "< 0% r/r",
     "state": 1,
     "near": false,
     "kind": "koniunktura",
     "src": "https://ec.europa.eu/eurostat/databrowser/view/sts_inpr_m/default/table",
     "base": 0.372,
     "since": "2000-01",
     "months": 323,
     "en": {
      "name": "Euro-area output is falling",
      "value": "−0.9% y/y (2026-09)",
      "threshold": "< 0% y/y"
     }
    },
    {
     "name": "Chemia energochłonna poniżej 2021",
     "value": "indeks 78,0 (2021 = 100), −0,8% r/r (2026-09)",
     "threshold": "indeks < 85",
     "state": 1,
     "near": false,
     "kind": "trend",
     "src": "https://ec.europa.eu/eurostat/databrowser/view/sts_inpr_m/default/table",
     "base": 0.303,
     "since": "2000-01",
     "months": 323,
     "en": {
      "name": "Energy-intensive chemicals below 2021",
      "value": "index 78.0 (2021 = 100), −0.8% y/y (2026-09)",
      "threshold": "index < 85"
     }
    }
   ],
   "hist": {
    "used": 4,
    "lit": 4,
    "share": 0.134,
    "since": "2000-10",
    "months": 314
   }
  }
 }
};
