"""Find and fetch openly licensed stock photos and video, with attribution.

usage:
  stock.py search commons-video "query" [n]   Wikimedia Commons video (WebM/OGV)
  stock.py search commons "query" [n]         Wikimedia Commons images
  stock.py search openverse "query" [n]       Openverse images (CC0 / PDM / BY / BY-SA only)
  stock.py search archive "query" [n]         Internet Archive movies (public domain / CC)
  stock.py fetch <reel> <key> commons "File:Title.webm"
  stock.py fetch <reel> <key> openverse <openverse-id>
  stock.py fetch <reel> <key> archive <identifier>/<file>
Files land in public/stock/<reel>/<key>.<ext>; credits in public/stock/credits.json.
No NC/ND licences are ever returned or fetched.
"""
import json, os, re, sys, time, urllib.parse, urllib.request
from html import unescape

UA = "MoneyTheoryStudio/0.2 (https://github.com/highontrading/money; educational explainer production)"
ROOT = os.path.join(os.path.dirname(__file__), "..", "public", "stock")
CREDITS = os.path.join(ROOT, "credits.json")
OK_LIC = re.compile(r"^(cc0|pdm|public domain|cc by(-sa)? [0-9.]+|cc-by(-sa)?-[0-9.]+|by|by-sa|cc by-sa [0-9.]+|godl-india|pd.*)$", re.I)


def get(url, tries=8, raw=False):
    for i in range(tries):
        try:
            with urllib.request.urlopen(urllib.request.Request(url, headers={"User-Agent": UA}), timeout=120) as r:
                data = r.read()
                return data if raw else json.loads(data)
        except Exception as e:
            print("  retry", repr(e)[:90], file=sys.stderr)
            time.sleep(5 + i * 8)
    raise RuntimeError("failed: " + url)


def strip(html):
    return re.sub(r"\s+", " ", unescape(re.sub(r"<[^>]+>", "", html or ""))).strip()


def allowed(lic):
    l = (lic or "").strip().lower()
    return bool(l) and "nc" not in l.split("-") and " nc" not in l and "nd" not in l.replace("-", " ").split() and OK_LIC.match(l) is not None


def commons_search(q, n, video):
    params = {"action": "query", "format": "json", "generator": "search", "gsrnamespace": 6, "gsrlimit": n,
              "gsrsearch": q + (" filetype:video" if video else " filetype:bitmap"),
              "prop": "imageinfo", "iiprop": "url|size|extmetadata|mime|mediatype", "iiurlwidth": 640,
              "iiextmetadatafilter": "LicenseShortName|Artist"}
    d = get("https://commons.wikimedia.org/w/api.php?" + urllib.parse.urlencode(params))
    out = []
    for p in d.get("query", {}).get("pages", {}).values():
        ii = p["imageinfo"][0]; m = ii.get("extmetadata", {})
        lic = m.get("LicenseShortName", {}).get("value", "")
        out.append({"title": p["title"], "w": ii.get("width"), "h": ii.get("height"), "dur": ii.get("duration"),
                    "mime": ii.get("mime"), "license": lic, "ok": allowed(lic),
                    "author": strip(m.get("Artist", {}).get("value"))[:50], "thumb": ii.get("thumburl")})
    return out


def openverse_search(q, n):
    params = {"q": q, "page_size": n, "license": "cc0,pdm,by,by-sa", "mature": "false"}
    d = get("https://api.openverse.org/v1/images/?" + urllib.parse.urlencode(params))
    return [{"id": r["id"], "title": (r.get("title") or "")[:60], "w": r.get("width"), "h": r.get("height"),
             "license": f"{r['license']} {r.get('license_version') or ''}".strip(), "ok": True,
             "author": (r.get("creator") or "")[:40], "source": r.get("source"), "thumb": r.get("thumbnail")}
            for r in d.get("results", [])]


def archive_search(q, n):
    params = {"q": f"({q}) AND mediatype:movies AND (licenseurl:*publicdomain* OR licenseurl:*creativecommons.org/licenses/by/* OR licenseurl:*creativecommons.org/licenses/by-sa/*)",
              "fl[]": ["identifier", "title", "licenseurl", "year"], "rows": n, "output": "json"}
    d = get("https://archive.org/advancedsearch.php?" + urllib.parse.urlencode(params, doseq=True))
    return [{"id": r["identifier"], "title": str(r.get("title"))[:70], "year": r.get("year"), "license": r.get("licenseurl")}
            for r in d["response"]["docs"]]


def save_credit(reel, key, rec):
    os.makedirs(ROOT, exist_ok=True)
    c = json.load(open(CREDITS)) if os.path.exists(CREDITS) else {}
    c.setdefault(reel, {})[key] = rec
    json.dump(c, open(CREDITS, "w"), indent=1, ensure_ascii=False)


def fetch(reel, key, src, ident):
    d_out = os.path.join(ROOT, reel); os.makedirs(d_out, exist_ok=True)
    if src == "commons":
        params = {"action": "query", "format": "json", "titles": ident, "prop": "imageinfo",
                  "iiprop": "url|extmetadata", "iiextmetadatafilter": "LicenseShortName|Artist", "iiurlwidth": 1920}
        d = get("https://commons.wikimedia.org/w/api.php?" + urllib.parse.urlencode(params))
        p = next(iter(d["query"]["pages"].values())); ii = p["imageinfo"][0]; m = ii["extmetadata"]
        lic = m.get("LicenseShortName", {}).get("value", "")
        if not allowed(lic): raise SystemExit(f"licence not allowed: {lic}")
        is_video = ident.lower().endswith((".webm", ".ogv", ".ogg", ".mpg", ".mpeg", ".mp4"))
        url = ii["url"] if is_video else (ii.get("thumburl") or ii["url"])
        ext = os.path.splitext(urllib.parse.urlparse(url).path)[1].lower()
        rec = {"title": p["title"], "page": ii["descriptionurl"], "license": lic, "author": strip(m.get("Artist", {}).get("value"))}
    elif src == "openverse":
        r = get(f"https://api.openverse.org/v1/images/{ident}/")
        url = r["url"]; ext = os.path.splitext(urllib.parse.urlparse(url).path)[1].lower() or ".jpg"
        rec = {"title": r.get("title"), "page": r.get("foreign_landing_url"), "license": f"{r['license']} {r.get('license_version') or ''}".strip(),
               "author": r.get("creator") or ""}
    elif src == "archive":
        item, fname = ident.split("/", 1)
        meta = get(f"https://archive.org/metadata/{item}")
        lic = meta["metadata"].get("licenseurl", "")
        if not lic: raise SystemExit("no licence on item")
        url = f"https://archive.org/download/{item}/{urllib.parse.quote(fname)}"; ext = os.path.splitext(fname)[1].lower()
        rec = {"title": meta["metadata"].get("title"), "page": f"https://archive.org/details/{item}", "license": lic,
               "author": meta["metadata"].get("creator") or ""}
    else:
        raise SystemExit("unknown source")
    path = os.path.join(d_out, key + ext)
    if not os.path.exists(path) or os.path.getsize(path) == 0:
        data = get(url, raw=True)  # download first so a failure leaves no empty file
        open(path, "wb").write(data)
    rec["file"] = os.path.relpath(path, ROOT)
    save_credit(reel, key, rec)
    print("ok", reel, key, rec["license"], "|", (rec["author"] or "")[:40], "|", path)


if __name__ == "__main__":
    cmd = sys.argv[1]
    if cmd == "search":
        kind, q = sys.argv[2], sys.argv[3]; n = int(sys.argv[4]) if len(sys.argv) > 4 else 12
        res = {"commons-video": lambda: commons_search(q, n, True), "commons": lambda: commons_search(q, n, False),
               "openverse": lambda: openverse_search(q, n), "archive": lambda: archive_search(q, n)}[kind]()
        print(json.dumps(res, ensure_ascii=False, indent=0))
    elif cmd == "fetch":
        fetch(*sys.argv[2:6])
