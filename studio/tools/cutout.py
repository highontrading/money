"""Background-remove stock photos into transparent PNG cut-outs.

usage: cutout.py in.jpg out.png [--crop]   (--crop trims to the subject's bounding box)
Uses rembg (U2-Net, runs locally). Credits stay with the source photo.
"""
import sys
from PIL import Image
from rembg import remove, new_session

src, dst = sys.argv[1], sys.argv[2]
im = Image.open(src).convert("RGB")
out = remove(im, session=new_session("u2net"), alpha_matting=True, alpha_matting_foreground_threshold=240, alpha_matting_background_threshold=15)
if "--crop" in sys.argv:
    bbox = out.getchannel("A").point(lambda a: 255 if a > 20 else 0).getbbox()
    if bbox: out = out.crop(bbox)
out.save(dst)
print("ok", dst, out.size)
