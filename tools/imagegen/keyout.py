"""Cut a sprite out of a flat magenta background (chroma key + despill), trim to its bounding box.
Usage: keyout.py IN.png OUT.png [--pad 8] [--ref-box x0,y0,x1,y1]   (a shared box keeps animation frames aligned)
"""
import argparse, json, sys
import numpy as np, cv2

ap = argparse.ArgumentParser()
ap.add_argument("src"); ap.add_argument("dst")
ap.add_argument("--box", help="shared crop x0,y0,x1,y1 (pixels); otherwise tight bbox")
ap.add_argument("--print-box", action="store_true")
a = ap.parse_args()

im = cv2.imread(a.src, cv2.IMREAD_COLOR).astype(np.float32)  # BGR
b, g, r = im[..., 0], im[..., 1], im[..., 2]
# magenta-ness: red and blue high, green low
m = np.minimum(r, b) - g
alpha = np.clip(1.0 - (m - 40.0) / 90.0, 0, 1)            # soft key
alpha = (alpha > 0.5).astype(np.uint8) * 255
# keep the largest connected component(s), drop specks and holes in the background
n, lab, st, _ = cv2.connectedComponentsWithStats(alpha, connectivity=8)
keep = np.zeros_like(alpha)
for i in range(1, n):
    if st[i, cv2.CC_STAT_AREA] > 0.002 * alpha.size:
        keep[lab == i] = 255
alpha = keep
alpha = cv2.GaussianBlur(alpha, (0, 0), 0.8)
# despill: pull magenta fringe toward grey on edge pixels
edge = (alpha > 0) & (alpha < 255)
spill = np.clip(np.minimum(r, b) - g, 0, None)
for ch in (r, b):
    ch[edge] = np.minimum(ch[edge], g[edge] + 10)
out = np.dstack([im[..., 0], im[..., 1], im[..., 2], alpha]).astype(np.uint8)
ys, xs = np.where(alpha > 8)
bbox = (xs.min(), ys.min(), xs.max() + 1, ys.max() + 1)
if a.print_box:
    print(json.dumps(bbox, default=int)); sys.exit()
x0, y0, x1, y1 = [int(v) for v in a.box.split(",")] if a.box else bbox
cv2.imwrite(a.dst, out[y0:y1, x0:x1])
print(a.dst, (x1 - x0, y1 - y0))
