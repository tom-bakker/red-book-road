"""
Generates the PWA icon set as original vector-drawn raster art: a parchment
square with an ember wax-seal medallion and a simple gold ring glyph (echoing
the in-game Frodo portrait's ring motif) — nothing traced or copied from any
external source. Run with: python3 scripts/make_icons.py
"""
from PIL import Image, ImageDraw
import math
import os

PARCHMENT = (234, 223, 194, 255)
INK = (42, 32, 21, 255)
EMBER = (140, 50, 38, 255)
EMBER_DARK = (110, 38, 28, 255)
GOLD = (207, 159, 76, 255)

OUT_DIR = os.path.join(os.path.dirname(__file__), '..', 'icons')
os.makedirs(OUT_DIR, exist_ok=True)


def draw_seal(draw, cx, cy, r, ring_r_frac=0.42):
    r = int(r)
    # Wax-seal medallion
    draw.ellipse([cx - r, cy - r, cx + r, cy + r], fill=EMBER, outline=EMBER_DARK, width=max(2, r // 22))
    # subtle inner rim
    inner = r * 0.86
    draw.ellipse([cx - inner, cy - inner, cx + inner, cy + inner], outline=GOLD, width=max(2, r // 40))
    # ring glyph (echoes the Frodo portrait's ring clasp motif)
    ring_r = r * ring_r_frac
    ring_w = max(3, int(r * 0.09))
    draw.ellipse([cx - ring_r, cy - ring_r, cx + ring_r, cy + ring_r], outline=GOLD, width=ring_w)
    # small glint on the ring
    glint_r = ring_r * 1.15
    a0, a1 = -55, 10
    draw.arc([cx - glint_r, cy - glint_r, cx + glint_r, cy + glint_r], a0, a1, fill=(255, 244, 214, 180), width=max(2, ring_w // 2))


def make_icon(size, path, maskable=False):
    img = Image.new('RGBA', (size, size), PARCHMENT)
    draw = ImageDraw.Draw(img)
    cx = cy = size / 2

    if maskable:
        # Maskable icons get cropped to a circle/rounded-square by the OS, so
        # keep all meaningful content inside the ~80% "safe zone" and let the
        # background fill bleed to the edges.
        seal_r = size * 0.34
    else:
        seal_r = size * 0.40
        # thin ink border, only for the non-maskable variant
        draw.rectangle([1, 1, size - 2, size - 2], outline=INK, width=max(2, size // 128))

    draw_seal(draw, cx, cy, seal_r)
    img.save(path)
    print('wrote', path, img.size)


make_icon(192, os.path.join(OUT_DIR, 'icon-192.png'))
make_icon(512, os.path.join(OUT_DIR, 'icon-512.png'))
make_icon(512, os.path.join(OUT_DIR, 'icon-maskable-512.png'), maskable=True)
