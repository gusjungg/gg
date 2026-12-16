# Cuts the host and side dancers from the people set and bakes dramatic lighting into every figure.
import sys, numpy as np
from PIL import Image, ImageFilter, ImageDraw
from collections import deque
sys.path.insert(0, '/home/user/gg/source/tools')
from rasterize_recolor import recolor_img
ART = '/home/user/gg/source/art/'
ORIG = Image.open('/home/user/ccd-site/art/ppl1-orig.png').convert('RGBA')
CI = Image.open('/home/user/ccd-site/art/ppl1-ci.png').convert('RGBA')
F = 3600 / 1250

def largest(arr_alpha):
    a = arr_alpha > 8; h, w = a.shape
    lab = np.zeros((h, w), np.int32); n = 0; best = (0, 0)
    for y in range(0, h, 2):
        for x in range(0, w, 2):
            if a[y, x] and not lab[y, x]:
                n += 1; q = deque([(y, x)]); lab[y, x] = n; cnt = 0
                while q:
                    cy, cx = q.popleft(); cnt += 1
                    for dy, dx in ((1, 0), (-1, 0), (0, 1), (0, -1)):
                        ny, nx = cy + dy, cx + dx
                        if 0 <= ny < h and 0 <= nx < w and a[ny, nx] and not lab[ny, nx]:
                            lab[ny, nx] = n; q.append((ny, nx))
                if cnt > best[1]: best = (n, cnt)
    return lab == best[0]

def cut(src, box):
    c = src.crop(tuple(int(v * F) for v in box)); arr = np.asarray(c).copy()
    keep = largest(arr[..., 3]); arr[..., 3] = np.where(keep, arr[..., 3], 0)
    out = Image.fromarray(arr); return out.crop(out.getbbox())

def hexrgb(h): return np.array([int(h[i:i + 2], 16) for i in (1, 3, 5)], float)

def dramatic(im, rim='#E3B57F'):
    """Warm key light from upper left, falloff to the feet, soft inner shadow and a gold rim."""
    a = np.asarray(im).astype(float); rgb = a[..., :3]; al = a[..., 3] / 255; h, w = al.shape
    yy, xx = np.mgrid[0:h, 0:w]
    light = 1.16 - 0.36 * (yy / h) - 0.10 * (xx / w)          # brighter top-left, darker toward the feet
    blur = np.asarray(Image.fromarray((al * 255).astype('uint8')).filter(ImageFilter.GaussianBlur(max(3, w / 45)))).astype(float) / 255
    inner = np.clip(1 - (1 - blur) * 1.6, 0.55, 1)            # darken near the silhouette edges
    shift = np.zeros_like(al); d = max(2, int(w / 120))
    shift[d:, d:] = al[:-d, :-d]                              # alpha seen from the light: top-left edges have none
    rimmask = np.clip(al - shift, 0, 1)
    rimmask = np.asarray(Image.fromarray((rimmask * 255).astype('uint8')).filter(ImageFilter.GaussianBlur(1.2))).astype(float) / 255
    out = rgb * (light * inner)[..., None]
    out = out * (1 - rimmask[..., None] * 0.75) + hexrgb(rim) * rimmask[..., None] * 0.75
    a[..., :3] = np.clip(out, 0, 255); return Image.fromarray(a.astype('uint8'))

def save(im, name, maxh=720):
    im = im.copy(); im.thumbnail((620, maxh), Image.LANCZOS)
    im.save(ART + name, 'WEBP', quality=90, method=6); print(name, im.size)

# --- the host: arms open in front of the red curtain; drop the curtain, restyle in a cream suit with a hat
host = ORIG.crop(tuple(int(v * F) for v in (372, 650, 556, 930)))
a = np.asarray(host).astype(int).copy(); r, g, b = a[..., 0], a[..., 1], a[..., 2]
curtain = (r > 90) & (g < 90) & (b < 90) & (r - g > 60)       # curtain reds and their dark folds
a[..., 3] = np.where(curtain, 0, a[..., 3])
keep = largest(a[..., 3].astype(np.uint8)); a[..., 3] = np.where(keep, a[..., 3], 0)
host = Image.fromarray(a.astype('uint8')); host = host.crop(host.getbbox())
arr = np.asarray(host).astype(int).copy(); h = arr.shape[0]
R, G, B, A = arr[..., 0], arr[..., 1], arr[..., 2], arr[..., 3]
dark = (R < 70) & (G < 70) & (B < 70) & (A > 0)
headrows = np.zeros_like(dark); headrows[: int(h * 0.105)] = True
suit = dark & ~headrows
arr[suit] = [248, 229, 194, 255]                              # cream suit (#F8E5C2)
arr[dark & headrows] = [20, 18, 54, 255]                      # hair stays midnight
white = (R > 215) & (G > 215) & (B > 215) & (A > 0)
arr[white] = [218, 183, 135, 255]                             # shirt in sand (#DAB787)
host = Image.fromarray(arr.astype('uint8'))
host = recolor_img(host)                                      # snap skin and everything else to CI
# hat: cream crown and brim with a midnight band, sitting on the head
al = np.asarray(host)[..., 3] > 0; rows = np.where(al.any(1))[0]; top = rows[0]
headcols = np.where(al[top:top + int(h * 0.09)].any(0))[0]
hx0, hx1 = headcols[0], headcols[-1]; cx = (hx0 + hx1) / 2; hw = hx1 - hx0
pad = int(hw * 0.9); canvas = Image.new('RGBA', (host.width, host.height + pad), (0, 0, 0, 0)); canvas.paste(host, (0, pad))
dr = ImageDraw.Draw(canvas); by = pad + top + hw * 0.32
dr.ellipse([cx - hw * 0.95, by - hw * 0.16, cx + hw * 0.95, by + hw * 0.16], fill=(248, 229, 194, 255))
dr.rounded_rectangle([cx - hw * 0.55, by - hw * 0.62, cx + hw * 0.55, by + hw * 0.02], radius=int(hw * 0.18), fill=(248, 229, 194, 255))
dr.rectangle([cx - hw * 0.56, by - hw * 0.2, cx + hw * 0.56, by - hw * 0.04], fill=(20, 18, 54, 255))
dr.ellipse([cx - hw * 0.95, by - hw * 0.08, cx + hw * 0.95, by + hw * 0.16], outline=(218, 183, 135, 255), width=max(2, int(hw * 0.05)))
host = canvas.crop(canvas.getbbox())
save(dramatic(host), 'p-host.webp', 760)

# --- side dancers (already CI-recoloured)
for name, box in {'balletman': (242, 42, 392, 310), 'couple': (882, 334, 1134, 586), 'flapper': (786, 90, 894, 302), 'ballerina2': (1070, 952, 1200, 1210)}.items():
    save(dramatic(cut(CI, box)), f'd-{name}.webp')
# --- re-light the existing figures
for k in ['A', 'B', 'C', 'D', 'ballerina']:
    im = Image.open(ART + f'p-{k}.webp').convert('RGBA'); dramatic(im).save(ART + f'p-{k}-lit.webp', 'WEBP', quality=90, method=6)
