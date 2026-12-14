# NARZEDZIE: media (mapa-makro-2031)
# PROGRAM:   Python 3, bez bibliotek zewnetrznych (pobiera przez curl)
# CO ROBI:   Warstwa "Trending News": wyswietlenia angielskiej Wikipedii (tylko ludzie) dla hasel kazdego wezla,
#            ostatnie 7 dni vs srednia tygodniowa z 4 poprzednich tygodni; zapisuje 03_skrypty/media.js
# URUCHOM:   python 03_skrypty/media.py            (pobiera swieze dane, ok. 2-3 min: Wikimedia ogranicza tempo)
#            python 03_skrypty/media.py --offline  (liczy z ostatnio pobranych danych)
# ZALEZY:    internet, curl; surowe dane w 02_robocze/media/<rrrr-mm-dd>/ (poza gitem)
# REJESTR:   C:\Projekty\narzedzia\REJESTR.md (wiersz "media") + README.md projektu
#
# Miara = PRZYROST uwagi (ile razy wiecej czytan niz zwykle), nie waznosc i nie prawdopodobienstwo.
# Wezel bez sensownego hasla (abstrakcyjny) nie jest mierzony — lepiej nic niz szum.
import datetime as dt, json, os, statistics, subprocess, sys, time, urllib.parse

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(HERE)
CACHE = os.path.join(ROOT, "02_robocze", "media")
OUT = os.path.join(HERE, "media.js")
API = "https://wikimedia.org/api/rest_v1/metrics/pageviews/per-article/en.wikipedia/all-access/user/"
UA = "mapa-makro-2031 media script (public research map)"
RISING = 1.15   # przyrost od ktorego wezel liczy sie jako "rosnacy temat"
TOP_N = 8
MIN_BASE = 300  # haslo z mniej niz ~300 czytan tygodniowo to szum (pojedyncze osoby), pomijamy

# Kazde haslo nalezy do jednego wezla (bez liczenia tego samego dwa razy). None = nie mierzymy.
H = {
    "boom_gpu": ["AI_boom", "Nvidia", "Data_center"],
    "bariera_energii": ["Electrical_grid", "Electric_power_transmission"],
    "pulapka_dlugu": ["National_debt_of_the_United_States", "National_debt_of_Japan"],
    "blokada_asml": ["ASML_Holding", "Extreme_ultraviolet_lithography"],
    "demografia_klincz": ["Social_Security_(United_States)", "Social_Security_Trust_Fund"],
    "lepka_inflacja": ["Inflation", "Core_inflation"],
    "presja_na_fed": ["Kevin_Warsh", "Lisa_Cook"],
    "drogi_prad_ue": None,
    "szok_naftowy": ["Strait_of_Hormuz", "Price_of_oil", "Brent_Crude"],
    "cla_usa_ue": ["Tariffs_in_the_second_Trump_administration", "European_Union–United_States_relations"],
    "monopol_tsmc": ["TSMC"],
    "surowce_krytyczne": ["Rare-earth_element", "Copper"],
    "slabosc_chin": ["Chinese_property_sector_crisis_(2020–present)", "Local_government_financing_vehicle"],
    "zbrojenia_ue": ["NATO", "Common_Security_and_Defence_Policy"],
    "skok_produktywnosci": ["Productivity_paradox", "Productivity"],
    "erozja_podatkow_pracy": ["Payroll_tax"],
    "utrata_etatow_biurowych": ["Technological_unemployment"],
    "opor_wobec_hal": ["NIMBY"],
    "luka_roi": ["AI_bubble"],
    "kredyt_prywatny": ["Private_credit"],
    "stres_kredytowy": ["High-yield_debt"],
    "krach_capex": ["Stock_market_crash", "S&P_500"],
    "wojna_open_weight": ["DeepSeek", "Qwen"],
    "eksport_ue_usa": None,
    "nadwyzka_chin": ["Economy_of_China", "China_shock"],
    "twarde_ladowanie_chin": None,
    "konsumpcja_chin": None,
    "szara_strefa_tajwan": None,
    "szok_chipow": ["Dynamic_random-access_memory", "High_Bandwidth_Memory"],
    "gate_roi": ["OpenAI", "Generative_artificial_intelligence"],
    "gate_chiny": None,
    "gate_tajwan": ["Taiwan_Strait", "Cross-strait_relations", "Political_status_of_Taiwan"],
    "gate_fed": ["Federal_Reserve", "Federal_funds_rate"],
    "ai_splaca_dlug": None,
    "plaska_dekada": ["Stagflation", "Lost_Decades"],
    "recesja_oczyszczenie": ["Recession", "Layoff"],
    "dodruk_usd": ["Quantitative_easing", "Yield_curve_control", "Debasement"],
    "adaptacja_ue": None,
    "deindustrializacja_ue": ["Deindustrialization", "Economy_of_Germany"],
}


def fetch(art, start, end):
    """dzienne wyswietlenia; None gdy hasla nie ma (404). Wikimedia zwraca 429 przy zbyt szybkich zapytaniach."""
    url = API + urllib.parse.quote(art, safe="") + f"/daily/{start:%Y%m%d}00/{end:%Y%m%d}00"
    for i in range(6):
        r = subprocess.run(["curl", "-s", "-A", UA, "--max-time", "60", "-w", "\n%{http_code}", url], capture_output=True)
        body, _, code = r.stdout.decode("utf-8", "replace").rpartition("\n")
        if code == "200":
            time.sleep(1.5)
            return {it["timestamp"][:8]: it["views"] for it in json.loads(body)["items"]}
        if code == "404":
            time.sleep(1.5)
            return None
        time.sleep(10 * (i + 1))  # 429 albo blad sieci: odczekaj i sprobuj ponownie
    raise RuntimeError(f"Wikimedia nie odpowiada dla {art} (ostatni kod {code}). Sprobuj pozniej.")


def main():
    sys.stdout.reconfigure(encoding="utf-8")
    offline = "--offline" in sys.argv
    today = dt.date.today()
    if offline:
        days = sorted(os.listdir(CACHE)) if os.path.isdir(CACHE) else []
        if not days:
            sys.exit("Brak pobranych danych w 02_robocze/media — uruchom bez --offline.")
        raw = json.load(open(os.path.join(CACHE, days[-1], "wiki.json"), encoding="utf-8"))
    else:
        end = today - dt.timedelta(days=1)
        start = end - dt.timedelta(days=40)
        raw = {}
        arts = [a for v in H.values() if v for a in v]
        for i, a in enumerate(arts, 1):
            print(f"  Wikipedia {i}/{len(arts)}: {a}")
            raw[a] = fetch(a, start, end)
        os.makedirs(os.path.join(CACHE, today.isoformat()), exist_ok=True)
        json.dump(raw, open(os.path.join(CACHE, today.isoformat(), "wiki.json"), "w", encoding="utf-8"), ensure_ascii=False)

    # Okno = 7 ostatnich dni z danymi (Wikimedia publikuje z jednodniowym opoznieniem), baza = 4 tygodnie wczesniej
    last = max(dt.datetime.strptime(k, "%Y%m%d").date() for d in raw.values() if d for k in d)
    w0 = last - dt.timedelta(days=6)
    b0, b1 = w0 - dt.timedelta(days=28), w0 - dt.timedelta(days=1)

    def sums(d):
        week = base = 0
        for k, v in d.items():
            x = dt.datetime.strptime(k, "%Y%m%d").date()
            if w0 <= x <= last:
                week += v
            elif b0 <= x <= b1:
                base += v
        return week, base / 4

    nodes, missing = {}, []
    for nid, arts in H.items():
        if not arts:
            continue
        per = []
        for a in arts:
            d = raw.get(a)
            if d is None:
                missing.append(a)
                continue
            week, base = sums(d)
            if base >= MIN_BASE:
                per.append((a, week, base, week / base))
        if per:
            top = max(per, key=lambda p: p[3])
            nodes[nid] = {"ratio": round(statistics.median(p[3] for p in per), 2), "views": sum(p[1] for p in per),
                          "top": top[0].replace("_", " "), "top_ratio": round(top[3], 2)}

    ranked = sorted(((k, v) for k, v in nodes.items() if v["ratio"] >= RISING), key=lambda kv: -kv[1]["ratio"])[:TOP_N]
    weights, stats = {}, {}
    if ranked:
        mx = ranked[0][1]["ratio"]
        for k, v in ranked:
            # 0,3 dla ledwie rosnacego tematu, 1,0 dla najszybciej rosnacego
            weights[k] = round(0.3 + 0.7 * ((v["ratio"] - RISING) / (mx - RISING) if mx > RISING else 1), 2)
            f = lambda x: f"{x:.2f}"
            pl = lambda x: str(x).replace(".", ",")
            stats[k] = {"pl": f"{pl(f(v['ratio']))}× zwykłej uwagi · {pl(round(v['views'] / 1000, 1))} tys. czytań w tygodniu (najmocniej: {v['top']} {pl(f(v['top_ratio']))}×)",
                        "en": f"{f(v['ratio'])}× usual attention · {round(v['views'] / 1000, 1)}k reads in the week (strongest: {v['top']} {f(v['top_ratio'])}×)"}
    win = f"{w0:%d.%m}–{last:%d.%m.%Y}"
    if ranked:
        tag = {"pl": f"TRENDING NEWS {win} · TOP 1: {ranked[0][1]['top'].upper()}", "en": f"TRENDING NEWS {w0} to {last} · TOP 1: {ranked[0][1]['top'].upper()}"}
    else:
        tag = {"pl": f"TRENDING NEWS {win} · ŻADEN TEMAT NIE ROŚNIE WYRAŹNIE", "en": f"TRENDING NEWS {w0} to {last} · NO TOPIC IS CLEARLY RISING"}

    out = {"measured": today.isoformat(), "window": [w0.isoformat(), last.isoformat()], "base": [b0.isoformat(), b1.isoformat()],
           "generator": "03_skrypty/media.py", "rising_threshold": RISING, "tag": tag, "weights": weights, "stats": stats,
           "all": nodes}
    with open(OUT, "w", encoding="utf-8", newline="\n") as fh:
        fh.write("// WYGENEROWANE przez 03_skrypty/media.py — nie edytuj recznie. Aktualizacja: python 03_skrypty/media.py\n")
        fh.write("// Trending News = przyrost czytan angielskiej Wikipedii (7 dni vs srednia z 4 tygodni). Uwaga mediow, nie waznosc.\n")
        fh.write("window.MAP_MEDIA = " + json.dumps(out, ensure_ascii=False, indent=1) + ";\n")

    print(f"\nOkno {w0} – {last}, baza {b0} – {b1}. Rosnące tematy (≥ {RISING}×):")
    for k, v in sorted(nodes.items(), key=lambda kv: -kv[1]["ratio"]):
        mark = f"  waga {weights[k]}" if k in weights else ""
        print(f"  {v['ratio']:>5}×  {k:26} {v['views']:>8} czytań  (najmocniej {v['top']} {v['top_ratio']}×){mark}")
    if missing:
        print("\nUWAGA: brak hasła w Wikipedii (popraw listę H w media.py):", ", ".join(missing))
    print(f"\nZapisano {OUT}. Dalej: node 03_skrypty/validate.js")


if __name__ == "__main__":
    main()
