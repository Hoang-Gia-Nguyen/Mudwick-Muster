"""Build the Crypt of Mild Regret art from pictures already in the game (no image model involved).
Usage: remix-foes.py WORKDIR OUTDIR   WORKDIR holds PNG copies: cast, r-marrow, r-sand, press, sand-u, keyed/bat
"""
import sys
import cv2, numpy as np
src, out = sys.argv[1].rstrip("/") + "/", sys.argv[2].rstrip("/") + "/"
rng = np.random.default_rng(7)

def load(name): return cv2.imread(src + name + ".png", -1).astype(np.float32)
def cell(i):
    c = load("cast"); h, w = c.shape[0] // 3, c.shape[1] // 4
    return c[i // 4 * h:(i // 4 + 1) * h, i % 4 * w:(i % 4 + 1) * w].copy()
def luma(im): return (im[..., 0] * .11 + im[..., 1] * .59 + im[..., 2] * .3) / 255
def ramp(l, stops):
    xs = [s[0] for s in stops]
    return np.dstack([np.interp(l, xs, [s[1][k] for s in stops]) for k in (2, 1, 0)])
def spectral(im, stops, keep=.25, fade=.55):
    """Ghost: recolour by brightness, let the lower body dissolve into mist, add a soft halo."""
    l = luma(im); h, w = l.shape
    rgb = ramp(l, stops) * (1 - keep) + im[..., :3] * keep
    ys = np.linspace(0, 1, h)[:, None]
    wave = np.sin(np.linspace(0, 14, w))[None] * .035
    alpha = im[..., 3] / 255 * np.clip(1.12 - np.clip((ys + wave - fade) / (1 - fade), 0, 1) * 1.02, 0, 1) * .94
    halo = cv2.GaussianBlur(im[..., 3] / 255, (0, 0), 9) * .5 * (1 - np.clip((ys - fade) / (1 - fade), 0, 1))
    glow = np.array(stops[-2][1][::-1], np.float32)
    a = alpha + halo * (1 - alpha)
    rgb = (rgb * alpha[..., None] + glow * (halo * (1 - alpha))[..., None]) / np.maximum(a, 1e-3)[..., None]
    return np.dstack([rgb, a * 255])
def stone(im):
    l = luma(im); h, w = l.shape
    grain = cv2.GaussianBlur(rng.normal(0, 1, (h, w)).astype(np.float32), (0, 0), 1.2) * .16
    blot = cv2.GaussianBlur(rng.normal(0, 1, (h, w)).astype(np.float32), (0, 0), 13) * 9
    rgb = ramp(np.clip(l * 1.15 + grain * (l > .12), 0, 1), [(0, (18, 20, 34)), (.35, (84, 90, 112)), (.7, (150, 156, 172)), (1, (226, 230, 235))])
    moss = np.clip(blot - .45, 0, 1)[..., None] * (l > .15)[..., None] * .75
    rgb = rgb * (1 - moss) + np.array([70, 142, 98]) * moss
    warm = (im[..., 2] > 215) & (im[..., 1] > 200) & (im[..., 0] > 190)          # eyes and tusks stay lit
    rgb[warm] = [90, 190, 255]
    return np.dstack([rgb, im[..., 3]])
def finish(im, name, size=300):
    ys, xs = np.where(im[..., 3] > 10); im = im[ys.min():ys.max() + 1, xs.min():xs.max() + 1]
    k = (size - 8) / max(im.shape[:2]); im[..., :3] *= im[..., 3:] / 255
    im = cv2.resize(im, None, fx=k, fy=k, interpolation=cv2.INTER_AREA if k < 1 else cv2.INTER_CUBIC)
    a = np.maximum(im[..., 3:], 1) / 255; im[..., :3] /= a
    # A square canvas with the feet on its lower edge, like every other token.
    c = np.zeros((size, size, 4), np.float32); y, x = size - im.shape[0], (size - im.shape[1]) // 2
    c[y:y + im.shape[0], x:x + im.shape[1]] = im
    cv2.imwrite(out + name + ".png", np.clip(c, 0, 255).astype(np.uint8))

teal = [(0, (8, 26, 58)), (.35, (30, 104, 132)), (.7, (110, 226, 214)), (1, (240, 255, 246))]
violet = [(0, (20, 10, 48)), (.35, (84, 52, 140)), (.7, (176, 150, 236)), (1, (250, 246, 255))]
green = [(0, (8, 24, 32)), (.3, (40, 58, 100)), (.68, (104, 220, 176)), (1, (244, 255, 236))]
flip = lambda im: im[:, ::-1].copy()
finish(load("keyed/bat"), "bat")
finish(spectral(cell(2), teal, .22), "memo")
finish(spectral(cell(3), violet, .2), "drowned")
finish(stone(cell(4)), "gargoyle")
sk = flip(load("r-marrow")); l = luma(sk)
cloth = np.clip((cv2.GaussianBlur(sk[..., 2] - sk[..., 0], (0, 0), 1.1) - 112) / 26, 0, 1)[..., None]                                  # gold robe to union blue
finish(np.dstack([ramp(l, [(0, (12, 14, 34)), (.5, (62, 88, 168)), (1, (190, 214, 255))]) * cloth + sk[..., :3] * (1 - cloth), sk[..., 3]]), "skeleton")
finish(spectral(flip(load("r-sand")), green, .3, .72), "librarian", 340)

u = load("sand-u")[..., :3]; g = ramp(luma(u), green) * .72 + u * .28
cv2.imwrite(out + "librarian-ult.png", np.clip(g, 0, 255).astype(np.uint8))

p = load("press")[..., :3][:, ::-1]; l = luma(p); h, w = l.shape
night = ramp(np.clip(l * 1.05, 0, 1), [(0, (7, 5, 24)), (.3, (52, 34, 96)), (.6, (112, 84, 176)), (.85, (150, 220, 226)), (1, (244, 255, 250))])
lamp = np.clip((p[..., 2] - p[..., 0] - 95) / 90, 0, 1)[..., None]                 # lanterns burn teal
b = night * .8 + p * np.array([1.1, .75, .8]) * .2
b = b * (1 - lamp * .75) + ramp(np.clip(l * 1.5, 0, 1), teal) * lamp * .75
b += cv2.GaussianBlur((lamp * np.array([190, 210, 70])).astype(np.float32), (0, 0), 16) * .8
yy, xx = np.mgrid[0:h, 0:w]; vig = 1 - .45 * (((xx / w - .5) / .5) ** 2 * .7 + ((yy / h - .42) / .6) ** 2 * .3)
cv2.imwrite(out + "crypt-bg.png", np.clip(cv2.resize((b * vig[..., None]).astype(np.float32), (1536, 768), interpolation=cv2.INTER_CUBIC), 0, 255).astype(np.uint8))
