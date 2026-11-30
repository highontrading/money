"""Write src/data/stock-manifest.json: every usable file under public/stock (non-empty),
so v2 scenes can prefer a video when it was downloaded and fall back to a photo."""
import json, os
root = os.path.join(os.path.dirname(__file__), "..", "public")
files = []
for d, _, fs in os.walk(os.path.join(root, "stock")):
    for f in fs:
        p = os.path.join(d, f)
        if os.path.getsize(p) > 0 and not f.endswith((".json", ".webm", ".ogv")):
            files.append(os.path.relpath(p, root).replace(os.sep, "/"))
json.dump(sorted(files), open(os.path.join(os.path.dirname(__file__), "..", "src", "data", "stock-manifest.json"), "w"), indent=0)
print(len(files), "files")
