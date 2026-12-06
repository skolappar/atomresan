#!/usr/bin/env python3
"""Ikoner för Atomresan: en atom – kärna med tre elektronbanor – på appens blå.
Kör: python3 gor_ikon.py"""
import os
from PIL import Image, ImageDraw

INK = (59, 111, 168)      # appens accent (blå)
PAPER = (251, 247, 239)
GOLD = (232, 185, 74)
HERE = os.path.dirname(os.path.abspath(__file__))
PUB = os.path.join(HERE, "public")


def draw(size, maskable=False):
    S = size * 4
    im = Image.new("RGB", (S, S), INK)
    d = ImageDraw.Draw(im)
    m = int(S * 0.20) if maskable else int(S * 0.13)
    r = (S - 2 * m) // 2
    cx = cy = S // 2
    w = max(3, int(S * 0.055))
    # tre banor som ringar (ellipser) i papper
    for ang in (0, 60, 120):
        box = [cx - r, cy - int(r * 0.42), cx + r, cy + int(r * 0.42)]
        ring = Image.new("RGBA", (S, S), (0, 0, 0, 0))
        rd = ImageDraw.Draw(ring)
        rd.ellipse(box, outline=PAPER + (255,), width=w)
        ring = ring.rotate(ang, resample=Image.BICUBIC, center=(cx, cy))
        im.paste(ring, (0, 0), ring)
        d = ImageDraw.Draw(im)
    # kärnan
    kr = int(r * 0.30)
    d.ellipse([cx - kr, cy - kr, cx + kr, cy + kr], fill=GOLD)
    # två elektroner
    er = max(2, int(r * 0.10))
    d.ellipse([cx + int(r * 0.62) - er, cy - er, cx + int(r * 0.62) + er, cy + er], fill=PAPER)
    d.ellipse([cx - int(r * 0.55) - er, cy - int(r * 0.28) - er,
               cx - int(r * 0.55) + er, cy - int(r * 0.28) + er], fill=PAPER)
    if not maskable:
        rq = int(S * 0.055)
        d.ellipse([S * .82 - rq, S * .18 - rq, S * .82 + rq, S * .18 + rq], fill=GOLD)
    return im.resize((size, size), Image.LANCZOS)


def main():
    draw(48).save(os.path.join(PUB, "favicon-48.png"))
    draw(192).save(os.path.join(PUB, "icon-192.png"))
    draw(512).save(os.path.join(PUB, "icon-512.png"))
    draw(512, maskable=True).save(os.path.join(PUB, "icon-maskable-512.png"))
    draw(180).save(os.path.join(PUB, "apple-touch-icon.png"))
    print("ikoner klara")


main()
