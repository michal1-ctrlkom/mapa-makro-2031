# NARZEDZIE: sygnaly (mapa-makro-2031)
# PROGRAM:   Python 3, bez bibliotek zewnetrznych
# CO ROBI:   Pobiera publiczne dane (FRED, Eurostat, Kalshi), sprawdza progi sygnalow 6 scenariuszy mapy
#            na dzis ORAZ na historii (co miesiac od 2000 r.), zapisuje 03_skrypty/signals.js dla strony
# URUCHOM:   python 03_skrypty/sygnaly.py            (pobiera swieze dane, ok. 1 min)
#            python 03_skrypty/sygnaly.py --offline  (liczy z ostatnio pobranych danych)
# ZALEZY:    internet i curl (jest w Windows 10+); surowe dane w 02_robocze/sygnaly/<rrrr-mm-dd>/ (poza gitem, mozna kasowac)
# REJESTR:   C:\Projekty\narzedzia\REJESTR.md (wiersz "sygnaly") + README.md projektu
#
# Sygnal = test progowy na publicznych danych ("objaw" scenariusza). Liczba zapalonych sygnalow NIE jest
# prawdopodobienstwem. Historia mowi, jak czesto dany objaw swiecil sie w zwyklych latach: objaw, ktory
# swieci sie w 60% miesiecy, mowi malo; taki, ktory swieci sie w 5%, mowi duzo.
# Uwaga: historia liczona na danych zrewidowanych (nie na tym, co bylo wtedy znane), wiec jest nieco zbyt ladna.
from concurrent.futures import ThreadPoolExecutor
import bisect, csv, datetime as dt, json, os, subprocess, sys, time

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(HERE)
CACHE = os.path.join(ROOT, "02_robocze", "sygnaly")
OUT = os.path.join(HERE, "signals.js")
HIST_FROM = dt.date(2000, 1, 1)
MIN_HIST_MONTHS = 120  # krocej = za malo historii, zeby porownywac scenariusz jako calosc

FRED = ["DFEDTARU", "DFEDTAR", "BAMLH0A0HYM2", "SAHMREALTIME", "UNRATE", "NFCI", "WALCL", "T10YIE", "DTWEXBGS",
        "VIXCLS", "GDPC1", "OPHNFB", "CPIAUCSL", "CPILFESL", "DGS10", "FYGFGDQ188S"]
ES = "https://ec.europa.eu/eurostat/api/dissemination/statistics/1.0/data/"
EUROSTAT = {
    "ip_DE": "sts_inpr_m?geo=DE&nace_r2=B-D&s_adj=SCA&unit=I21&indic_bt=PRD&sinceTimePeriod=1999-01",
    "ip_EA20": "sts_inpr_m?geo=EA20&nace_r2=B-D&s_adj=SCA&unit=I21&indic_bt=PRD&sinceTimePeriod=1999-01",
    "ip_EA20_C20": "sts_inpr_m?geo=EA20&nace_r2=C20&s_adj=SCA&unit=I21&indic_bt=PRD&sinceTimePeriod=1999-01",
    "gva_EA20": "namq_10_a10?geo=EA20&unit=CP_MEUR&s_adj=SCA&na_item=B1G&nace_r2=TOTAL&nace_r2=C&sinceTimePeriod=1995-Q1",
}
KALSHI = "https://api.elections.kalshi.com/trade-api/v2/"
SRC_FRED = "https://fred.stlouisfed.org/series/"
SRC_IP = "https://ec.europa.eu/eurostat/databrowser/view/sts_inpr_m/default/table"
SRC_GVA = "https://ec.europa.eu/eurostat/databrowser/view/namq_10_a10/default/table"
SRC_KALSHI = KALSHI + "events?series_ticker=KXFEDDECISION&status=open"  # zrodlo danych (strona kalshi.com bywa niedostepna z Polski)


# ---------- pobieranie ----------
def get(url, tries=4):
    """Pobiera przez curl (wbudowany w Windows 10+): FRED zrywa polaczenia z urllib, a curl obsluguje poprawnie."""
    for i in range(tries):
        r = subprocess.run(["curl", "-s", "-f", "-L", "--max-time", "120", url], capture_output=True)
        if r.returncode == 0 and r.stdout:
            return r.stdout.decode("utf-8")
        if i == tries - 1:
            raise RuntimeError(f"Nie udalo sie pobrac {url} (curl kod {r.returncode})")
        time.sleep(3 * (i + 1))


def download(folder):
    os.makedirs(folder, exist_ok=True)
    def fred(sid):  # FRED odpowiada wolno (ok. 15 s na serie), wiec kilka naraz
        open(os.path.join(folder, f"fred_{sid}.csv"), "w", encoding="utf-8", newline="").write(
            get(f"https://fred.stlouisfed.org/graph/fredgraph.csv?id={sid}"))
        print("  FRED", sid)
    with ThreadPoolExecutor(max_workers=4) as ex:
        list(ex.map(fred, FRED))
    for k, q in EUROSTAT.items():
        print("  Eurostat", k)
        open(os.path.join(folder, f"eurostat_{k}.json"), "w", encoding="utf-8").write(get(ES + q))
    print("  Kalshi")
    kal = {}
    for series in ("KXFEDDECISION", "KXRECSSNBER"):
        ev = json.loads(get(f"{KALSHI}events?series_ticker={series}&status=open&limit=50"))["events"]
        kal[series] = {e["event_ticker"]: {"strike_date": e.get("strike_date"),
                                           "markets": json.loads(get(f"{KALSHI}markets?event_ticker={e['event_ticker']}&limit=50"))["markets"]}
                       for e in ev}
    json.dump(kal, open(os.path.join(folder, "kalshi.json"), "w", encoding="utf-8"), ensure_ascii=False)


# ---------- serie ----------
class Series:
    def __init__(self, pts):
        self.pts = sorted(pts)
        self.dates = [p[0] for p in self.pts]

    def obs(self, d):
        """ostatnia obserwacja z data <= d"""
        i = bisect.bisect_right(self.dates, d)
        return self.pts[i - 1] if i else None

    def lvl(self, d):
        o = self.obs(d)
        return o[1] if o else None

    def chg(self, d, days):  # zmiana w punktach wzgledem obserwacji sprzed `days` dni (liczone od daty obserwacji)
        o = self.obs(d)
        w = o and self.obs(o[0] - dt.timedelta(days=days))
        return o[1] - w[1] if (o and w) else None

    def pct(self, d, days):
        o = self.obs(d)
        w = o and self.obs(o[0] - dt.timedelta(days=days))
        return (o[1] / w[1] - 1) * 100 if (o and w) else None

    def yoy_month(self, d):  # ostatni miesiac vs ten sam miesiac rok wczesniej (Eurostat)
        o = self.obs(d)
        if not o:
            return None
        prev = dict(self.pts).get(o[0].replace(year=o[0].year - 1))
        return (o[0], (o[1] / prev - 1) * 100, o[1]) if prev else None


def load(folder):
    S = {}
    for sid in FRED:
        rows = list(csv.reader(open(os.path.join(folder, f"fred_{sid}.csv"), encoding="utf-8")))[1:]
        S[sid] = Series([(dt.date.fromisoformat(d), float(v)) for d, v in rows if v not in ("", ".")])
    S["FED"] = Series(S["DFEDTAR"].pts + [p for p in S["DFEDTARU"].pts if p[0] > S["DFEDTAR"].dates[-1]])

    def es(name):
        d = json.load(open(os.path.join(folder, f"eurostat_{name}.json"), encoding="utf-8"))
        return d, {i: k for k, i in d["dimension"]["time"]["category"]["index"].items()}

    for k in ("ip_DE", "ip_EA20", "ip_EA20_C20"):
        d, inv = es(k)
        S[k] = Series([(dt.date.fromisoformat(inv[int(i)] + "-01"), v) for i, v in d["value"].items()])
    d, inv = es("gva_EA20")
    nace, T = d["dimension"]["nace_r2"]["category"]["index"], len(inv)
    val = {int(k): v for k, v in d["value"].items()}
    q2d = lambda s: dt.date(int(s[:4]), 3 * int(s[-1]) - 2, 1)
    S["share_C"] = Series([(q2d(inv[i]), val[nace["C"] * T + i] / val[nace["TOTAL"] * T + i] * 100)
                           for i in range(T) if nace["C"] * T + i in val and nace["TOTAL"] * T + i in val])
    S["kalshi"] = json.load(open(os.path.join(folder, "kalshi.json"), encoding="utf-8"))
    return S


def share5y(S, d):
    """udzial przetworstwa w wartosci dodanej strefy euro: srednia 4 ost. kwartalow i zmiana vs 5 lat wczesniej"""
    pts = [p for p in S["share_C"].pts if p[0] <= d]
    if len(pts) < 24:
        return None
    avg = lambda xs: sum(v for _, v in xs) / len(xs)
    q = pts[-1][0]
    return (f"{q.year}-Q{(q.month + 2) // 3}", avg(pts[-4:]), avg(pts[-4:]) - avg(pts[-24:-20]))


def kalshi_mid(S, series, labels, pick):
    """srodek miedzy oferta kupna i sprzedazy; None gdy rynek nieplynny (widelki > 5 centow)"""
    evs = S["kalshi"].get(series, {})
    if not evs:
        return None
    ev = pick(evs)
    if not ev:
        return None
    tot = 0.0
    for m in evs[ev]["markets"]:
        if (m.get("yes_sub_title") or m.get("subtitle")) in labels:
            b, a = float(m["yes_bid_dollars"]), float(m["yes_ask_dollars"])
            if a - b > 0.05:
                return None
            tot += (a + b) / 2
    return tot, ev


def next_meeting(evs):
    return min(evs, key=lambda e: evs[e]["strike_date"] or "9999")


def next_year(evs):
    y = dt.date.today().year
    for yy in (y + 1, y):
        t = f"KXRECSSNBER-{str(yy)[2:]}"
        if t in evs:
            return t
    return None


# ---------- formatowanie (PL: przecinek dziesietny) ----------
def F(x, nd=1, sign=False):
    s = f"{x:+.{nd}f}" if sign else f"{x:.{nd}f}"
    return {"pl": s.replace(".", ",").replace("-", "−"), "en": s.replace("-", "−")}


def V(pl, en):
    return {"pl": pl, "en": en}


# ---------- sygnaly ----------
# Kazdy test: fn(S, d, live) -> (stan, wartosc{pl,en}) ; stan 1 = zapalony, 0.5 = czesciowo, 0 = zgaszony,
# None = nie da sie zmierzyc (np. brak danych w tej dacie albo rynek prognoz bez historii)
def t_fed_hike(S, d, live):
    a = S["FED"].chg(d, 365)
    k = live and kalshi_mid(S, "KXFEDDECISION", ("Hike 25bps", "Hike >25bps"), next_meeting)
    if a is None or not k:
        return None, None
    p, ev = k
    st = 1 if (a > 0 and p > 0.5) else 0
    return st, V(f"stopa {F(a, 2, 1)['pl']} pkt w 12 mies.; Kalshi ({ev}): podwyżka {p:.0%}",
                 f"rate {F(a, 2, 1)['en']} pp in 12 mo.; Kalshi ({ev}): hike {p:.0%}")


def t_fed_cut(S, d, live):
    k = live and kalshi_mid(S, "KXFEDDECISION", ("Cut 25bps", "Cut >25bps"), next_meeting)
    if not k:
        return None, None
    p, ev = k
    return (1 if p > 0.5 else 0), V(f"Kalshi ({ev}): obniżka {p:.0%}", f"Kalshi ({ev}): cut {p:.0%}")


def t_hy_stress(S, d, live):
    h, c = S["BAMLH0A0HYM2"].lvl(d), S["BAMLH0A0HYM2"].chg(d, 91)
    if h is None or c is None:
        return None, None
    st = 1 if h > 5 else (0.5 if c >= 1 else 0)
    return st, V(f"spread HY {F(h, 2)['pl']}% ({F(c, 2, 1)['pl']} pkt w 3 mies.)",
                 f"HY spread {F(h, 2)['en']}% ({F(c, 2, 1)['en']} pp in 3 mo.)")


def t_labor_weak(S, d, live):
    s, u, c = S["SAHMREALTIME"].lvl(d), S["UNRATE"].lvl(d), S["UNRATE"].chg(d, 180)
    if s is None or c is None:
        return None, None
    st = 1 if s >= 0.5 else (0.5 if c >= 0.3 else 0)
    return st, V(f"reguła Sahm {F(s, 2)['pl']}; bezrobocie {F(u)['pl']}% ({F(c, 1, 1)['pl']} pkt w 6 mies.)",
                 f"Sahm rule {F(s, 2)['en']}; unemployment {F(u)['en']}% ({F(c, 1, 1)['en']} pp in 6 mo.)")


def t_nfci(S, d, live):
    n, c = S["NFCI"].lvl(d), S["NFCI"].chg(d, 91)
    if n is None or c is None:
        return None, None
    st = 1 if n > 0 else (0.5 if c > 0.1 else 0)
    return st, V(f"NFCI {F(n, 2)['pl']} ({F(c, 2, 1)['pl']} w 3 mies.; < 0 = luźne)",
                 f"NFCI {F(n, 2)['en']} ({F(c, 2, 1)['en']} in 3 mo.; < 0 = loose)")


def t_qe(S, d, live):
    p = S["WALCL"].pct(d, 91)
    if p is None:
        return None, None
    return (1 if p > 2 else 0), V(f"{F(p, 2, 1)['pl']}% w 3 mies.", f"{F(p, 2, 1)['en']}% in 3 mo.")


def t_breakeven(S, d, live):
    b, c = S["T10YIE"].lvl(d), S["T10YIE"].chg(d, 91)
    if b is None or c is None:
        return None, None
    return (1 if (b > 2.6 or c >= 0.3) else 0), V(
        f"breakeven 10 lat {F(b, 2)['pl']}% ({F(c, 2, 1)['pl']} pkt w 3 mies.)",
        f"10-year breakeven {F(b, 2)['en']}% ({F(c, 2, 1)['en']} pp in 3 mo.)")


def t_dollar(S, d, live):
    p = S["DTWEXBGS"].pct(d, 91)
    if p is None:
        return None, None
    return (1 if p < -3 else 0), V(f"indeks dolara {F(p, 1, 1)['pl']}% w 3 mies.", f"dollar index {F(p, 1, 1)['en']}% in 3 mo.")


def t_liquidity(S, d, live):
    v, h = S["VIXCLS"].lvl(d), S["BAMLH0A0HYM2"].lvl(d)
    if v is None or h is None:
        return None, None
    st = 1 if (v > 30 and h > 5) else (0.5 if v > 25 else 0)
    return st, V(f"VIX {F(v)['pl']}; spread HY {F(h, 2)['pl']}%", f"VIX {F(v)['en']}; HY spread {F(h, 2)['en']}%")


def gdp_rr(S, d):
    return S["GDPC1"].pct(d, 365)


def t_gdp_moderate(S, d, live):
    g = gdp_rr(S, d)
    if g is None:
        return None, None
    return (1 if 1 <= g <= 2.5 else 0), V(f"PKB r/r {F(g)['pl']}%", f"GDP y/y {F(g)['en']}%")


def t_unemp_stable(S, d, live):
    u, c = S["UNRATE"].lvl(d), S["UNRATE"].chg(d, 180)
    if c is None:
        return None, None
    return (1 if abs(c) <= 0.3 else 0), V(f"{F(u)['pl']}% ({F(c, 1, 1)['pl']} pkt w 6 mies.)", f"{F(u)['en']}% ({F(c, 1, 1)['en']} pp in 6 mo.)")


def t_hy_calm(S, d, live):
    h, c = S["BAMLH0A0HYM2"].lvl(d), S["BAMLH0A0HYM2"].chg(d, 91)
    if h is None or c is None:
        return None, None
    return (1 if (h < 4.5 and c < 0.5) else 0), V(f"spread HY {F(h, 2)['pl']}% ({F(c, 2, 1)['pl']} pkt w 3 mies.)",
                                                   f"HY spread {F(h, 2)['en']}% ({F(c, 2, 1)['en']} pp in 3 mo.)")


def t_prod_normal(S, d, live):
    p = S["OPHNFB"].pct(d, 365)
    if p is None:
        return None, None
    return (1 if 1 <= p <= 2.5 else 0), V(f"produktywność r/r {F(p)['pl']}%", f"productivity y/y {F(p)['en']}%")


def t_cpi_moderate(S, d, live):
    c, k = S["CPIAUCSL"].pct(d, 365), S["CPILFESL"].pct(d, 365)
    if c is None or k is None:
        return None, None
    return (1 if 2 <= c <= 3.5 else 0), V(f"CPI {F(c)['pl']}% (bazowa {F(k)['pl']}%)", f"CPI {F(c)['en']}% (core {F(k)['en']}%)")


def t_prod_jump(S, d, live):
    p = S["OPHNFB"].pct(d, 365)
    if p is None:
        return None, None
    return (1 if p > 2.5 else (0.5 if p > 2 else 0)), V(f"produktywność r/r {F(p)['pl']}%", f"productivity y/y {F(p)['en']}%")


def t_fast_growth(S, d, live):
    g, k = gdp_rr(S, d), S["CPILFESL"].pct(d, 365)
    if g is None or k is None:
        return None, None
    st = 1 if (g > 3 and k < 2.5) else (0.5 if g > 3 else 0)
    return st, V(f"PKB r/r {F(g)['pl']}%; CPI bazowa {F(k)['pl']}%", f"GDP y/y {F(g)['en']}%; core CPI {F(k)['en']}%")


def t_yields_fall(S, d, live):
    y, c = S["DGS10"].lvl(d), S["DGS10"].chg(d, 91)
    if c is None:
        return None, None
    return (1 if c <= -0.25 else 0), V(f"10 lat {F(y, 2)['pl']}% ({F(c, 2, 1)['pl']} pkt w 3 mies.)",
                                       f"10-year {F(y, 2)['en']}% ({F(c, 2, 1)['en']} pp in 3 mo.)")


def t_debt_stops(S, d, live):
    o, c = S["FYGFGDQ188S"].obs(d), S["FYGFGDQ188S"].chg(d, 365)
    if c is None:
        return None, None
    q = f"{o[0].year}-Q{(o[0].month + 2) // 3}"
    st = 1 if c <= 0 else (0.5 if c < 1 else 0)
    return st, V(f"dług federalny w rękach publicznych {F(o[1])['pl']}% PKB, {F(c, 1, 1)['pl']} pkt r/r ({q})",
                 f"federal debt held by the public {F(o[1])['en']}% of GDP, {F(c, 1, 1)['en']} pp y/y ({q})")


def t_share(up):
    def fn(S, d, live):
        r = share5y(S, d)
        if not r:
            return None, None
        q, lvl, c = r
        st = (1 if c >= 0 else (0.5 if c > -0.5 else 0)) if up else (1 if c <= -0.5 else (0.5 if c < 0 else 0))
        return st, V(f"przetwórstwo {F(lvl, 2)['pl']}% wartości dodanej strefy euro, {F(c, 2, 1)['pl']} pkt w 5 lat (do {q})",
                     f"manufacturing {F(lvl, 2)['en']}% of euro-area value added, {F(c, 2, 1)['en']} pp over 5 years (to {q})")
    return fn


def t_prod(key, up):
    def fn(S, d, live):
        r = S[key].yoy_month(d)
        if not r:
            return None, None
        m, p, _ = r
        return (1 if (p > 0 if up else p < 0) else 0), V(f"{F(p, 1, 1)['pl']}% r/r ({m:%Y-%m})", f"{F(p, 1, 1)['en']}% y/y ({m:%Y-%m})")
    return fn


def t_chem(up):
    def fn(S, d, live):
        r = S["ip_EA20_C20"].yoy_month(d)
        if not r:
            return None, None
        m, p, lvl = r
        st = (1 if p > 0 else 0) if up else (1 if lvl < 85 else 0)
        return st, V(f"indeks {F(lvl)['pl']} (2021 = 100), {F(p, 1, 1)['pl']}% r/r ({m:%Y-%m})",
                     f"index {F(lvl)['en']} (2021 = 100), {F(p, 1, 1)['en']}% y/y ({m:%Y-%m})")
    return fn


def T(fn, kind, name, thr, src):
    # Dwa stany na stronie: zapalony albo nie. Dawny stan "czesciowy" (0.5) to teraz tylko uwaga "blisko progu",
    # nie liczy sie do wyniku — polowki byly dla czytelnika niejasne (decyzja 2026-12-14).
    thr = {"pl": thr["pl"].replace(" (pełny) / ", "; blisko progu: ").replace(" (częściowy)", ""),
           "en": thr["en"].replace(" (full) / ", "; near threshold: ").replace(" (partial)", "")}
    return {"fn": fn, "kind": kind, "name": name, "thr": thr, "src": src}


def binary(st):
    """(stan 0/1/None, blisko progu?) z wyniku testu 0 / 0.5 / 1 / None"""
    return (None, False) if st is None else (1 if st == 1 else 0, st == 0.5)


K, TR = "koniunktura", "trend"
SC = {
    "recesja_oczyszczenie": [
        T(t_fed_hike, K, V("Fed podnosi stopy i rynek czeka na kolejną podwyżkę", "The Fed is hiking and the market expects another hike"),
          V("podwyżki w 12 mies. i >50% szans na kolejną", "hikes over 12 mo. and >50% odds of another"), SRC_KALSHI),
        T(t_hy_stress, K, V("Stres na rynku kredytu", "Credit-market stress"),
          V("HY > 5% (pełny) / wzrost o ≥1 pkt w 3 mies. (częściowy)", "HY > 5% (full) / rise of ≥1 pp in 3 mo. (partial)"), SRC_FRED + "BAMLH0A0HYM2"),
        T(t_labor_weak, K, V("Rynek pracy słabnie", "The labour market is weakening"),
          V("Sahm ≥ 0,5 (pełny) / bezrobocie +0,3 pkt w 6 mies. (częściowy)", "Sahm ≥ 0.5 (full) / unemployment +0.3 pp in 6 mo. (partial)"), SRC_FRED + "SAHMREALTIME"),
        T(t_nfci, K, V("Warunki finansowe się zacieśniają", "Financial conditions are tightening"),
          V("NFCI > 0 (pełny) / wzrost > 0,1 w 3 mies. (częściowy)", "NFCI > 0 (full) / rise > 0.1 in 3 mo. (partial)"), SRC_FRED + "NFCI"),
    ],
    "dodruk_usd": [
        T(t_qe, K, V("Bilans Fed rośnie (QE)", "The Fed balance sheet is growing (QE)"), V("> +2% w 3 mies.", "> +2% in 3 mo."), SRC_FRED + "WALCL"),
        T(t_breakeven, K, V("Rynek oczekuje inflacji", "The market expects inflation"),
          V("> 2,6% lub +0,3 pkt w 3 mies.", "> 2.6% or +0.3 pp in 3 mo."), SRC_FRED + "T10YIE"),
        T(t_dollar, K, V("Dolar słabnie", "The dollar is weakening"), V("< −3% w 3 mies.", "< −3% in 3 mo."), SRC_FRED + "DTWEXBGS"),
        T(t_fed_cut, K, V("Rynek oczekuje obniżek stóp", "The market expects rate cuts"), V("> 50%", "> 50%"), SRC_KALSHI),
        T(t_liquidity, K, V("Szok płynności (faza I)", "Liquidity shock (phase I)"),
          V("VIX > 30 i HY > 5% (pełny) / VIX > 25 (częściowy)", "VIX > 30 and HY > 5% (full) / VIX > 25 (partial)"), SRC_FRED + "VIXCLS"),
    ],
    "plaska_dekada": [
        T(t_gdp_moderate, K, V("Wzrost umiarkowany", "Moderate growth"), V("PKB r/r 1–2,5%", "GDP y/y 1–2.5%"), SRC_FRED + "GDPC1"),
        T(t_unemp_stable, K, V("Bezrobocie stabilne", "Stable unemployment"),
          V("zmiana w 6 mies. w granicach ±0,3 pkt", "6-month change within ±0.3 pp"), SRC_FRED + "UNRATE"),
        T(t_hy_calm, K, V("Spokojny rynek kredytu", "Calm credit market"),
          V("HY < 4,5% i zmiana w 3 mies. < +0,5 pkt", "HY < 4.5% and 3-mo. change < +0.5 pp"), SRC_FRED + "BAMLH0A0HYM2"),
        T(t_prod_normal, TR, V("Produktywność w normie", "Productivity in the normal range"), V("1–2,5% r/r", "1–2.5% y/y"), SRC_FRED + "OPHNFB"),
        T(t_cpi_moderate, K, V("Inflacja umiarkowana", "Moderate inflation"), V("CPI 2–3,5%", "CPI 2–3.5%"), SRC_FRED + "CPIAUCSL"),
    ],
    "ai_splaca_dlug": [
        T(t_prod_jump, TR, V("Skok produktywności", "Productivity jump"),
          V("> 2,5% (pełny) / > 2% (częściowy)", "> 2.5% (full) / > 2% (partial)"), SRC_FRED + "OPHNFB"),
        T(t_fast_growth, K, V("Szybki wzrost bez inflacji", "Fast growth without inflation"),
          V("PKB r/r > 3% i bazowa < 2,5% (pełny) / sam PKB r/r > 3% (częściowy)", "GDP y/y > 3% and core < 2.5% (full) / GDP y/y > 3% alone (partial)"), SRC_FRED + "GDPC1"),
        T(t_yields_fall, K, V("Rentowności spadają", "Yields are falling"), V("spadek o ≥0,25 pkt w 3 mies.", "a fall of ≥0.25 pp in 3 mo."), SRC_FRED + "DGS10"),
        T(t_debt_stops, TR, V("Dług/PKB przestaje rosnąć", "Debt/GDP stops rising"),
          V("zmiana r/r ≤ 0 (pełny) / < +1 pkt (częściowy)", "y/y change ≤ 0 (full) / < +1 pp (partial)"), SRC_FRED + "FYGFGDQ188S"),
    ],
    "adaptacja_ue": [
        T(t_share(True), TR, V("Udział przemysłu w gospodarce trzyma się", "Industry's share of the economy holds"),
          V("zmiana 5 lat ≥ 0 (pełny) / > −0,5 pkt (częściowy)", "5-year change ≥ 0 (full) / > −0.5 pp (partial)"), SRC_GVA),
        T(t_prod("ip_DE", True), K, V("Produkcja Niemiec rośnie", "German output is growing"), V("> 0% r/r", "> 0% y/y"), SRC_IP),
        T(t_prod("ip_EA20", True), K, V("Produkcja strefy euro rośnie", "Euro-area output is growing"), V("> 0% r/r", "> 0% y/y"), SRC_IP),
        T(t_chem(True), K, V("Chemia energochłonna odbija", "Energy-intensive chemicals rebound"), V("> 0% r/r", "> 0% y/y"), SRC_IP),
    ],
    "deindustrializacja_ue": [
        T(t_share(False), TR, V("Udział przemysłu w gospodarce maleje", "Industry's share of the economy is shrinking"),
          V("spadek o ≥ 0,5 pkt w 5 lat (pełny) / jakikolwiek spadek (częściowy)", "a fall of ≥ 0.5 pp over 5 years (full) / any fall (partial)"), SRC_GVA),
        T(t_prod("ip_DE", False), K, V("Produkcja Niemiec spada", "German output is falling"), V("< 0% r/r", "< 0% y/y"), SRC_IP),
        T(t_prod("ip_EA20", False), K, V("Produkcja strefy euro spada", "Euro-area output is falling"), V("< 0% r/r", "< 0% y/y"), SRC_IP),
        T(t_chem(False), TR, V("Chemia energochłonna poniżej 2021", "Energy-intensive chemicals below 2021"), V("indeks < 85", "index < 85"), SRC_IP),
    ],
}
ANCHOR = {"recesja_oczyszczenie": ("KXRECSSNBER", ("Yes",), next_year)}


def month_ends(start, end):
    d = start
    while True:
        nxt = dt.date(d.year + (d.month == 12), d.month % 12 + 1, 1)
        me = nxt - dt.timedelta(days=1)
        if me > end:
            return
        yield me
        d = nxt


def main():
    sys.stdout.reconfigure(encoding="utf-8")  # polskie znaki i ≥ w konsoli Windows
    offline = "--offline" in sys.argv
    today = dt.date.today()
    if offline:
        days = sorted(x for x in os.listdir(CACHE) if os.path.isdir(os.path.join(CACHE, x))) if os.path.isdir(CACHE) else []
        if not days:
            sys.exit("Brak pobranych danych w 02_robocze/sygnaly — uruchom bez --offline.")
        folder = os.path.join(CACHE, days[-1])
        measured = days[-1]
    else:
        measured = today.isoformat()
        folder = os.path.join(CACHE, measured)
        print("Pobieram dane do", folder)
        download(folder)
    S = load(folder)
    asof = dt.date.fromisoformat(measured)
    months = list(month_ends(HIST_FROM, asof))

    prev = {}
    if os.path.exists(OUT):
        try:
            txt = open(OUT, encoding="utf-8").read()
            prev = json.loads(txt[txt.index("{"):txt.rindex("}") + 1])["outcomes"]
        except Exception:
            prev = {}

    res = {}
    for oid, tests in SC.items():
        items, hist_states = [], []
        for t in tests:
            st, val = t["fn"](S, asof, True)
            st, near = binary(st)
            hs = [binary(t["fn"](S, m, False)[0])[0] for m in months]
            hist_states.append(hs)
            meas = [(m, s) for m, s in zip(months, hs) if s is not None]
            base = round(sum(1 for _, s in meas if s > 0) / len(meas), 3) if meas else None
            it = {"name": t["name"]["pl"], "value": val["pl"] if val else "brak odczytu", "threshold": t["thr"]["pl"],
                  "state": st, "near": near, "kind": t["kind"], "src": t["src"],
                  "base": base, "since": meas[0][0].strftime("%Y-%m") if meas else None, "months": len(meas),
                  "en": {"name": t["name"]["en"], "value": val["en"] if val else "no reading", "threshold": t["thr"]["en"]}}
            items.append(it)
        live = [i for i, it in enumerate(items) if it["state"] is not None]
        lit = sum(items[i]["state"] for i in live)
        o = {"lit": int(lit) if lit == int(lit) else lit, "of": len(live), "date": measured,
             "items": [items[i] for i in live]}
        # Scenariusz jako calosc: jak czesto w przeszlosci swiecilo sie tyle samo lub wiecej sygnalow
        # (tylko sygnaly z co najmniej 10 latami historii; rynki prognoz i krotkie serie pominiete)
        use = [i for i in live if items[i]["months"] >= MIN_HIST_MONTHS]
        cur = sum(items[i]["state"] for i in use)
        if use and cur > 0:
            rows = [sum(hist_states[i][k] for i in use) for k in range(len(months))
                    if all(hist_states[i][k] is not None for i in use)]
            first = next(months[k] for k in range(len(months)) if all(hist_states[i][k] is not None for i in use))
            o["hist"] = {"used": len(use), "lit": cur, "share": round(sum(1 for r in rows if r >= cur) / len(rows), 3),
                         "since": first.strftime("%Y-%m"), "months": len(rows)}
        if oid in ANCHOR:
            k = kalshi_mid(S, *ANCHOR[oid])
            if k:
                p, ev = k
                o["market"] = {"pl": f"Kalshi ({ev}): recesja USA w {2000 + int(ev[-2:])} — {p:.0%} (rynek prognoz, osobno od sygnałów)",
                               "en": f"Kalshi ({ev}): US recession in {2000 + int(ev[-2:])} — {p:.0%} (prediction market, separate from the signals)"}
        res[oid] = o

    out = {"measured": measured, "generator": "03_skrypty/sygnaly.py", "history_from": HIST_FROM.strftime("%Y-%m"), "outcomes": res}
    with open(OUT, "w", encoding="utf-8", newline="\n") as f:
        f.write("// WYGENEROWANE przez 03_skrypty/sygnaly.py — nie edytuj recznie. Aktualizacja: python 03_skrypty/sygnaly.py\n")
        f.write("// Sygnaly = testy progowe na publicznych danych (FRED, Eurostat, Kalshi). To NIE jest prawdopodobienstwo.\n")
        f.write("// base = odsetek miesiecy od `since`, w ktorych sygnal sie swiecil; near = blisko progu (nie liczy sie); hist = scenariusz jako calosc.\n")
        f.write("window.MAP_SIGNALS = " + json.dumps(out, ensure_ascii=False, indent=1) + ";\n")

    fmt = lambda x: f"{x:g}".replace(".", ",")
    print(f"\nPomiar {measured} (dane: {folder})")
    for oid, o in res.items():
        p = prev.get(oid)
        ch = f"  (było {fmt(p['lit'])}/{p['of']} z {p['date']})" if p and (p["lit"], p["of"]) != (o["lit"], o["of"]) else ""
        h = f"; tyle lub więcej w {o['hist']['share']:.0%} miesięcy od {o['hist']['since']}" if "hist" in o else ""
        print(f"\n{oid}: {fmt(o['lit'])}/{o['of']}{ch}{h}")
        for it in o["items"]:
            b = f"{it['base']:.0%} mies. od {it['since']}" if it["base"] is not None else "brak historii"
            print(f"   [{'●' if it['state'] else ('○ blisko' if it['near'] else '○')}] {it['name']}: {it['value']}  | próg: {it['threshold']} | w historii: {b}")
        if "market" in o:
            print("   " + o["market"]["pl"])
    print(f"\nZapisano {OUT}. Dalej: node 03_skrypty/validate.js")


if __name__ == "__main__":
    main()
