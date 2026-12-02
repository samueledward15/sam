"""Turn the VectorCraft trace of the desk scene into the site's interactive SVG.

- rounds coordinates to 1 decimal and drops specks
- pulls every shape that sits fully inside an object's box into its own <a> group
  (so each object can lift on hover and link to its section)
- adds a hand-drawn light bulb + glow, since the trace lost it

Usage: python3 build_desk_svg.py <traced.svg> <out.svg>
"""
import re
import sys
import xml.etree.ElementTree as ET

SRC, OUT = sys.argv[1], sys.argv[2]
NS = "http://www.w3.org/2000/svg"
ET.register_namespace("", NS)
ET.register_namespace("xlink", "http://www.w3.org/1999/xlink")

# Object boxes measured on the 2576px render, scaled to the 1600px trace.
K = 1600 / 2576
GROUPS = [  # (id, href, label, box in 2576-px space)
    ("teaching", "/teaching", "Teaching", (585, 300, 1060, 665)),
    ("content", "/content", "Content", (720, 780, 870, 1185)),
    ("engineering", "/engineering", "Engineering", (225, 1080, 875, 1305)),
    ("history", "/history", "Church History", (865, 1035, 1200, 1295)),
    ("siraj", "/siraj", "Siraj", (1375, 835, 1625, 1285)),
    ("apps", "/apps", "Apps", (1625, 865, 2190, 1255)),
    ("finance", "/finance", "Finance", (2105, 1050, 2270, 1290)),
]
GROUPS = [(g, h, l, tuple(v * K for v in b)) for g, h, l, b in GROUPS]

num = re.compile(r"-?\d+(?:\.\d+)?")


def bbox(el):
    tag = el.tag.split("}")[1]
    if tag == "path":
        vals = [float(v) for v in num.findall(el.get("d", ""))]
    elif tag == "polygon":
        vals = [float(v) for v in num.findall(el.get("points", ""))]
    elif tag == "rect":
        x, y, w, h = (float(el.get(a, 0)) for a in ("x", "y", "width", "height"))
        return x, y, x + w, y + h
    else:
        return None
    if len(vals) < 2:
        return None
    xs, ys = vals[0::2], vals[1::2]
    return min(xs), min(ys), max(xs), max(ys)


def inside(b, box, tol=2):
    return b[0] >= box[0] - tol and b[1] >= box[1] - tol and b[2] <= box[2] + tol and b[3] <= box[3] + tol


def rnd(s):
    return re.sub(r"(-?\d+\.\d)\d+", r"\1", s).replace(".0 ", " ").replace(".0,", ",")


tree = ET.parse(SRC)
root = tree.getroot()

# Flatten every drawable element in paint order, keeping <defs> (gradients) as they are.
defs = root.find(f"{{{NS}}}defs")
shapes = [el for el in root.iter() if el.tag.split("}")[1] in ("path", "polygon", "rect")]
for el in shapes:
    for a in ("d", "points"):
        if el.get(a):
            el.set(a, rnd(el.get(a)))
    for a in ("x", "y", "width", "height"):
        if el.get(a):
            el.set(a, rnd(el.get(a) + " ").strip())

# Assign each shape to an object by its pixels: render an id map (one flat colour per shape),
# then a shape joins an object when most of its pixels fall in that object's mask (rembg, see make_masks.py).
import subprocess, numpy as np, copy
from PIL import Image
MASKS = sys.argv[3] if len(sys.argv) > 3 else "/tmp/masks"
idsvg = ET.Element(f"{{{NS}}}svg", {"viewBox": f"0 0 {root.get('width')} {root.get('height')}", "width": root.get("width"), "height": root.get("height"), "shape-rendering": "crispEdges"})
for i, el in enumerate(shapes):
    c = copy.deepcopy(el)
    c.attrib.pop("style", None)
    c.set("fill", "#%06x" % (i + 1))
    idsvg.append(c)
open("/tmp/idmap.svg", "w").write(ET.tostring(idsvg, encoding="unicode"))
subprocess.run(["rsvg-convert", "-b", "#000000", "/tmp/idmap.svg", "-o", "/tmp/idmap.png"], check=True)
px = np.array(Image.open("/tmp/idmap.png").convert("RGB")).astype(np.int64)
ids = (px[..., 0] << 16) + (px[..., 1] << 8) + px[..., 2] - 1  # -1 = nothing
n = len(shapes)
flat = ids.ravel()
valid = (flat >= 0) & (flat < n)
total = np.bincount(flat[valid], minlength=n)
share = {}
for gid, *_ in GROUPS:
    m = np.array(Image.open(f"{MASKS}/{gid}.png").convert("L")).ravel() > 127
    share[gid] = np.bincount(flat[valid & m], minlength=n)

base, groups, dropped = [], {g[0]: [] for g in GROUPS}, 0
for i, el in enumerate(shapes):
    if total[i] == 0 and bbox(el) is None:
        continue
    best, frac = None, 0.0
    for gid in groups:
        f = share[gid][i] / total[i] if total[i] else 0
        if f > frac:
            best, frac = gid, f
    if best and frac >= 0.6:
        groups[best].append(el)
    else:
        base.append(el)

W, H = root.get("width"), root.get("height")
svg = ET.Element(f"{{{NS}}}svg", {"viewBox": f"0 0 {W} {H}", "role": "group", "aria-label": "Sam's desk — each object opens a section", "class": "desk-svg"})
if defs is not None:
    svg.append(defs)

scene = ET.SubElement(svg, f"{{{NS}}}g", {"class": "desk-base"})
scene.extend(base)

# A "plate" under each object: its silhouette in the surface colour around it, a little darker,
# so lifting the object reveals a soft footprint instead of holes.
import cv2
SCENE = np.array(Image.open(sys.argv[4] if len(sys.argv) > 4 else "/mnt/user-data/outputs/desk-scene-1600.png").convert("RGB"))
for gid, *_ in GROUPS:
    m = (np.array(Image.open(f"{MASKS}/{gid}.png").convert("L")) > 127).astype(np.uint8)
    ring = cv2.dilate(m, np.ones((15, 15), np.uint8)) - m
    col = np.median(SCENE[ring.astype(bool)], axis=0) * 0.86
    cnts, _ = cv2.findContours(cv2.dilate(m, np.ones((3, 3), np.uint8)), cv2.RETR_EXTERNAL, cv2.CHAIN_APPROX_SIMPLE)
    d = ""
    for c in cnts:
        if cv2.contourArea(c) < 30:
            continue
        c = cv2.approxPolyDP(c, 1.2, True).reshape(-1, 2)
        d += "M" + " L".join(f"{x} {y}" for x, y in c) + "Z"
    ET.SubElement(scene, f"{{{NS}}}path", {"d": d, "fill": "#%02x%02x%02x" % tuple(int(v) for v in col), "class": "desk-plate"})

for gid, href, label, box in GROUPS:
    a = ET.SubElement(svg, f"{{{NS}}}a", {"href": href, "class": f"desk-obj desk-{gid}", "aria-label": label})
    g = ET.SubElement(a, f"{{{NS}}}g", {"class": "desk-obj-art"})
    g.extend(groups[gid])
    # label pill above the object
    cx = (box[0] + box[2]) / 2
    w = 14 + 8.2 * (len(label) + 2)
    pill = ET.SubElement(a, f"{{{NS}}}g", {"class": "desk-label", "transform": f"translate({cx - w / 2:.0f} {box[1] - 34:.0f})"})
    ET.SubElement(pill, f"{{{NS}}}rect", {"width": f"{w:.0f}", "height": "26", "rx": "13", "fill": "#1E2A3B"})
    t = ET.SubElement(pill, f"{{{NS}}}text", {"x": f"{w / 2:.0f}", "y": "17.5", "text-anchor": "middle", "fill": "#FFFFFF", "font-size": "12", "font-weight": "600", "letter-spacing": "1", "font-family": "var(--font-plex-mono), monospace"})
    t.text = label.upper() + " →"

# Ideas: the hanging bulb, redrawn (cap from the trace sits at ~1132,295)
bx, by = 1133, 340
a = ET.SubElement(svg, f"{{{NS}}}a", {"href": "/ideas", "class": "desk-obj desk-ideas", "aria-label": "Ideas"})
g = ET.SubElement(a, f"{{{NS}}}g", {"class": "desk-obj-art"})
ET.SubElement(g, f"{{{NS}}}circle", {"cx": str(bx), "cy": str(by), "r": "95", "fill": "url(#bulb-glow)", "class": "glow-pulse"})
ET.SubElement(g, f"{{{NS}}}path", {"d": f"M{bx-14} {by-36} L{bx+14} {by-36} L{bx+13} {by-24} C{bx+28} {by-16} {bx+31} {by+2} {bx+26} {by+14} C{bx+20} {by+28} {bx+8} {by+34} {bx} {by+34} C{bx-8} {by+34} {bx-20} {by+28} {bx-26} {by+14} C{bx-31} {by+2} {bx-28} {by-16} {bx-13} {by-24} Z", "fill": "url(#bulb-glass)"})
ET.SubElement(g, f"{{{NS}}}path", {"d": f"M{bx-7} {by-20} L{bx-7} {by+4} L{bx-3} {by-2} L{bx} {by+6} L{bx+3} {by-2} L{bx+7} {by+4} L{bx+7} {by-20}", "fill": "none", "stroke": "#E8962E", "stroke-width": "2", "stroke-linejoin": "round"})
ET.SubElement(g, f"{{{NS}}}ellipse", {"cx": str(bx - 11), "cy": str(by - 4), "rx": "5", "ry": "10", "fill": "#FFFFFF", "opacity": ".7"})
pill = ET.SubElement(a, f"{{{NS}}}g", {"class": "desk-label", "transform": f"translate({bx - 42} {by - 110})"})
ET.SubElement(pill, f"{{{NS}}}rect", {"width": "84", "height": "26", "rx": "13", "fill": "#1E2A3B"})
t = ET.SubElement(pill, f"{{{NS}}}text", {"x": "42", "y": "17.5", "text-anchor": "middle", "fill": "#FFFFFF", "font-size": "12", "font-weight": "600", "letter-spacing": "1", "font-family": "var(--font-plex-mono), monospace"})
t.text = "IDEAS →"

# About: invisible hotspot over Sam's head
a = ET.SubElement(svg, f"{{{NS}}}a", {"href": "/about", "class": "desk-obj desk-about", "aria-label": "About Sam"})
ET.SubElement(a, f"{{{NS}}}ellipse", {"cx": str(round(1290 * K)), "cy": str(round(455 * K)), "rx": "112", "ry": "150", "fill": "transparent"})
pill = ET.SubElement(a, f"{{{NS}}}g", {"class": "desk-label", "transform": f"translate({round(1290 * K) - 58} {round(455 * K) - 190})"})
ET.SubElement(pill, f"{{{NS}}}rect", {"width": "116", "height": "26", "rx": "13", "fill": "#1E2A3B"})
t = ET.SubElement(pill, f"{{{NS}}}text", {"x": "58", "y": "17.5", "text-anchor": "middle", "fill": "#FFFFFF", "font-size": "12", "font-weight": "600", "letter-spacing": "1", "font-family": "var(--font-plex-mono), monospace"})
t.text = "ABOUT SAM →"

# Siraj flame glow (on top of everything, lets clicks through)
fx, fy = round(1468 * K), round(1032 * K)
ET.SubElement(svg, f"{{{NS}}}circle", {"cx": str(fx), "cy": str(fy), "r": "105", "fill": "url(#flame-glow)", "class": "glow-pulse desk-glow"})

# gradients for the redrawn light
d = defs if defs is not None else ET.SubElement(svg, f"{{{NS}}}defs")
for gid, stops in (
    ("bulb-glow", [("0", "#FFE7A8", ".85"), (".35", "#F6C75A", ".35"), ("1", "#F2B64A", "0")]),
    ("flame-glow", [("0", "#FFD27A", ".55"), (".45", "#F2B64A", ".18"), ("1", "#F2B64A", "0")]),
    ("bulb-glass", [("0", "#FFFBEA", "1"), (".6", "#FFE29A", "1"), ("1", "#F6C75A", "1")]),
):
    rg = ET.SubElement(d, f"{{{NS}}}radialGradient", {"id": gid, "cx": ".45", "cy": ".45", "r": ".55"})
    for off, col, op in stops:
        ET.SubElement(rg, f"{{{NS}}}stop", {"offset": off, "stop-color": col, "stop-opacity": op})

out = ET.tostring(svg, encoding="unicode")
out = re.sub(r"\s*\n\s*", "", out).replace("ns0:", "")
open(OUT, "w").write(out)
print("base", len(base), {k: len(v) for k, v in groups.items()}, "dropped", dropped, "bytes", len(out))
