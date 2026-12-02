import json
import math
import struct
import zlib
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / "models"


def clamp(x, lo=0.0, hi=1.0):
    return max(lo, min(hi, x))


def earth_color(lat, lon):
    if abs(lat) > 78:
        return (0.83, 0.91, 0.94)
    blobs = [
        (42, -105, 25, 30), (18, -72, 16, 13), (-17, -62, 27, 15),
        (6, 23, 34, 19), (48, 65, 24, 53), (-24, 134, 17, 26),
        (73, -40, 15, 19), (8, 105, 17, 27),
    ]
    best = 99.0
    for clat, clon, slat, slon in blobs:
        dlon = (lon - clon + 180) % 360 - 180
        d = math.sqrt(((lat - clat) / slat) ** 2 + ((dlon * math.cos(math.radians(clat))) / slon) ** 2)
        best = min(best, d)
    if best < 0.93:
        return (0.22, 0.48, 0.27)
    if best < 1.08:
        return (0.56, 0.54, 0.31)
    wave = 0.025 * math.sin(math.radians(lat * 4 + lon))
    return (0.035 + wave, 0.20 + wave, 0.43 + wave)


def planet_color(kind, lat, lon):
    if kind == "earth":
        return earth_color(lat, lon)
    if kind == "sun":
        glow = 0.06 * math.sin(math.radians(lon * 5 + lat * 3))
        return (clamp(1.0), clamp(0.62 + glow), clamp(0.12 + glow * 0.25))
    if kind == "mercury":
        crater = 0.09 * math.sin(math.radians(lon * 8 + lat * 4)) * math.cos(math.radians(lat * 3))
        return (clamp(0.55 + crater), clamp(0.56 + crater), clamp(0.59 + crater))
    if kind == "venus":
        band = 0.07 * math.sin(math.radians(lat * 9 + lon))
        return (clamp(0.86 + band), clamp(0.58 + band), clamp(0.26 + band * 0.5))
    if kind == "mars":
        patch = 0.09 * math.sin(math.radians(lon * 3 + lat * 2)) * math.cos(math.radians(lat * 4))
        return (clamp(0.67 + patch), clamp(0.25 + patch * 0.45), clamp(0.12 + patch * 0.22))
    crater = 0.12 * math.sin(math.radians(lon * 8 + lat * 3)) * math.cos(math.radians(lat * 5 - lon))
    return (clamp(0.57 + crater), clamp(0.59 + crater), clamp(0.62 + crater))


def png_chunk(chunk_type, data):
    payload = chunk_type + data
    return struct.pack(">I", len(data)) + payload + struct.pack(">I", zlib.crc32(payload) & 0xFFFFFFFF)


def make_texture_png(kind, width=513, height=257):
    raw = bytearray()
    for y in range(height):
        lat = 90 - 180 * y / (height - 1)
        raw.append(0)  # PNG filter: None
        for x in range(width):
            lon = 360 * x / (width - 1)
            color = planet_color(kind, lat, lon)
            raw.extend(round(clamp(channel) * 255) for channel in color)
    header = struct.pack(">IIBBBBB", width, height, 8, 2, 0, 0, 0)
    return b"\x89PNG\r\n\x1a\n" + png_chunk(b"IHDR", header) + png_chunk(b"IDAT", zlib.compress(raw, 9)) + png_chunk(b"IEND", b"")


def make_saturn_ring_png(width=512, height=128):
    bands = [(0.16, 0.20), (0.31, 0.45), (0.58, 0.72), (0.84, 0.91)]
    raw = bytearray()
    for y in range(height):
        radius = y / (height - 1)
        shade = 0.43 + 0.4 * (0.5 + 0.5 * math.sin(radius * 85))
        alpha = 0 if any(lo < radius < hi for lo, hi in bands) else 230
        if 0.46 < radius < 0.54:  # Cassini Division
            alpha = 0
        raw.append(0)
        for _ in range(width):
            raw.extend((round(shade * 255), round(shade * 0.91 * 255), round(shade * 0.72 * 255), alpha))
    header = struct.pack(">IIBBBBB", width, height, 8, 6, 0, 0, 0)
    return b"\x89PNG\r\n\x1a\n" + png_chunk(b"IHDR", header) + png_chunk(b"IDAT", zlib.compress(raw, 9)) + png_chunk(b"IEND", b"")


def make_glb(name, kind, radius=0.42, rings=32, segments=48):
    positions, normals, uvs, indices = [], [], [], []

    def add_vertex(lat_deg, lon_deg):
        lat, lon = math.radians(lat_deg), math.radians(lon_deg)
        nx = math.cos(lat) * math.cos(lon)
        ny = math.sin(lat)
        nz = math.cos(lat) * math.sin(lon)
        positions.extend((radius * nx, radius * ny, radius * nz))
        normals.extend((nx, ny, nz))
        longitude_u = ((lon_deg + 180) % 360) / 360 if kind == "earth" else lon_deg / 360
        uvs.extend((longitude_u, (90 - lat_deg) / 180))
        return len(positions) // 3 - 1

    top = add_vertex(90, 180)
    rows = []
    for ri in range(1, rings):
        lat = 90 - 180 * ri / rings
        row = [add_vertex(lat, 360 * sj / segments) for sj in range(segments + 1)]
        rows.append(row)
    bottom = add_vertex(-90, 180)

    # North cap, outward-facing triangles.
    first = rows[0]
    for j in range(segments):
        indices.extend((top, first[j + 1], first[j]))
    # Middle latitude bands.
    for ri in range(len(rows) - 1):
        upper, lower = rows[ri], rows[ri + 1]
        for j in range(segments):
            jn = j + 1
            indices.extend((upper[j], upper[jn], lower[j]))
            indices.extend((upper[jn], lower[jn], lower[j]))
    # South cap.
    last = rows[-1]
    for j in range(segments):
        indices.extend((bottom, last[j], last[j + 1]))

    sphere_vertex_count = len(positions) // 3
    ring_indices = []
    if kind == "saturn":
        ring_segments = 128
        ring_radii = (radius * 1.45, radius * 2.55)
        ring_start = len(positions) // 3
        for layer, ring_radius in enumerate(ring_radii):
            for sj in range(ring_segments + 1):
                angle = 2 * math.pi * sj / ring_segments
                positions.extend((ring_radius * math.cos(angle), 0.0, ring_radius * math.sin(angle)))
                normals.extend((0.0, 1.0, 0.0))
                uvs.extend((sj / ring_segments, float(layer)))
        inner, outer = ring_start, ring_start + ring_segments + 1
        for sj in range(ring_segments):
            ring_indices.extend((inner + sj, inner + sj + 1, outer + sj,
                                 outer + sj, inner + sj + 1, outer + sj + 1))

    chunks = []
    views = []
    accessors = []
    offset = 0

    def add_array(data, fmt, component_type, accessor_type, count, target, minimum=None, maximum=None):
        nonlocal offset
        raw = struct.pack("<" + fmt * len(data), *data)
        pad = (-offset) % 4
        if pad:
            chunks.append(b"\0" * pad)
            offset += pad
        start = offset
        chunks.append(raw)
        offset += len(raw)
        view = {"buffer": 0, "byteOffset": start, "byteLength": len(raw), "target": target}
        views.append(view)
        accessor = {"bufferView": len(views) - 1, "componentType": component_type, "count": count, "type": accessor_type}
        if minimum is not None:
            accessor["min"] = minimum
            accessor["max"] = maximum
        accessors.append(accessor)
        return len(accessors) - 1

    def add_blob(data):
        nonlocal offset
        pad = (-offset) % 4
        if pad:
            chunks.append(b"\0" * pad)
            offset += pad
        start = offset
        chunks.append(data)
        offset += len(data)
        views.append({"buffer": 0, "byteOffset": start, "byteLength": len(data)})
        return len(views) - 1

    pmin = [min(positions[i::3]) for i in range(3)]
    pmax = [max(positions[i::3]) for i in range(3)]
    pos_i = add_array(positions, "f", 5126, "VEC3", len(positions) // 3, 34962, pmin, pmax)
    norm_i = add_array(normals, "f", 5126, "VEC3", len(normals) // 3, 34962)
    uv_i = add_array(uvs, "f", 5126, "VEC2", len(uvs) // 2, 34962)
    idx_i = add_array(indices, "H", 5123, "SCALAR", len(indices), 34963, [min(indices)], [max(indices)])
    texture_path = OUT / "textures" / ("earth-countries.jpg" if kind == "earth" and (OUT / "textures" / "earth-countries.jpg").exists() else f"{kind}.jpg")
    texture_bytes = texture_path.read_bytes() if texture_path.exists() else make_texture_png(kind)
    image_mime = "image/jpeg" if texture_path.exists() else "image/png"
    image_view = add_blob(texture_bytes)
    image_views = [image_view]
    materials = [{"name": "Planet surface", "pbrMetallicRoughness": {"baseColorTexture": {"index": 0, "texCoord": 0}, "metallicFactor": 0, "roughnessFactor": 0.94}}]
    primitives = [{"attributes": {"POSITION": pos_i, "NORMAL": norm_i, "TEXCOORD_0": uv_i}, "indices": idx_i, "material": 0}]
    if ring_indices:
        ring_png = make_saturn_ring_png()
        ring_view = add_blob(ring_png)
        image_views.append(ring_view)
        ring_tex_accessor = len(accessors)
        # Ring UVs use the same vertex stream; its radial coordinate is already 0..1.
        ring_idx_i = add_array(ring_indices, "H", 5123, "SCALAR", len(ring_indices), 34963, [min(ring_indices)], [max(ring_indices)])
        materials.append({"name": "Saturn rings", "doubleSided": True, "alphaMode": "MASK", "alphaCutoff": 0.2, "pbrMetallicRoughness": {"baseColorTexture": {"index": 1, "texCoord": 0}, "metallicFactor": 0, "roughnessFactor": 0.88}})
        primitives.append({"attributes": {"POSITION": pos_i, "NORMAL": norm_i, "TEXCOORD_0": uv_i}, "indices": ring_idx_i, "material": 1})
    binary = b"".join(chunks)
    binary += b"\0" * ((-len(binary)) % 4)

    doc = {
        "asset": {"version": "2.0", "generator": "Orbit Lab educational prototype"},
        "scene": 0,
        "scenes": [{"nodes": [0]}],
        "nodes": [{"mesh": 0, "name": name}],
        "meshes": [{"name": name, "primitives": primitives}],
        "materials": materials,
        "images": [{"bufferView": view, "mimeType": image_mime if index == 0 else "image/png"} for index, view in enumerate(image_views)],
        "textures": [{"sampler": 0, "source": index} for index in range(len(image_views))],
        "samplers": [{"magFilter": 9729, "minFilter": 9987, "wrapS": 10497, "wrapT": 33071}],
        "buffers": [{"byteLength": len(binary)}],
        "bufferViews": views,
        "accessors": accessors,
    }
    json_bytes = json.dumps(doc, separators=(",", ":")).encode("utf-8")
    json_bytes += b" " * ((-len(json_bytes)) % 4)
    total = 12 + 8 + len(json_bytes) + 8 + len(binary)
    glb = struct.pack("<4sII", b"glTF", 2, total)
    glb += struct.pack("<I4s", len(json_bytes), b"JSON") + json_bytes
    glb += struct.pack("<I4s", len(binary), b"BIN\0") + binary
    (OUT / f"{name}.glb").write_bytes(glb)


if __name__ == "__main__":
    for planet in ("mercury", "venus", "earth", "mars", "jupiter", "saturn", "uranus", "neptune", "pluto"):
        make_glb(planet, planet)
    make_glb("sun", "sun")
    make_glb("moon", "moon")
    print("Created Sun, the eight planets, Pluto, and the Moon in", OUT)
