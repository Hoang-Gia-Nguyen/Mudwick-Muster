"""Turn a cut-out sprite into pixel art: brightened limited palette, 1 px dark outline, rim light on the lit (upper-left) edge.
Usage: pixelize.py IN.png OUT.png [--h 96] [--colors 16]
"""
import argparse
import numpy as np
from PIL import Image, ImageEnhance

ap = argparse.ArgumentParser()
ap.add_argument("src"); ap.add_argument("dst")
ap.add_argument("--h", type=int, default=96); ap.add_argument("--colors", type=int, default=16)
a = ap.parse_args()

im = Image.open(a.src).convert("RGBA")
H = a.h - 2                                  # leave room for the outline
W = max(1, round(im.width * H / im.height))
sm = im.resize((W, H), Image.BOX)
alpha = np.array(sm.split()[3]) > 110
rgb = ImageEnhance.Color(sm.convert("RGB")).enhance(1.3)
rgb = ImageEnhance.Contrast(rgb).enhance(1.25)
rgb = ImageEnhance.Brightness(rgb).enhance(1.0)
pal = rgb.quantize(colors=a.colors, method=Image.MEDIANCUT, dither=Image.NONE).convert("RGB")
px = np.array(pal).astype(np.int16)

# pad for outline
pad = lambda m: np.pad(m, 1)
al = pad(alpha)
px = np.pad(px, ((1, 1), (1, 1), (0, 0)))
# rim light: opaque pixel whose upper-left or left/top neighbour is empty
up = np.roll(al, 1, 0); left = np.roll(al, 1, 1); ul = np.roll(up, 1, 1)
rim = al & (~up | ~left | ~ul)
px[rim] = np.clip(px[rim] * 1.15 + 14, 0, 255)
# outline: empty pixel touching an opaque one (4-neighbour)
nb = np.roll(al, 1, 0) | np.roll(al, -1, 0) | np.roll(al, 1, 1) | np.roll(al, -1, 1)
line = ~al & nb
px[line] = (24, 18, 32)
out = np.dstack([px.astype(np.uint8), ((al | line) * 255).astype(np.uint8)])
Image.fromarray(out, "RGBA").save(a.dst)
print(a.dst, out.shape[1], out.shape[0])
