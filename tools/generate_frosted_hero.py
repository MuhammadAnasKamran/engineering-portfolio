"""Generate pre-rendered pebbled frosted-glass WebPs for the 6 hero cutouts.

Reads sharp cutouts from assets/hero/<name>.webp and writes pre-frosted siblings
to assets/hero/<name>-frosted.webp. Uses proportional transparent padding
(PAD_FRAC = 0.22 on each axis) so every frosted WebP keeps the exact same aspect
ratio as its sharp counterpart and aligns 1:1 with CSS `scale: 1.44`.

Re-run any time hero cutouts change:
    python3 tools/generate_frosted_hero.py
"""
from pathlib import Path
import numpy as np
from PIL import Image, ImageFilter

ROOT = Path(__file__).resolve().parent.parent
HERO_DIR = ROOT / "assets" / "hero"

PAD_FRAC = 0.22  # total scale = 1 + 2 * 0.22 = 1.44
MAX_DIM = 420    # blurred images stay crisp at 420 px and weigh ~34-49 KB

# Approximate desktop CSS display width for each item so blur/grain matches CSS px
CSS_WIDTH = {
    "hv-charger-box": 340,
    "robotic-arm": 310,
    "underwater-rov": 380,
    "gpu-cooling": 245,
    "clp-robot": 230,
    "power-monitor": 215,
}


def fractal_noise_2d(h, w, base_freq, seed=11):
    rng = np.random.default_rng(seed)
    acc = np.zeros((h, w), dtype=np.float32)
    amp = 0.65
    freq = base_freq
    for _ in range(2):
        gh = max(2, int(round(h * freq)))
        gw = max(2, int(round(w * freq)))
        grid = rng.random((gh, gw), dtype=np.float32)
        im = Image.fromarray((grid * 255).astype(np.uint8)).resize((w, h), Image.BICUBIC)
        acc += (np.asarray(im, dtype=np.float32) / 255.0 - 0.5) * amp
        freq *= 2.0
        amp *= 0.5
    return acc


def frost_cutout(src_path: Path, out_path: Path):
    stem = src_path.stem
    im = Image.open(src_path).convert("RGBA")

    pad_x = int(round(im.width * PAD_FRAC))
    pad_y = int(round(im.height * PAD_FRAC))
    canvas = Image.new("RGBA", (im.width + 2 * pad_x, im.height + 2 * pad_y), (0, 0, 0, 0))
    canvas.paste(im, (pad_x, pad_y))

    scale_down = min(1.0, MAX_DIM / max(canvas.width, canvas.height))
    nw = max(1, int(round(canvas.width * scale_down)))
    nh = max(1, int(round(canvas.height * scale_down)))
    canvas = canvas.resize((nw, nh), Image.LANCZOS)

    orig_w_in_canvas = im.width * scale_down
    px_per_css = orig_w_in_canvas / CSS_WIDTH.get(stem, 300)

    # 1. Bake drop-shadow matching CSS drop-shadow(0 18px 28px rgba(18,38,68,0.28))
    shadow_alpha = canvas.split()[3].filter(ImageFilter.GaussianBlur(radius=14 * px_per_css))
    shadow = Image.new("RGBA", canvas.size, (18, 38, 68, 0))
    sh_a = (np.asarray(shadow_alpha, dtype=np.float32) * 0.28).clip(0, 255).astype(np.uint8)
    shadow.putalpha(Image.fromarray(sh_a))
    shadow_shifted = Image.new("RGBA", canvas.size, (0, 0, 0, 0))
    shadow_shifted.paste(shadow, (0, int(round(12 * px_per_css))))
    composed = Image.alpha_composite(shadow_shifted, canvas)

    # 2. Premultiply RGB by alpha before Gaussian blur (matches SVG sRGB blur)
    arr = np.asarray(composed, dtype=np.float32) / 255.0
    a = arr[..., 3:4]
    pm = np.concatenate([arr[..., :3] * a, a], axis=-1)

    blur_sigma = 9.5 * px_per_css
    pm_blurred = np.zeros_like(pm)
    for c in range(4):
        ch_im = Image.fromarray((pm[..., c] * 255).clip(0, 255).astype(np.uint8))
        ch_im = ch_im.filter(ImageFilter.GaussianBlur(radius=blur_sigma))
        pm_blurred[..., c] = np.asarray(ch_im, dtype=np.float32) / 255.0

    # 3. Pebbled wet-glass micro-refraction
    h, w = pm_blurred.shape[:2]
    bf = min(0.45, 0.42 / max(px_per_css, 0.5))
    dx = fractal_noise_2d(h, w, bf, seed=11) * (15.0 * px_per_css)
    dy = fractal_noise_2d(h, w, bf, seed=29) * (15.0 * px_per_css)

    yy, xx = np.mgrid[0:h, 0:w].astype(np.float32)
    sx = np.clip(np.round(xx + dx).astype(np.int32), 0, w - 1)
    sy = np.clip(np.round(yy + dy).astype(np.int32), 0, h - 1)
    refracted = pm_blurred[sy, sx]

    # 4. Silky post-blur
    silky_sigma = max(0.35, 0.5 * px_per_css)
    silky = np.zeros_like(refracted)
    for c in range(4):
        ch_im = Image.fromarray((refracted[..., c] * 255).clip(0, 255).astype(np.uint8))
        ch_im = ch_im.filter(ImageFilter.GaussianBlur(radius=silky_sigma))
        silky[..., c] = np.asarray(ch_im, dtype=np.float32) / 255.0

    # 5. Unpremultiply and apply wet-glass specular sheen
    alpha = silky[..., 3:4]
    safe_a = np.maximum(alpha, 1e-4)
    rgb = np.where(alpha > 1e-3, silky[..., :3] / safe_a, 0.0)
    rgb[..., 0] = rgb[..., 0] * 1.08 + 0.03
    rgb[..., 1] = rgb[..., 1] * 1.08 + 0.03
    rgb[..., 2] = rgb[..., 2] * 1.10 + 0.04
    rgb = np.clip(rgb, 0.0, 1.0)

    out_arr = np.concatenate([rgb, alpha], axis=-1)
    out_im = Image.fromarray((out_arr * 255 + 0.5).clip(0, 255).astype(np.uint8))
    out_im.save(out_path, "WEBP", quality=76, method=6)
    return out_path.stat().st_size, out_im.size


if __name__ == "__main__":
    total = 0
    for p in sorted(HERO_DIR.glob("*.webp")):
        if p.stem.endswith("-frosted"):
            continue
        out = HERO_DIR / f"{p.stem}-frosted.webp"
        sz, dims = frost_cutout(p, out)
        total += sz
        print(f"{p.name:26s} -> {out.name:34s} {sz/1024:6.1f} KB  {dims[0]}x{dims[1]}")
    print(f"Total 6 pre-frosted WebPs: {total/1024:.1f} KB")
