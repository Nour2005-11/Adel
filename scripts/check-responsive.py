import asyncio, os, json
from playwright.async_api import async_playwright

BASE = "http://localhost:4173"
PAGES = {
    "home": "/index.html",
    "case": "/case.html?id=ADL-C-2481",
    "track": "/track.html?code=ADL-7K2M",
    "mine": "/my-giving.html",
    "partners": "/partners.html",
}
WIDTHS = [320, 360, 390, 430, 600, 768, 1024, 1280, 1440]
OUT = "/home/ubuntu/rs"
os.makedirs(OUT, exist_ok=True)

CHECK = """
() => {
  const vw = document.documentElement.clientWidth;
  const out = [];
  document.querySelectorAll('body *').forEach(el => {
    const r = el.getBoundingClientRect();
    if (r.width === 0 || r.height === 0) return;
    const cs = getComputedStyle(el);
    if (cs.position === 'fixed' || cs.visibility === 'hidden' || cs.display === 'none') return;
    if (r.right > vw + 1 || r.left < -1) {
      const id = el.tagName.toLowerCase() + (el.className && typeof el.className === 'string' ? '.' + el.className.trim().split(/\\s+/).join('.') : '');
      out.push({el: id.slice(0, 70), left: Math.round(r.left), right: Math.round(r.right), w: Math.round(r.width)});
    }
  });
  // tap targets smaller than 40px
  const small = [];
  document.querySelectorAll('a, button, select, input').forEach(el => {
    const r = el.getBoundingClientRect();
    if (r.width === 0) return;
    if (r.height < 36) small.push({el: el.tagName.toLowerCase() + '.' + (typeof el.className === 'string' ? el.className.trim().split(/\\s+/)[0] : ''), h: Math.round(r.height)});
  });
  return {vw, scroll: document.documentElement.scrollWidth, over: out.slice(0, 6), small: small.slice(0, 6)};
}
"""

async def main():
    report = {}
    async with async_playwright() as p:
        b = await p.chromium.launch()
        for name, path in PAGES.items():
            for w in WIDTHS:
                pg = await b.new_page(viewport={"width": w, "height": 900}, device_scale_factor=1)
                await pg.goto(BASE + path, wait_until="networkidle")
                await pg.wait_for_timeout(300)
                r = await pg.evaluate(CHECK)
                key = f"{name}@{w}"
                flags = []
                if r["scroll"] > r["vw"]: flags.append(f"OVERFLOW {r['scroll']}>{r['vw']}")
                if r["over"]: flags.append("wide:" + ", ".join(o["el"] for o in r["over"][:3]))
                if r["small"]: flags.append("small:" + ", ".join(s["el"] for s in r["small"][:3]))
                if flags: report[key] = flags
                if name in ("home", "case", "track") and w in (320, 390, 768):
                    await pg.screenshot(path=f"{OUT}/{name}-{w}.png", full_page=True)
                await pg.close()
        await b.close()
    print(json.dumps(report, ensure_ascii=False, indent=1))

asyncio.run(main())
