#!/usr/bin/env python3
"""
Make responsive AVIF + WebP versions of a photo for the website.

    python3 scripts/build-images.py path/to/photo.jpg hero 640,960,1280,1920,2400

writes public/images/hero-640.avif, public/images/hero-640.webp, … and prints
the entry to paste into lib/images.ts. Needs Pillow 11.3+ (pip install pillow).

GitHub Pages can't resize images on the fly, so the sizes are made here once
and the browser picks the best one with <picture>/srcset.
"""

import sys
from pathlib import Path

from PIL import Image, ImageOps, features

OUT = Path(__file__).resolve().parent.parent / "public" / "images"
AVIF_QUALITY = 55
WEBP_QUALITY = 76


def main() -> None:
    if len(sys.argv) != 4:
        sys.exit(__doc__)
    src, name, widths_arg = sys.argv[1:]
    if not features.check("avif"):
        sys.exit("This Pillow build can't write AVIF. Upgrade with: pip install -U pillow")

    image = ImageOps.exif_transpose(Image.open(src)).convert("RGB")
    widths = sorted({min(int(w), image.width) for w in widths_arg.split(",")})
    OUT.mkdir(parents=True, exist_ok=True)

    for width in widths:
        height = round(image.height * width / image.width)
        resized = image.resize((width, height), Image.Resampling.LANCZOS)
        resized.save(OUT / f"{name}-{width}.avif", quality=AVIF_QUALITY, speed=4)
        resized.save(OUT / f"{name}-{width}.webp", quality=WEBP_QUALITY, method=6)
        sizes = [(OUT / f"{name}-{width}.{ext}").stat().st_size // 1024 for ext in ("avif", "webp")]
        print(f"  {name}-{width}: avif {sizes[0]} KB, webp {sizes[1]} KB")

    print(
        f'\n  {name}: {{ widths: {widths}, width: {image.width}, height: {image.height} }},'
    )


if __name__ == "__main__":
    main()
