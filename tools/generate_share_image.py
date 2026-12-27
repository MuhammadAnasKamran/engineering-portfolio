"""Generate the 1200x630 JPG link-preview image (assets/meta/share-2026.jpg).

Mirrors the desktop homepage frosted wet-glass hero (slate-blue backdrop,
pre-frosted hardware collage, 4 crisp CAD selection-box windows, and giant
centered white 'Portfolio' title inside the central 630x630 safe zone).

Re-run any time hero cutouts change:
    python3 tools/generate_share_image.py
"""
from pathlib import Path
import numpy as np
from PIL import Image, ImageDraw, ImageFilter, ImageFont

ROOT = Path(__file__).resolve().parent.parent
HERO = ROOT / "assets" / "hero"
OUT = ROOT / "assets" / "meta" / "share-2026.jpg"

W, H = 1200, 630


def load_heavy_font(size):
    for path, idx in [
        ("/System/Library/Fonts/HelveticaNeue.ttc", 1),
        ("/System/Library/Fonts/Supplemental/Arial Bold.ttf", 0),
        ("/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf", 0),
    ]:
        if Path(path).exists():
            try:
                return ImageFont.truetype(path, size, index=idx)
            except Exception:
                continue
    return ImageFont.load_default()


def make_hero_bg():
    """Match .glass-hero slate-blue gradient + soft condensation + bottom blueprint grid."""
    yy, xx = np.mgrid[0:H, 0:W].astype(np.float32)
    xn = xx / W
    yn = yy / H

    r = 70 + (63 - 70) * yn
    g = 115 + (106 - 115) * yn
    b = 169 + (160 - 169) * yn

    d = ((xn - 0.50) / 0.48) ** 2 + ((yn - 0.42) / 0.42) ** 2
    glow = np.exp(-d * 1.4) * 0.16
    r = np.clip(r + (148 - r) * glow, 0, 255)
    g = np.clip(g + (190 - g) * glow, 0, 255)
    b = np.clip(b + (236 - b) * glow, 0, 255)

    top_vig = np.clip(1.0 - yn / 0.22, 0, 1) ** 1.5 * 0.22
    r = r * (1 - top_vig) + 32 * top_vig
    g = g * (1 - top_vig) + 62 * top_vig
    b = b * (1 - top_vig) + 104 * top_vig

    img = Image.fromarray(np.stack([r, g, b], axis=-1).astype(np.uint8)).convert("RGBA")

    grid = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    gd = ImageDraw.Draw(grid)
    for x in range(0, W, 22):
        major = (x % 110 == 0)
        gd.line([(x, int(H * 0.72)), (x, H)], fill=(240, 248, 255, 58 if major else 26), width=1)
    for y in range(int(H * 0.72), H, 22):
        major = (y % 110 == 0)
        gd.line([(0, y), (W, y)], fill=(240, 248, 255, 58 if major else 26), width=1)
    gmask = np.clip((yn - 0.72) / 0.26, 0, 1) ** 1.4
    ga = np.asarray(grid.split()[3], dtype=np.float32) * gmask
    grid.putalpha(Image.fromarray(ga.clip(0, 255).astype(np.uint8)))

    return Image.alpha_composite(img, grid)


def place_item(layer, path, left_frac, top_frac, width_frac, angle_deg,
               scale_extra=1.0, opacity=1.0, right_align=False, drop_shadow=False):
    im = Image.open(path).convert("RGBA")
    orig_w, orig_h = im.size
    target_w = int(round(W * width_frac * scale_extra))
    target_h = int(round(target_w * (orig_h / orig_w)))
    im = im.resize((target_w, target_h), Image.LANCZOS)

    if angle_deg:
        im = im.rotate(-angle_deg, resample=Image.BICUBIC, expand=True)

    u_w = W * width_frac
    u_h = u_w * (orig_h / orig_w)
    cx = W * (1.0 - left_frac) - u_w / 2.0 if right_align else W * left_frac + u_w / 2.0
    cy = H * top_frac + u_h / 2.0

    if drop_shadow:
        pad = 36
        tmp = Image.new("RGBA", (im.width + 2 * pad, im.height + 2 * pad), (0, 0, 0, 0))
        sh_a = im.split()[3].filter(ImageFilter.GaussianBlur(12))
        sh = Image.new("RGBA", im.size, (18, 38, 68, 0))
        sh.putalpha(sh_a.point(lambda p: int(p * 0.28)))
        tmp.paste(sh, (pad, pad + 10), sh)
        tmp.paste(im, (pad, pad), im)
        im = tmp

    if "gpu-cooling" in Path(path).name:
        hh = im.height
        yn = np.linspace(0, 1, hh, dtype=np.float32)[:, None]
        fade = np.clip((0.94 - yn) / 0.24, 0.0, 1.0)
        a_arr = np.asarray(im.split()[3], dtype=np.float32) * fade
        im.putalpha(Image.fromarray(a_arr.clip(0, 255).astype(np.uint8)))

    if opacity < 1.0:
        a = im.split()[3].point(lambda p: int(p * opacity))
        im.putalpha(a)

    x = int(round(cx - im.width / 2.0))
    y = int(round(cy - im.height / 2.0))
    layer.alpha_composite(im, (max(0, x), max(0, y)), (max(0, -x), max(0, -y)))


def draw_cad_frame(base, box):
    x0, y0, x1, y1 = box
    ov = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    d = ImageDraw.Draw(ov)
    d.rectangle([x0, y0, x1, y1], fill=(185, 218, 250, 22))
    d.rectangle([x0, y0, x1, y1], outline=(255, 255, 255, 230), width=1)
    mx, my = (x0 + x1) // 2, (y0 + y1) // 2
    hs = 3
    for hx, hy in [(x0, y0), (mx, y0), (x1, y0), (x0, my), (x1, my), (x0, y1), (mx, y1), (x1, y1)]:
        d.rectangle([hx - hs, hy - hs, hx + hs, hy + hs], fill=(255, 255, 255, 255))
    return Image.alpha_composite(base, ov)


def build():
    bg = make_hero_bg()
    items = [
        ("hv-charger-box", 0.04, 0.10, 0.25, -6, 1.00, False),
        ("robotic-arm",    0.04, 0.10, 0.23,  5, 1.00, True),
        ("underwater-rov", -0.02, 0.54, 0.27,  7, 1.00, False),
        ("gpu-cooling",    0.61, 0.56, 0.18, -9, 1.00, False),
        ("clp-robot",      0.42, 0.05, 0.17, -4, 0.92, False),
        ("power-monitor",  0.26, 0.62, 0.15, 10, 0.94, False),
    ]

    frosted_layer = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    for stem, lf, tf, wf, ang, op, ra in items:
        place_item(frosted_layer, HERO / f"{stem}-frosted.webp", lf, tf, wf, ang,
                   scale_extra=1.44, opacity=op, right_align=ra, drop_shadow=False)
    bg = Image.alpha_composite(bg, frosted_layer)

    clear_layer = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    for stem, lf, tf, wf, ang, op, ra in items[:4]:
        place_item(clear_layer, HERO / f"{stem}.webp", lf, tf, wf, ang,
                   scale_extra=1.0, opacity=1.0, right_align=ra, drop_shadow=True)

    boxes = [
        (int(W * 0.15), int(H * 0.10), int(W * 0.32), int(H * 0.35)),
        (int(W * 0.72), int(H * 0.12), int(W * 0.90), int(H * 0.36)),
        (int(W * 0.04), int(H * 0.55), int(W * 0.20), int(H * 0.79)),
        (int(W * 0.60), int(H * 0.61), int(W * 0.84), int(H * 0.89)),
    ]
    for box in boxes:
        mask = Image.new("L", (W, H), 0)
        ImageDraw.Draw(mask).rectangle(box, fill=255)
        clipped = Image.new("RGBA", (W, H), (0, 0, 0, 0))
        clipped.paste(clear_layer, (0, 0), mask)
        bg = Image.alpha_composite(bg, clipped)
        bg = draw_cad_frame(bg, box)

    txt_layer = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    td = ImageDraw.Draw(txt_layer)
    font = load_heavy_font(128)
    label = "Portfolio"
    bb = td.textbbox((0, 0), label, font=font)
    tw, th = bb[2] - bb[0], bb[3] - bb[1]
    tx = (W - tw) // 2 - bb[0]
    ty = (H - th) // 2 - bb[1] - 4

    sh = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    ImageDraw.Draw(sh).text((tx, ty + 8), label, font=font, fill=(18, 38, 68, 130))
    sh = sh.filter(ImageFilter.GaussianBlur(14))
    bg = Image.alpha_composite(bg, sh)

    td.text((tx, ty), label, font=font, fill=(255, 255, 255, 255))
    bg = Image.alpha_composite(bg, txt_layer)

    rgb = bg.convert("RGB")
    OUT.parent.mkdir(parents=True, exist_ok=True)
    rgb.save(OUT, "JPEG", quality=86, optimize=True, progressive=True)
    print(f"Wrote {OUT.relative_to(ROOT)}: {OUT.stat().st_size/1024:.1f} KB ({rgb.width}x{rgb.height})")


if __name__ == "__main__":
    build()
