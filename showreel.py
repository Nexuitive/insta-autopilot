"""Video style "showreel": data-driven motion-graphics reel (Syed Automation style).

The LLM only supplies the TEXT (see reel.make_showreel); this module draws it with fixed, tested scene templates:
hook (0-4 s) -> 3 moments (4-22 s) -> recap + gear payoff (22-28 s) -> the real logo assembled layer by layer (28-34 s).
A purple dot is the through-line object: it interrupts the hook, changes role in every moment, becomes the logo's gear.
Rendering: HTML computed from time (window.seek), Playwright screenshots, sub-frames blended = motion blur.
"""
import io, json, os, shutil, subprocess, tempfile, wave
import numpy as np
from PIL import Image

import audio
import voice

HERE = os.path.dirname(os.path.abspath(__file__))
ASSETS = os.path.join(HERE, "assets", "showreel")
JSDIR = os.path.join(HERE, "showreel_js")
TOTAL = 34.0
VO_START = [0.4, 4.3, 10.3, 16.3, 22.3, 29.2]
VO_END = [3.7, 9.7, 15.7, 21.7, 27.7, 33.6]

FALLBACK = {
    "topic": "Any business, automated",
    "hook": {"lines": ["Too much", "manual", "work"], "sub": "Every single day."},
    "moments": [
        {"type": "chat", "headline": ["Orders in.", "Kitchen *notified.*"], "title": "Orders", "subtitle": "Customer chat",
         "toggle": "Auto-orders", "msg_in": "Hi! 2 burgers, delivery please.", "msg_bot": "Order confirmed! I'll tell the kitchen.",
         "msg_done": "Your order is ready!", "board": "Kitchen", "cols": ["NEW", "COOKING", "READY"], "ticket": ["2 × Burger", "Delivery"]},
        {"type": "stock", "headline": ["Stock low?", "*Reordered.*"], "panel": "Inventory", "items": ["Sneakers", "T-shirts", "Backpacks"],
         "alert": 1, "ok": "In stock", "low": "Low", "chain": ["Reorder sent", "Invoice created", "Stock updated"]},
        {"type": "book", "headline": ["Booked.", "Reminded. *Paid.*"], "panel": "This week", "booked": "Booked",
         "chain": ["Reminder sent", "Payment received"]},
    ],
    "recap": {"headline": ["Any business.", "*Automated.*"],
              "chips": ["Restaurant", "Retail Store", "Clinic", "Salon", "Agency", "Service Provider"]},
    "cta": ["Act now", "or stay behind", "technology."],
    "vo": ["Let's be honest... every business has too much manual work!",
           "Own a restaurant? Let a bot take the orders, and tell your kitchen, instantly!",
           "Run a retail store? Stock, invoices, follow-ups... all handled automatically!",
           "Service business? Bookings, reminders and payments... running on their own!",
           "Whatever your business is... we build the system that works while you sleep.",
           "This is Syed Automation. Act now... or stay behind technology!"],
}
SPEC = {  # field -> max length
    "chat": {"title": 12, "subtitle": 18, "toggle": 14, "msg_in": 34, "msg_bot": 44, "msg_done": 24, "board": 12},
    "stock": {"panel": 12, "ok": 9, "low": 6},
    "book": {"panel": 14, "booked": 8},
    "flow": {},
}
LISTS = {"chat": {"cols": (3, 8), "ticket": (2, 14), "headline": (2, 26)},
         "stock": {"items": (3, 14), "chain": (3, 24), "headline": (2, 26)},
         "book": {"chain": (2, 26), "headline": (2, 26)},
         "flow": {"nodes": (4, 18), "headline": (2, 26)}}
DEFAULT_MOMENT = {m["type"]: m for m in FALLBACK["moments"]}
DEFAULT_MOMENT["flow"] = {"type": "flow", "headline": ["Steps connected.", "Then *automatic.*"],
                          "nodes": ["New lead", "Send reply", "Update sheet", "Notify you"]}


def _s(v, n, d):
    v = (str(v).strip() if v is not None else "")
    return v if v and len(v.replace("*", "")) <= n else d


def _list(v, cnt, n, d):
    if not isinstance(v, list) or len(v) < cnt:
        return list(d)
    return [_s(x, n, d[i]) for i, x in enumerate(v[:cnt])]


def _fix_moment(t, m):
    d = DEFAULT_MOMENT[t]; out = {"type": t}
    for k, n in SPEC[t].items():
        out[k] = _s(m.get(k), n, d[k])
    for k, (cnt, n) in LISTS[t].items():
        out[k] = _list(m.get(k), cnt, n, d[k])
    if t == "stock":
        a = m.get("alert")
        out["alert"] = a if a in (0, 1, 2) else 1
    return out


def normalize(reel):
    """Make any LLM output safe: every field present, every text short enough for its box."""
    r = reel or {}
    hook = r.get("hook") or {}
    D = {"topic": _s(r.get("topic"), 80, FALLBACK["topic"])}
    D["hook"] = {"lines": _list(hook.get("lines"), 3, 14, FALLBACK["hook"]["lines"]),
                 "sub": _s(hook.get("sub"), 24, FALLBACK["hook"]["sub"])}
    used, moments = [], []
    for m in (r.get("moments") or []):
        t = (m or {}).get("type")
        if t in DEFAULT_MOMENT and t not in used and len(moments) < 3:
            used.append(t); moments.append(_fix_moment(t, m))
    for t in ["chat", "stock", "book", "flow"]:
        if len(moments) >= 3:
            break
        if t not in used:
            used.append(t); moments.append(dict(DEFAULT_MOMENT[t]))
    D["moments"] = moments
    rc = r.get("recap") or {}
    D["recap"] = {"headline": _list(rc.get("headline"), 2, 26, FALLBACK["recap"]["headline"]),
                  "chips": _list(rc.get("chips"), 6, 20, FALLBACK["recap"]["chips"])}
    D["cta"] = _list(r.get("cta"), 3, 16, FALLBACK["cta"])
    vo = r.get("vo") if isinstance(r.get("vo"), list) and len(r.get("vo")) >= 6 else FALLBACK["vo"]
    D["vo"] = [str(x).strip()[:140] for x in vo[:6]]
    return D


def build_page(D, work):
    """Write work/index.html (+ fonts/ and logo/ next to it) and return its path."""
    for sub in ("fonts", "logo"):
        dst = os.path.join(work, sub)
        if not os.path.exists(dst):
            shutil.copytree(os.path.join(ASSETS, sub), dst)
    meta = json.load(open(os.path.join(ASSETS, "logo", "meta.json")))
    rd = lambda n: open(os.path.join(JSDIR, n), encoding="utf-8").read()
    js = rd("helpers.js") + "\n" + rd("scenes.js") + "\n" + rd("end.js").replace("__SQ__", json.dumps(meta["squares"]))
    html = rd("head.html").replace("</body></html>", "") + "<script>window.DATA=" + json.dumps(D, ensure_ascii=False) \
        + ";</script><script>\n" + js + "\n</script></body></html>"
    p = os.path.join(work, "index.html")
    open(p, "w", encoding="utf-8").write(html)
    return p


def _events(ev):
    out = []
    for t in ev.get("hits", []): out.append({"kind": "hit", "t": t, "g": 1.4 if t >= 28 else 1.0})
    for t in ev.get("clicks", []): out.append({"kind": "click", "t": t})
    for t in ev.get("pops", []): out.append({"kind": "pop", "t": t})
    for t in ev.get("checks", []): out.append({"kind": "chime", "t": t})
    for t in ev.get("whoosh", []): out.append({"kind": "whoosh", "t": t})
    for t in ev.get("rise", []): out.append({"kind": "hit", "t": t, "g": 0.55})
    for t in ev.get("land", []): out.append({"kind": "pop", "t": t})
    out.append({"kind": "riser", "t": 3.0, "dur": 1.0}); out.append({"kind": "riser", "t": 26.0, "dur": 2.0})
    out.append({"kind": "sting", "t": 31.3})
    return out


def _fit_clip(x, win):
    """Speed a voice clip up (max x1.35) if it is longer than its scene window."""
    d = len(x) / audio.SR
    if d <= win:
        return x
    tempo = min(1.35, d / win)
    with tempfile.TemporaryDirectory() as td:
        a, b = os.path.join(td, "a.wav"), os.path.join(td, "b.wav")
        with wave.open(a, "wb") as w:
            w.setnchannels(1); w.setsampwidth(2); w.setframerate(audio.SR)
            w.writeframes((np.clip(x, -1, 1) * 32767).astype(np.int16).tobytes())
        subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-i", a, "-filter:a", f"atempo={tempo:.3f}", b], check=True)
        with wave.open(b, "rb") as w:
            y = np.frombuffer(w.readframes(w.getnframes()), dtype=np.int16).astype(np.float64) / 32767
    return y


def render_showreel(reel, cfg, out_mp4, fps=None, sub=None, with_voice=True):
    from playwright.sync_api import sync_playwright
    fps = int(fps or cfg.get("showreel_fps", 30)); sub = int(sub or cfg.get("showreel_sub", 3)); shutter = 0.75
    D = normalize(reel)
    work = tempfile.mkdtemp(prefix="showreel_")
    page_path = build_page(D, work)
    n = int(TOTAL * fps)
    silent = os.path.join(work, "silent.mp4")
    ff = subprocess.Popen(["ffmpeg", "-y", "-loglevel", "error", "-f", "rawvideo", "-pix_fmt", "rgb24", "-s", "1080x1920",
                           "-r", str(fps), "-i", "-", "-c:v", "libx264", "-preset", "medium", "-crf", "16", "-pix_fmt", "yuv420p", silent],
                          stdin=subprocess.PIPE)
    with sync_playwright() as p:
        br = p.chromium.launch(args=["--allow-file-access-from-files", "--no-sandbox"])
        pg = br.new_page(viewport={"width": 1080, "height": 1920})
        errs = []
        pg.on("pageerror", lambda e: errs.append(str(e)))
        pg.goto("file://" + page_path); pg.evaluate("window.READY"); pg.wait_for_timeout(250)
        ev = pg.evaluate("EV")
        for f in range(n):
            acc = None
            for k in range(sub):
                off = ((k + 0.5) / sub - 0.5) * shutter / fps if sub > 1 else 0.0
                t = min(max(f / fps + off, 0.0), TOTAL)
                pg.evaluate(f"seek({t:.5f})")
                im = np.asarray(Image.open(io.BytesIO(pg.screenshot(type="png"))).convert("RGB"), dtype=np.float32)
                acc = im if acc is None else acc + im
            ff.stdin.write((acc / sub).round().astype(np.uint8).tobytes())
            if f % 60 == 0:
                print(f"  showreel frame {f}/{n}", flush=True)
        br.close()
    ff.stdin.close(); ff.wait()
    if errs:
        print("  page errors:", errs[:3])
    engine = "none"; vo_clips = []
    if with_voice:
        try:
            clips, engine = voice.synthesize(D["vo"], cfg)
            for i, x in enumerate(clips):
                if x is not None and len(x):
                    vo_clips.append((VO_START[i], _fit_clip(x, VO_END[i] - VO_START[i])))
        except Exception as e:
            print("  voice failed:", e); engine = "none"
    audio.BPM = 120; audio.BEAT = 0.5
    wav = os.path.join(work, "track.wav")
    audio.make_soundtrack(_events(ev), TOTAL, wav, seed=sum(ord(c) for c in D["topic"]) % 10000, vo_clips=vo_clips)
    subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-i", silent, "-i", wav, "-map", "0:v", "-map", "1:a", "-c:v", "copy",
                    "-af", "loudnorm=I=-14:TP=-1.5:LRA=11", "-c:a", "aac", "-b:a", "192k", "-shortest", "-movflags", "+faststart", out_mp4], check=True)
    shutil.rmtree(work, ignore_errors=True)
    return engine
