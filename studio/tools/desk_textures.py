"""Portrait desk-surface plates from the landscape wood photos in public/stock/_desk.

Rotating to portrait halves the upscale needed for a 1080x1920 frame (plus
overscan); a mild unsharp mask keeps the grain crisp under the camera push.
"""
import os
from PIL import Image, ImageFilter, ImageOps

SRC = os.path.join(os.path.dirname(__file__), "..", "public", "stock", "_desk")
OUT = os.path.join(os.path.dirname(__file__), "..", "public", "img", "proc")
os.makedirs(OUT, exist_ok=True)
for k in ("oak", "walnut", "teak"):
    p = os.path.join(SRC, k + ".jpg")
    if not os.path.exists(p): continue
    im = Image.open(p).convert("RGB")
    if im.width > im.height: im = im.rotate(90, expand=True)
    im = ImageOps.fit(im, (1320, 2160), Image.LANCZOS)
    im = im.filter(ImageFilter.UnsharpMask(radius=2.2, percent=90, threshold=2))
    im.save(os.path.join(OUT, f"desk_{k}.jpg"), quality=90)
    print("ok", k)
