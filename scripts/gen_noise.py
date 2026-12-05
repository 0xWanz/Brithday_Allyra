
from PIL import Image
import numpy as np
rng = np.random.default_rng(3)
size = 160
n = rng.normal(128, 26, (size, size))
img = Image.fromarray(np.clip(n, 0, 255).astype("uint8"), mode="L").convert("RGB")
img.save("public/noise.png", optimize=True)
print("noise ok")
