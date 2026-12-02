"""Build original, low-poly educational GLB models for the AR Learn prototype."""

import json
import math
import struct
from pathlib import Path

OUT = Path(__file__).resolve().parents[1] / "models"

PALETTE = {
    "skin": (0.78, 0.48, 0.32, 1.0), "skin_light": (0.94, 0.69, 0.51, 1.0),
    "shirt": (0.16, 0.42, 0.78, 1.0), "pants": (0.11, 0.20, 0.38, 1.0),
    "shoe": (0.12, 0.13, 0.17, 1.0), "dark": (0.08, 0.09, 0.12, 1.0),
    "white": (0.93, 0.93, 0.88, 1.0), "red": (0.78, 0.08, 0.13, 1.0),
    "red_light": (0.94, 0.20, 0.23, 1.0), "blue": (0.10, 0.35, 0.82, 1.0),
    "vein": (0.13, 0.50, 0.79, 1.0), "cat": (0.90, 0.58, 0.19, 1.0),
    "cat_light": (0.98, 0.76, 0.43, 1.0), "pink": (0.92, 0.36, 0.43, 1.0),
    "dog": (0.63, 0.34, 0.16, 1.0), "dog_light": (0.83, 0.61, 0.38, 1.0),
    "green": (0.22, 0.57, 0.37, 1.0), "wall": (0.91, 0.78, 0.58, 1.0),
    "roof": (0.68, 0.18, 0.13, 1.0), "wood": (0.39, 0.23, 0.13, 1.0),
    "glass": (0.26, 0.71, 0.91, 1.0), "floor": (0.70, 0.52, 0.33, 1.0),
    "trim": (0.96, 0.90, 0.76, 1.0),
}


class Model:
    def __init__(self):
        self.parts = {name: ([], [], []) for name in PALETTE}

    def tri(self, material, a, b, c, na, nb, nc):
        # Keep the winding consistent with the supplied outward normals.
        cross = ((b[1]-a[1])*(c[2]-a[2])-(b[2]-a[2])*(c[1]-a[1]),
                 (b[2]-a[2])*(c[0]-a[0])-(b[0]-a[0])*(c[2]-a[2]),
                 (b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0]))
        desired = tuple(na[i]+nb[i]+nc[i] for i in range(3))
        if sum(cross[i]*desired[i] for i in range(3)) < 0:
            b, c, nb, nc = c, b, nc, nb
        positions, normals, indices = self.parts[material]
        start = len(positions) // 3
        for p, n in ((a, na), (b, nb), (c, nc)):
            positions.extend(p)
            normals.extend(n)
        indices.extend((start, start+1, start+2))

    @staticmethod
    def unit(v):
        length = math.sqrt(sum(x*x for x in v)) or 1
        return tuple(x/length for x in v)

    def sphere(self, material, center, scale, lat_steps=16, lon_steps=24):
        rows = []
        for i in range(1, lat_steps):
            lat = math.pi/2 - math.pi*i/lat_steps
            row = []
            for j in range(lon_steps+1):
                lon = 2*math.pi*j/lon_steps
                unit = (math.cos(lat)*math.cos(lon), math.sin(lat), math.cos(lat)*math.sin(lon))
                p = tuple(center[k]+scale[k]*unit[k] for k in range(3))
                n = self.unit(tuple(unit[k]/scale[k] for k in range(3)))
                row.append((p,n))
            rows.append(row)
        top = ((center[0], center[1]+scale[1], center[2]), (0,1,0))
        bottom = ((center[0], center[1]-scale[1], center[2]), (0,-1,0))
        for j in range(lon_steps):
            self.tri(material, top[0], rows[0][j+1][0], rows[0][j][0], top[1], rows[0][j+1][1], rows[0][j][1])
            self.tri(material, bottom[0], rows[-1][j][0], rows[-1][j+1][0], bottom[1], rows[-1][j][1], rows[-1][j+1][1])
        for upper, lower in zip(rows, rows[1:]):
            for j in range(lon_steps):
                self.tri(material, upper[j][0], upper[j+1][0], lower[j][0], upper[j][1], upper[j+1][1], lower[j][1])
                self.tri(material, upper[j+1][0], lower[j+1][0], lower[j][0], upper[j+1][1], lower[j+1][1], lower[j][1])

    def cylinder(self, material, start, end, radius_start, radius_end=None, sides=16):
        radius_end = radius_start if radius_end is None else radius_end
        axis = self.unit(tuple(end[i]-start[i] for i in range(3)))
        helper = (0,0,1) if abs(axis[1]) > .92 else (0,1,0)
        u = self.unit((axis[1]*helper[2]-axis[2]*helper[1], axis[2]*helper[0]-axis[0]*helper[2], axis[0]*helper[1]-axis[1]*helper[0]))
        v = (axis[1]*u[2]-axis[2]*u[1], axis[2]*u[0]-axis[0]*u[2], axis[0]*u[1]-axis[1]*u[0])
        low, high = [], []
        for j in range(sides+1):
            ang = 2*math.pi*j/sides
            radial = tuple(math.cos(ang)*u[k]+math.sin(ang)*v[k] for k in range(3))
            slope = (radius_start-radius_end) / (math.sqrt(sum((end[i]-start[i])**2 for i in range(3))) or 1)
            normal = self.unit(tuple(radial[k]+slope*axis[k] for k in range(3)))
            low.append((tuple(start[k]+radius_start*radial[k] for k in range(3)), normal, radial))
            high.append((tuple(end[k]+radius_end*radial[k] for k in range(3)), normal, radial))
        for j in range(sides):
            self.tri(material, low[j][0], low[j+1][0], high[j][0], low[j][1], low[j+1][1], high[j][1])
            self.tri(material, low[j+1][0], high[j+1][0], high[j][0], low[j+1][1], high[j+1][1], high[j][1])
        for ring, center, normal in ((low, start, tuple(-x for x in axis)), (high, end, axis)):
            for j in range(sides):
                self.tri(material, center, ring[j][0], ring[j+1][0], normal, normal, normal)

    def box(self, material, center, size):
        x,y,z = (s/2 for s in size)
        faces = [
            ((1,0,0), [(x,-y,-z),(x,y,-z),(x,y,z),(x,-y,z)]),
            ((-1,0,0), [(-x,-y,z),(-x,y,z),(-x,y,-z),(-x,-y,-z)]),
            ((0,1,0), [(-x,y,-z),(-x,y,z),(x,y,z),(x,y,-z)]),
            ((0,-1,0), [(-x,-y,z),(-x,-y,-z),(x,-y,-z),(x,-y,z)]),
            ((0,0,1), [(x,-y,z),(x,y,z),(-x,y,z),(-x,-y,z)]),
            ((0,0,-1), [(-x,-y,-z),(-x,y,-z),(x,y,-z),(x,-y,-z)]),
        ]
        for normal, verts in faces:
            points = [tuple(center[k]+p[k] for k in range(3)) for p in verts]
            self.tri(material, points[0], points[1], points[2], normal, normal, normal)
            self.tri(material, points[0], points[2], points[3], normal, normal, normal)

    def triangle(self, material, a, b, c):
        normal = self.unit(((b[1]-a[1])*(c[2]-a[2])-(b[2]-a[2])*(c[1]-a[1]),
                            (b[2]-a[2])*(c[0]-a[0])-(b[0]-a[0])*(c[2]-a[2]),
                            (b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0])))
        self.tri(material, a, b, c, normal, normal, normal)

    def glb(self, name):
        blob = bytearray()
        views, accessors, primitives = [], [], []

        def add(data, fmt, ctype, atype, count, target, bounds=None):
            while len(blob) % 4:
                blob.append(0)
            offset = len(blob)
            blob.extend(struct.pack("<" + fmt*len(data), *data))
            view = len(views)
            views.append({"buffer": 0, "byteOffset": offset, "byteLength": len(blob)-offset, "target": target})
            accessor = {"bufferView": view, "componentType": ctype, "count": count, "type": atype}
            if bounds:
                accessor["min"], accessor["max"] = bounds
            accessors.append(accessor)
            return len(accessors)-1

        materials = []
        for material_name, color in PALETTE.items():
            materials.append({"name": material_name.replace("_", " ").title(), "pbrMetallicRoughness": {"baseColorFactor": color, "metallicFactor": 0.0, "roughnessFactor": 0.78}})
        for mat_index, mat_name in enumerate(PALETTE):
            positions, normals, indices = self.parts[mat_name]
            if not indices:
                continue
            n = len(positions)//3
            pmin = [min(positions[i::3]) for i in range(3)]
            pmax = [max(positions[i::3]) for i in range(3)]
            pi = add(positions, "f", 5126, "VEC3", n, 34962, (pmin,pmax))
            ni = add(normals, "f", 5126, "VEC3", n, 34962)
            ii = add(indices, "I", 5125, "SCALAR", len(indices), 34963, ([min(indices)],[max(indices)]))
            primitives.append({"attributes": {"POSITION": pi, "NORMAL": ni}, "indices": ii, "material": mat_index})
        while len(blob) % 4:
            blob.append(0)
        doc = {"asset": {"version": "2.0", "generator": "AR Learn original educational prototype models"},
               "scene": 0, "scenes": [{"nodes": [0]}], "nodes": [{"mesh": 0, "name": name}],
               "meshes": [{"name": name, "primitives": primitives}], "materials": materials,
               "buffers": [{"byteLength": len(blob)}], "bufferViews": views, "accessors": accessors}
        js = json.dumps(doc, separators=(",", ":")).encode()
        js += b" "*((-len(js))%4)
        total = 12+8+len(js)+8+len(blob)
        result = struct.pack("<4sII", b"glTF", 2, total) + struct.pack("<I4s", len(js), b"JSON") + js + struct.pack("<I4s", len(blob), b"BIN\0") + blob
        (OUT / f"{name}.glb").write_bytes(result)


def build_human():
    m = Model()
    m.sphere("shirt", (0,1.02,0), (.28,.38,.17))
    m.sphere("pants", (0,.58,0), (.24,.16,.16))
    m.sphere("skin", (0,1.57,0), (.16,.19,.15))
    m.cylinder("skin_light", (0,1.75,0), (0,1.86,0), .075, .065)
    # Arms angle gently away from the torso; hands and shoes make the silhouette readable.
    for side in (-1,1):
        m.cylinder("skin", (side*.23,1.25,0), (side*.39,.83,0), .075, .055)
        m.sphere("skin_light", (side*.39,.81,0), (.065,.075,.065))
        m.cylinder("pants", (side*.12,.53,0), (side*.14,.12,0), .095, .065)
        m.sphere("shoe", (side*.14,.075,.06), (.12,.065,.18))
        m.sphere("dark", (side*.063,1.59,.136), (.018,.023,.012), 10, 14)
    m.sphere("skin_light", (0,1.48,.143), (.035,.018,.014), 10, 14)
    m.sphere("white", (0,1.36,.174), (.075,.025,.012), 10, 14)
    m.glb("human-body")


def build_heart():
    m = Model()
    # A friendly simplified heart icon with an unmistakable tapered lower point.
    m.sphere("red", (-.14,.20,0), (.23,.25,.19))
    m.sphere("red_light", (.14,.20,0), (.23,.25,.19))
    m.cylinder("red", (0,.20,0), (0,-.32,0), .24, .01, 24)
    m.cylinder("red", (-.12,.42,0), (-.16,.68,0), .065, .052)
    m.cylinder("red_light", (.10,.42,0), (.18,.64,0), .065, .052)
    m.cylinder("vein", (-.03,.38,0), (-.01,.72,0), .045, .04)
    m.cylinder("blue", (.02,.39,-.04), (.06,.66,-.04), .04, .036)
    m.glb("heart")


def build_animal(kind):
    m = Model()
    cat = kind == "cat"
    body, light, inner = (("cat","cat_light","pink") if cat else ("dog","dog_light","skin_light"))
    # Body points forward along +Z.
    m.sphere(body, (0,.45,0), (.28,.29,.49))
    m.sphere(light, (0,.28,.12), (.20,.09,.31))
    m.sphere(body, (0,.55,.48), (.24,.25,.24))
    m.sphere(light, (0,.46,.68), (.14,.11,.16))
    m.sphere("dark", (0,.48,.81), (.055,.04,.04), 10, 14)
    for side in (-1,1):
        if cat:
            m.cylinder(body, (side*.12,.70,.47), (side*.14,.94,.45), .10, .008, 12)
            m.cylinder(inner, (side*.12,.72,.52), (side*.135,.89,.49), .052, .003, 12)
            m.sphere("green", (side*.105,.58,.665), (.035,.042,.025), 10, 14)
            m.sphere("dark", (side*.105,.58,.688), (.015,.03,.012), 10, 14)
        else:
            m.sphere(body, (side*.22,.62,.48), (.10,.19,.11))
            m.sphere("dark", (side*.105,.58,.66), (.026,.035,.02), 10, 14)
        for z in (-.28,.34):
            hip = (side*.18,.37,z)
            knee = (side*.20,.18,z + (.03 if z > 0 else -.04))
            paw = (side*.20,.075,z + (.08 if z > 0 else -.08))
            m.cylinder(body, hip, knee, .085, .065)
            m.cylinder(body, knee, paw, .062, .047)
            m.sphere(light, (paw[0],.055,paw[2]+.025), (.09,.055,.12))
    if cat:
        # Raised, gently curved tail.
        m.cylinder(body, (0,.48,-.43), (.02,.72,-.60), .07, .055)
        m.cylinder(body, (.02,.72,-.60), (.02,.95,-.52), .055, .04)
    else:
        m.cylinder(body, (0,.53,-.40), (0,.68,-.60), .08, .065)
        m.cylinder(body, (0,.68,-.60), (.02,.85,-.66), .065, .04)
    m.glb(kind)


def build_house():
    m = Model()
    # Open-front, two-room teaching house: walls, doorway, window, partition, and pitched roof.
    m.box("floor", (0,.06,0), (1.45,.12,1.1))
    m.box("wall", (-.67,.50,0), (.11,.82,1.1))
    m.box("wall", (.67,.50,0), (.11,.82,1.1))
    m.box("wall", (0,.50,-.50), (1.35,.82,.10))
    m.box("wall", (-.15,.50,.50), (1.05,.82,.10))
    m.box("wall", (.52,.50,.50), (.30,.82,.10))
    m.box("trim", (.37,.27,.55), (.30,.04,.025))
    m.box("trim", (.37,.72,.55), (.30,.04,.025))
    m.box("trim", (.22,.50,.55), (.04,.42,.025))
    m.box("trim", (.52,.50,.55), (.04,.42,.025))
    m.box("glass", (.37,.50,.568), (.22,.31,.018))
    m.box("wood", (-.40,.35,.56), (.30,.55,.08))
    m.box("trim", (-.29,.35,.61), (.018,.08,.015))
    m.box("wood", (0,.50,-.07), (.08,.82,.78))
    # Ridge and two sloping roof planes.
    ridge_y = 1.38
    eave_y = .94
    front, back = .61, -.61
    for side in (-1,1):
        eave_x = side*.82
        vertices = [(0,ridge_y,front),(eave_x,eave_y,front),(eave_x,eave_y,back),(0,ridge_y,back)]
        # roof face can be rendered from both sides in a model-viewer friendly thin shell.
        m.triangle("roof", vertices[0], vertices[1], vertices[2])
        m.triangle("roof", vertices[0], vertices[2], vertices[3])
        m.triangle("roof", vertices[2], vertices[1], vertices[0])
        m.triangle("roof", vertices[3], vertices[2], vertices[0])
    # Gable ends under the roof ridge.
    for z in (front, back):
        a, b, c = (-.67,.91,z), (.67,.91,z), (0,1.35,z)
        m.triangle("wall", a,b,c)
        m.triangle("wall", c,b,a)
    m.glb("house")


if __name__ == "__main__":
    OUT.mkdir(parents=True, exist_ok=True)
    build_human()
    build_heart()
    build_animal("cat")
    build_animal("dog")
    build_house()
    print("Generated original educational GLB assets in", OUT)
