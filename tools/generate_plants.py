"""Build small illustrative plant and vegetable GLBs for the AR Learn app."""

import math

from generate_prototype_models import Model, PALETTE


PALETTE.update({
    "leaf": (0.12, 0.42, 0.16, 1.0),
    "leaf_light": (0.28, 0.62, 0.22, 1.0),
    "petal": (1.0, 0.67, 0.08, 1.0),
    "tomato": (0.78, 0.035, 0.055, 1.0),
    "tomato_light": (0.96, 0.12, 0.09, 1.0),
    "carrot": (0.94, 0.29, 0.035, 1.0),
    "carrot_light": (1.0, 0.48, 0.08, 1.0),
    "seed": (0.32, 0.16, 0.055, 1.0),
    "onion": (0.78, 0.56, 0.25, 1.0),
    "onion_light": (0.96, 0.82, 0.52, 1.0),
    "onion_shade": (0.50, 0.29, 0.12, 1.0),
    "root": (0.77, 0.69, 0.53, 1.0),
})


def add(a, b):
    return tuple(a[i] + b[i] for i in range(3))


def scale(v, amount):
    return tuple(x * amount for x in v)


def unit(v):
    length = math.sqrt(sum(x * x for x in v)) or 1
    return tuple(x / length for x in v)


def cross(a, b):
    return (a[1] * b[2] - a[2] * b[1],
            a[2] * b[0] - a[0] * b[2],
            a[0] * b[1] - a[1] * b[0])


def double_triangle(model, material, a, b, c):
    model.triangle(material, a, b, c)
    model.triangle(material, c, b, a)


def add_leaf(model, material, start, end, width):
    direction = unit(tuple(end[i] - start[i] for i in range(3)))
    helper = (0, 0, 1) if abs(direction[1]) > 0.9 else (0, 1, 0)
    side = unit(cross(direction, helper))
    middle = add(start, scale(tuple(end[i] - start[i] for i in range(3)), 0.55))
    left, right = add(middle, scale(side, width)), add(middle, scale(side, -width))
    double_triangle(model, material, start, left, middle)
    double_triangle(model, material, start, middle, right)
    double_triangle(model, material, left, end, middle)
    double_triangle(model, material, middle, end, right)
    model.cylinder("leaf_light", start, end, 0.009, 0.003, 6)


def build_flowering_plant():
    model = Model()
    model.cylinder("leaf", (0, 0.08, 0), (0, 0.91, 0), 0.055, 0.035, 12)
    for index in range(6):
        angle = math.tau * index / 6
        start = (0, 0.10, 0)
        end = (math.cos(angle) * 0.22, 0.012, math.sin(angle) * 0.22)
        model.cylinder("wood", start, end, 0.022, 0.004, 8)

    for y, side in ((0.27, -1), (0.43, 1), (0.60, -1), (0.72, 1)):
        start = (0, y, 0)
        tip = (side * (0.43 if y < 0.55 else 0.35), y + (0.13 if side > 0 else 0.07), 0.02)
        model.cylinder("leaf", start, tip, 0.018, 0.009, 8)
        add_leaf(model, "leaf_light" if y in (0.43, 0.72) else "leaf", tip, (tip[0] + side * 0.22, tip[1] + 0.04, tip[2] + 0.03), 0.095)

    center_y, center_z = 1.11, 0.06
    for index in range(12):
        angle = math.tau * index / 12
        radial = (math.cos(angle), math.sin(angle))
        tangent = (-math.sin(angle), math.cos(angle))
        base = (radial[0] * 0.13, center_y + radial[1] * 0.13, center_z)
        middle = (radial[0] * 0.27, center_y + radial[1] * 0.27, center_z)
        tip = (radial[0] * 0.40, center_y + radial[1] * 0.40, center_z)
        left = (middle[0] - tangent[0] * 0.065, middle[1] - tangent[1] * 0.065, center_z)
        right = (middle[0] + tangent[0] * 0.065, middle[1] + tangent[1] * 0.065, center_z)
        double_triangle(model, "petal", base, left, middle)
        double_triangle(model, "petal", base, middle, right)
        double_triangle(model, "petal", left, tip, middle)
        double_triangle(model, "petal", middle, tip, right)
    model.sphere("seed", (0, center_y, center_z + 0.025), (0.17, 0.17, 0.09), 16, 24)
    model.glb("flowering-plant")


def build_tomato():
    model = Model()
    model.sphere("tomato", (0, 0.36, 0), (0.34, 0.29, 0.33), 24, 32)
    for index in range(5):
        angle = math.tau * index / 5
        center = (math.cos(angle) * 0.13, 0.34, math.sin(angle) * 0.13)
        model.sphere("tomato_light", center, (0.20, 0.24, 0.20), 16, 20)

    model.cylinder("leaf", (0, 0.58, 0), (0, 0.77, 0), 0.025, 0.012, 8)
    for index in range(6):
        angle = math.tau * index / 6
        radial = (math.cos(angle), math.sin(angle))
        tangent = (-math.sin(angle), math.cos(angle))
        base = (0, 0.60, 0)
        mid = (radial[0] * 0.15, 0.61, radial[1] * 0.15)
        tip = (radial[0] * 0.28, 0.57, radial[1] * 0.28)
        left = (mid[0] - tangent[0] * 0.06, mid[1], mid[2] - tangent[1] * 0.06)
        right = (mid[0] + tangent[0] * 0.06, mid[1], mid[2] + tangent[1] * 0.06)
        double_triangle(model, "leaf", base, left, mid)
        double_triangle(model, "leaf", base, mid, right)
        double_triangle(model, "leaf_light", left, tip, mid)
        double_triangle(model, "leaf_light", mid, tip, right)
    model.glb("tomato")


def build_carrot():
    model = Model()
    model.cylinder("carrot", (0, 0.70, 0), (0, 0.035, 0), 0.22, 0.008, 20)
    for index in range(5):
        angle = math.tau * index / 5
        radial = (math.cos(angle), math.sin(angle))
        start = (radial[0] * 0.06, 0.67, radial[1] * 0.06)
        end = (radial[0] * 0.25, 1.14 + (0.08 if index % 2 == 0 else 0), radial[1] * 0.25)
        model.cylinder("leaf", start, end, 0.022, 0.008, 8)
        for branch in (0.48, 0.70, 0.88):
            base = tuple(start[i] + (end[i] - start[i]) * branch for i in range(3))
            for side in (-1, 1):
                tip = (base[0] + side * radial[0] * 0.13, base[1] + 0.06, base[2] + side * radial[1] * 0.13)
                add_leaf(model, "leaf_light" if side > 0 else "leaf", base, tip, 0.045)
    model.glb("carrot")


def build_onion():
    model = Model()
    # Rounded golden bulb with a tapered neck and a visible dry outer-skin accent.
    model.sphere("onion", (0, 0.39, 0), (0.34, 0.38, 0.32), 22, 32)
    model.sphere("onion_light", (-0.10, 0.46, 0.21), (0.12, 0.19, 0.025), 14, 18)
    model.cylinder("onion_shade", (0, 0.68, 0), (0, 0.91, 0), 0.12, 0.065, 12)

    # Two broad green shoots and a center shoot rise from the bulb.
    add_leaf(model, "leaf_light", (0, 0.84, 0), (-0.20, 1.45, 0.04), 0.085)
    add_leaf(model, "leaf", (0.02, 0.85, 0), (0.24, 1.39, -0.06), 0.078)
    add_leaf(model, "leaf_light", (0, 0.86, 0), (0.03, 1.58, 0.02), 0.065)

    # Fine pale roots hang from the bottom of the bulb.
    for index in range(7):
        angle = math.tau * index / 7
        start = (math.cos(angle) * 0.12, 0.05, math.sin(angle) * 0.12)
        end = (math.cos(angle) * 0.17, -0.13 - (0.035 if index % 2 else 0), math.sin(angle) * 0.17)
        model.cylinder("root", start, end, 0.012, 0.003, 6)
    model.glb("onion")


if __name__ == "__main__":
    build_flowering_plant()
    build_tomato()
    build_carrot()
    build_onion()
    print("Generated Flowering Plant, Tomato, Carrot, and Onion GLB models.")
