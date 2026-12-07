#!/usr/bin/env python3
"""Generate three reusable, source-free illustrative relief-map mockups.

The renders use seeded procedural terrain and category palettes. They do not read
or embed archive sheets, legends, coordinates, or geological boundaries.
"""
from __future__ import annotations

from pathlib import Path
import numpy as np
from PIL import Image, ImageDraw, ImageFilter

ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / "public/products/mockups"
W, H = 1200, 900
TOP_W, TOP_H = 900, 620
TARGET = ((180, 155), (1020, 120), (1090, 660), (270, 735))
MOCKUPS = {
    "hard-rock": (20, [(34, 43, 39), (99, 103, 67), (181, 130, 54), (136, 64, 42), (205, 171, 105)]),
    "coal": (47, [(30, 35, 34), (66, 72, 63), (115, 91, 55), (180, 137, 66), (91, 75, 58)]),
    "mineral": (31, [(35, 45, 42), (71, 97, 72), (160, 91, 49), (183, 146, 73), (101, 111, 83)]),
}


def smooth_noise(rng, width, height, small):
    seed = rng.random((small[1], small[0]), dtype=np.float32)
    image = Image.fromarray(np.uint8(seed * 255), "L").resize((width, height), Image.Resampling.BICUBIC)
    return np.asarray(image, dtype=np.float32) / 255.0


def normalize(value):
    lo, hi = float(value.min()), float(value.max())
    return (value - lo) / (hi - lo if hi > lo else 1.0)


def terrain(seed, palette):
    rng = np.random.default_rng(seed)
    y, x = np.mgrid[0:TOP_H, 0:TOP_W]
    broad = smooth_noise(rng, TOP_W, TOP_H, (8, 6))
    middle = smooth_noise(rng, TOP_W, TOP_H, (22, 15))
    fine = smooth_noise(rng, TOP_W, TOP_H, (70, 46))
    ridges = (np.sin(x / (36 + seed % 11) + broad * 5.5) + np.cos(y / 43 + middle * 4.0)) * 0.5
    height = normalize(broad * 0.52 + middle * 0.29 + fine * 0.11 + (ridges + 1) * 0.04)
    bands = np.clip(np.floor((height * 7 + middle * 1.7) % len(palette)).astype(np.int32), 0, len(palette) - 1)
    rgb = np.zeros((TOP_H, TOP_W, 3), dtype=np.float32)
    for idx, colour in enumerate(palette):
        rgb[bands == idx] = colour
    rgb = np.clip(rgb + (fine - 0.5)[:, :, None] * 18, 0, 255)
    gy, gx = np.gradient(height)
    light = normalize(-gx * 2.8 - gy * 1.9 + 0.52)
    rgb = np.uint8(np.clip(rgb * (0.70 + light[:, :, None] * 0.42), 0, 255))
    image = Image.fromarray(rgb, "RGB")
    draw = ImageDraw.Draw(image, "RGBA")
    levels = np.floor(height * 18).astype(np.int16)
    for level in range(1, 18, 3):
        edge = np.zeros_like(levels, dtype=bool)
        edge[1:] |= levels[1:] != levels[:-1]
        edge[:, 1:] |= levels[:, 1:] != levels[:, :-1]
        edge &= levels == level
        yy, xx = np.where(edge)
        if len(xx):
            step = max(1, len(xx) // 500)
            for px, py in zip(xx[::step], yy[::step]):
                draw.point((int(px), int(py)), fill=(245, 220, 160, 30))
    return image


def perspective_coefficients(source, target):
    matrix, values = [], []
    for (sx, sy), (tx, ty) in zip(source, target):
        matrix.append([tx, ty, 1, 0, 0, 0, -sx * tx, -sx * ty]); values.append(sx)
        matrix.append([0, 0, 0, tx, ty, 1, -sy * tx, -sy * ty]); values.append(sy)
    return tuple(float(v) for v in np.linalg.solve(np.asarray(matrix), np.asarray(values)))


def make_mockup(seed, palette):
    canvas = Image.new("RGB", (W, H), (247, 247, 242)).convert("RGBA")
    shadow = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    ImageDraw.Draw(shadow).polygon([(175, 190), (1038, 153), (1130, 695), (282, 780)], fill=(20, 25, 24, 115))
    canvas = Image.alpha_composite(canvas, shadow.filter(ImageFilter.GaussianBlur(32)))
    coefficients = perspective_coefficients([(0, 0), (TOP_W, 0), (TOP_W, TOP_H), (0, TOP_H)], list(TARGET))
    slab = Image.new("RGBA", (W, H), (0, 0, 0, 0)); side = ImageDraw.Draw(slab)
    side.polygon([TARGET[3], TARGET[2], (TARGET[2][0] + 10, TARGET[2][1] + 27), (TARGET[3][0] + 10, TARGET[3][1] + 27)], fill=(36, 40, 38, 255))
    side.polygon([TARGET[1], TARGET[2], (TARGET[2][0] + 10, TARGET[2][1] + 27), (TARGET[1][0] + 8, TARGET[1][1] + 26)], fill=(27, 31, 30, 255))
    side.polygon([TARGET[0], TARGET[3], (TARGET[3][0] + 10, TARGET[3][1] + 27), (TARGET[0][0] + 8, TARGET[0][1] + 25)], fill=(48, 48, 42, 255))
    canvas = Image.alpha_composite(canvas, slab)
    top = terrain(seed, palette).convert("RGBA").transform((W, H), Image.Transform.PERSPECTIVE, coefficients, Image.Resampling.BICUBIC)
    mask = Image.new("L", (W, H), 0); ImageDraw.Draw(mask).polygon(TARGET, fill=255); top.putalpha(mask)
    canvas = Image.alpha_composite(canvas, top)
    details = ImageDraw.Draw(canvas, "RGBA")
    details.line([TARGET[0], TARGET[1], TARGET[2], TARGET[3], TARGET[0]], fill=(247, 231, 188, 125), width=2, joint="curve")
    details.line([TARGET[0], TARGET[1]], fill=(255, 248, 224, 170), width=4)
    return canvas.convert("RGB")


def main():
    OUT.mkdir(parents=True, exist_ok=True)
    for kind, (seed, palette) in MOCKUPS.items():
        image = make_mockup(seed, palette)
        image.save(OUT / f"{kind}-1200.webp", "WEBP", quality=88, method=6)
        image.resize((600, 450), Image.Resampling.LANCZOS).save(OUT / f"{kind}-600.webp", "WEBP", quality=84, method=6)
        print(kind, (OUT / f"{kind}-1200.webp").stat().st_size)


if __name__ == "__main__":
    main()
