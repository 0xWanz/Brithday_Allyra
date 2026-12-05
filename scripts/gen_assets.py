import math
import random
from pathlib import Path

import numpy as np
from PIL import Image, ImageDraw, ImageFilter

random.seed(7)
np.random.seed(7)

OUT = Path("public/photos")
OUT.mkdir(parents=True, exist_ok=True)
W, H = 1200, 1500

PALETTES = [
    # top, bottom, bokeh colours
    ((34, 18, 40), (122, 46, 78), [(255, 184, 213), (255, 143, 190), (196, 99, 143), (255, 214, 233)]),
    ((26, 14, 33), (94, 34, 66), [(255, 200, 220), (255, 143, 190), (163, 77, 206), (255, 170, 200)]),
    ((40, 22, 30), (150, 78, 66), [(255, 214, 170), (255, 168, 140), (255, 143, 190), (255, 236, 205)]),
    ((12, 10, 30), (38, 24, 66), [(150, 130, 255), (200, 170, 255), (255, 184, 213), (255, 247, 251)]),
    ((20, 20, 38), (60, 40, 84), [(180, 160, 240), (255, 155, 190), (120, 200, 220), (255, 220, 235)]),
    ((38, 16, 38), (120, 44, 92), [(255, 200, 225), (255, 130, 175), (210, 120, 210), (255, 240, 246)]),
]


def vertical_gradient(top, bottom):
    t = np.linspace(0, 1, H)[:, None, None]
    arr = np.array(top) * (1 - t) + np.array(bottom) * t
    return np.repeat(arr, W, axis=1)


def add_bokeh(base, colors, count=46, blur_factor=1.0):
    layer = Image.new("RGBA", (W // 2, H // 2), (0, 0, 0, 0))
    d = ImageDraw.Draw(layer)
    for _ in range(count):
        cx = random.uniform(-0.1, 1.1) * layer.width
        cy = random.uniform(-0.1, 1.1) * layer.height
        r = random.uniform(0.012, 0.13) * layer.width
        c = random.choice(colors)
        alpha = random.randint(34, 120)
        # soft disc
        d.ellipse([cx - r, cy - r * 0.94, cx + r, cy + r * 1.06], fill=c + (alpha,))
        # brighter rim, like a real bokeh highlight
        d.ellipse(
            [cx - r * 0.94, cy - r * 0.88, cx + r * 0.94, cy + r * 1.0],
            outline=c + (min(255, alpha + 60),),
            width=max(1, int(r * 0.14)),
        )
        # inner hot spot
        d.ellipse(
            [cx - r * 0.42, cy - r * 0.42, cx + r * 0.42, cy + r * 0.42],
            fill=c + (min(255, alpha + 24),),
        )
    layer = layer.filter(ImageFilter.GaussianBlur(7 * blur_factor)).resize((W, H), Image.LANCZOS)
    base = base.convert("RGBA")
    base.alpha_composite(layer)
    return base


def add_light_haze(img, color, strength=0.5, angle=-24):
    haze = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    d = ImageDraw.Draw(haze)
    cx, cy = W * random.uniform(0.2, 0.8), H * random.uniform(0.2, 0.5)
    length = random.uniform(0.9, 1.6) * max(W, H)
    rad = math.radians(angle + random.uniform(-12, 12))
    dx, dy = math.cos(rad) * length / 2, math.sin(rad) * length / 2
    width = random.uniform(0.06, 0.16) * W
    d.line([(cx - dx, cy - dy), (cx + dx, cy + dy)], fill=color + (int(70 * strength),), width=int(width))
    haze = haze.filter(ImageFilter.GaussianBlur(70))
    out = img.convert("RGBA")
    out.alpha_composite(haze)
    return out


def add_vignette(img, strength=0.62):
    yy, xx = np.mgrid[0:H, 0:W]
    cx, cy = W / 2, H / 2
    dist = np.sqrt(((xx - cx) / (W * 0.62)) ** 2 + ((yy - cy) / (H * 0.62)) ** 2)
    mask = np.clip(1 - strength * np.clip(dist - 0.35, 0, 1.4) ** 1.25, 0.12, 1)
    arr = np.array(img.convert("RGB")).astype(np.float32) * mask[:, :, None]
    return Image.fromarray(np.clip(arr, 0, 255).astype(np.uint8))


def add_grain(img, amount=0.85):
    arr = np.array(img).astype(np.float32)
    noise = np.random.normal(0, amount, (H, W, 1))
    arr = arr + noise
    return Image.fromarray(np.clip(arr, 0, 255).astype(np.uint8))


for i, (top, bottom, colors) in enumerate(PALETTES, start=1):
    base = Image.fromarray(vertical_gradient(top, bottom).astype(np.uint8))
    img = add_bokeh(base, colors, count=random.randint(38, 60), blur_factor=random.uniform(0.8, 1.5))
    img = add_light_haze(img, random.choice(colors), strength=random.uniform(0.35, 0.75))
    img = add_light_haze(img, (255, 247, 251), strength=0.3, angle=random.uniform(10, 60))
    img = add_vignette(img)
    img = add_grain(img)
    # dither to kill banding in the smooth gradients
    img = img.filter(ImageFilter.GaussianBlur(0.4))
    img.save(
        OUT / f"photo-{i}.jpg",
        quality=95,
        optimize=True,
        progressive=True,
        subsampling=0,
    )
    print("wrote", OUT / f"photo-{i}.jpg")


# ---------- OG image ----------
def load_font(path, size):
    from PIL import ImageFont

    try:
        return ImageFont.truetype(path, size)
    except Exception:
        return ImageFont.truetype("/usr/share/fonts/truetype/dejavu/DejaVuSerif.ttf", size)


OG_W, OG_H = 1200, 630
og = Image.fromarray(vertical_gradient((20, 11, 26), (52, 24, 62)).astype(np.uint8)).resize((OG_W, OG_H))
og = og.convert("RGBA")
og = add_bokeh(og, [(255, 184, 213), (255, 143, 190), (163, 77, 206)], count=34, blur_factor=1.1)

glow = Image.new("RGBA", (OG_W, OG_H), (0, 0, 0, 0))
gd = ImageDraw.Draw(glow)
gd.ellipse([OG_W * 0.55, -OG_H * 0.5, OG_W * 1.25, OG_H * 0.9], fill=(255, 143, 190, 60))
glow = glow.filter(ImageFilter.GaussianBlur(120))
og.alpha_composite(glow)

d = ImageDraw.Draw(og)
serif = load_font("assets-fonts/playfair-display/playfair-display-v40-latin-700.ttf", 150)
small = load_font("assets-fonts/dm-sans/dm-sans-v17-latin-500.ttf", 24)
hand = load_font("assets-fonts/Sacramento-Regular.ttf", 42)

d.text((80, 96), "SELAMAT  ULANG  TAHUN", font=small, fill=(255, 184, 213, 225))
d.text((74, 138), "Allyra", font=serif, fill=(255, 247, 251, 255))
d.text((82, 330), "Sebuah semesta kecil, dibuat khusus untukmu.", font=hand, fill=(255, 184, 213, 235))
d.rectangle([80, 400, 380, 402], fill=(255, 143, 190, 90))

og.convert("RGB").save("public/og.jpg", quality=92, optimize=True, progressive=True)
print("wrote public/og.jpg")
