# Turn white-paper ink paintings into ink-coloured layers with alpha = ink density.
import sys, numpy as np
from PIL import Image
src, dst = sys.argv[1], sys.argv[2]
gain = float(sys.argv[3]) if len(sys.argv) > 3 else 1.0  # >1 darkens pale washes
L = np.asarray(Image.open(src).convert("L"), dtype=np.float32)
wp = np.percentile(L, 97)          # paper white point
a = np.clip((wp - L) / (wp - 8), 0, 1)
a[a < 0.025] = 0                   # kill paper noise
a = np.clip(a * gain, 0, 1)
out = np.zeros((*L.shape, 4), np.uint8)
out[..., 0], out[..., 1], out[..., 2] = 0x15, 0x12, 0x0e
out[..., 3] = (a * 255).round().astype(np.uint8)
Image.fromarray(out, "RGBA").save(dst, "WEBP", quality=84, method=6)
assert Image.open(dst).mode == "RGBA"
print(dst, "wp", wp)
