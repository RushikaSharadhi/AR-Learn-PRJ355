"""Overlay country outlines on NASA's Blue Marble Earth texture.

Uses the bundled Natural Earth admin-0 GeoJSON boundaries. Country outlines are
an educational reference layer; they are not intended for legal boundary use.
"""

import json
from pathlib import Path

from PIL import Image, ImageDraw

ROOT = Path(__file__).resolve().parents[1]
TEXTURES = ROOT / "models" / "textures"
SOURCE = TEXTURES / "earth.jpg"
BOUNDARIES = TEXTURES / "country-boundaries.geojson"
OUTPUT = TEXTURES / "earth-countries.jpg"


def to_pixel(point, width, height):
    lon, lat = point[:2]
    return (round((lon + 180) * width / 360), round((90 - lat) * height / 180))


def draw_line_segments(draw, points, width, height):
    if len(points) < 2:
        return
    runs = [[points[0]]]
    for point in points[1:]:
        if abs(point[0] - runs[-1][-1][0]) > 180:
            if len(runs[-1]) > 1:
                draw.line([to_pixel(p, width, height) for p in runs[-1]], fill=(238, 230, 180, 210), width=2)
            runs.append([point])
        else:
            runs[-1].append(point)
    for run in runs:
        if len(run) > 1:
            draw.line([to_pixel(p, width, height) for p in run], fill=(238, 230, 180, 210), width=2)


def main():
    base = Image.open(SOURCE).convert("RGBA")
    width, height = base.size
    overlay = Image.new("RGBA", base.size, (0, 0, 0, 0))
    draw = ImageDraw.Draw(overlay)
    countries = json.loads(BOUNDARIES.read_text(encoding="utf-8"))

    for feature in countries["features"]:
        geometry = feature.get("geometry") or {}
        kind, coords = geometry.get("type"), geometry.get("coordinates", [])
        if kind == "Polygon":
            polygons = [coords]
        elif kind == "MultiPolygon":
            polygons = coords
        else:
            continue
        for polygon in polygons:
            if polygon:
                draw_line_segments(draw, polygon[0], width, height)

    Image.alpha_composite(base, overlay).convert("RGB").save(OUTPUT, quality=94, optimize=True)
    print(f"Wrote {OUTPUT} ({width} x {height})")


if __name__ == "__main__":
    main()
