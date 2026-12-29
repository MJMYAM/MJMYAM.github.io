"""STEP model of a pipe line -> iso.json. Needs a CAD kernel: pip install "cadquery-ocp>=7.9,<8"

Parts are recognised by name first (English and Russian words), then by shape: a torus is an elbow, a
plain hollow cylinder a pipe, a cone a reducer, a disc with bolt holes a flange. What stays unknown is
listed, so that the agent or the engineer can name it with --as.

usage: python from_step.py model.step [-o line.json] [--under NAME] [--list] [--as "PARTNAME=valve:ball"] [--start X,Y,Z]
"""
import argparse
import json
import os
import re

import numpy as np

import route

WORDS = [("gasket", r"gasket|прокладк"), ("bolt", r"\bbolt|\bstud|\bnut\b|washer|болт|шпильк|гайк|шайб"), ("flange", r"flange|фланец|заглушк"),
         ("valve", r"valve|кран|задвижк|клапан|затвор"), ("elbow", r"elbow|\bbend|отвод"), ("olet", r"olet|бобышк"), ("tee", r"\btee\b|тройник"),
         ("reducer", r"reducer|переход"), ("support", r"support|guide|anchor|shoe|clamp|hanger|опор|хомут|подвес"), ("cap", r"\bcap\b|днищ"),
         ("bellows", r"bellows|expansion joint|компенсатор"), ("box", r"strainer|filter|meter|coupling|фильтр|расходомер|муфт"), ("pipe", r"pipe|tube|труба")]
KIND = [("ball", r"ball|шаров"), ("globe", r"globe|запорн|регулир|control"), ("check", r"check|обратн"), ("butterfly", r"butterfly|дисков|затвор"),
        ("needle", r"needle|игольч"), ("plug", r"plug|пробков"), ("3way", r"3.?way|тр[её]хход"), ("gate", r"gate|задвижк")]


def read(path, under=None):
    """[(name, shape in world coordinates), ...] of all solids, one row per part occurrence."""
    from OCP.IFSelect import IFSelect_RetDone
    from OCP.STEPCAFControl import STEPCAFControl_Reader
    from OCP.TCollection import TCollection_ExtendedString
    from OCP.TDataStd import TDataStd_Name
    from OCP.TDF import TDF_Label, TDF_LabelSequence
    from OCP.TDocStd import TDocStd_Document
    from OCP.TopLoc import TopLoc_Location
    from OCP.XCAFDoc import XCAFDoc_DocumentTool, XCAFDoc_ShapeTool
    doc = TDocStd_Document(TCollection_ExtendedString("iso"))
    rd = STEPCAFControl_Reader()
    rd.SetNameMode(True)
    if rd.ReadFile(path) != IFSelect_RetDone or not rd.Transfer(doc):
        raise SystemExit(f"cannot read {path}")
    tool, out = XCAFDoc_DocumentTool.ShapeTool_s(doc.Main()), []

    def name(lab):
        a = TDataStd_Name()
        return a.Get().ToExtString() if lab.FindAttribute(TDataStd_Name.GetID_s(), a) else ""

    def walk(lab, loc, inside, label=""):
        ref = TDF_Label()
        own = name(lab)
        if XCAFDoc_ShapeTool.IsReference_s(lab):
            XCAFDoc_ShapeTool.GetReferredShape_s(lab, ref)
            loc = loc.Multiplied(XCAFDoc_ShapeTool.GetLocation_s(lab))
            real = name(ref)
            own = real if real and not re.fullmatch(r"(SOLID|COMPOUND|NAUO\d*|=>.*)", real) else own
            lab = ref
        inside = inside or not under or under.lower() in own.lower()
        kids = TDF_LabelSequence()
        XCAFDoc_ShapeTool.GetComponents_s(lab, kids)
        if kids.Length():
            for i in range(1, kids.Length() + 1):
                walk(kids.Value(i), loc, inside, own)
        elif inside:
            out.append((own or label, XCAFDoc_ShapeTool.GetShape_s(lab).Moved(loc)))
    top = TDF_LabelSequence()
    tool.GetFreeShapes(top)
    for i in range(1, top.Length() + 1):
        walk(top.Value(i), TopLoc_Location(), False)
    return out


def faces(shape):
    """Analytic faces: cylinders, cones and tori with their size along the axis, and planes."""
    from OCP.BRepAdaptor import BRepAdaptor_Surface
    from OCP.BRepGProp import BRepGProp
    from OCP.BRepTools import BRepTools
    from OCP.GeomAbs import GeomAbs_Cone, GeomAbs_Cylinder, GeomAbs_Plane, GeomAbs_Torus
    from OCP.GProp import GProp_GProps
    from OCP.TopAbs import TopAbs_FACE
    from OCP.TopExp import TopExp_Explorer
    from OCP.TopoDS import TopoDS

    def v(p):
        return np.array([p.X(), p.Y(), p.Z()])
    out, ex = {"cyl": [], "cone": [], "torus": [], "plane": []}, TopExp_Explorer(shape, TopAbs_FACE)
    while ex.More():
        f = TopoDS.Face_s(ex.Current())
        ex.Next()
        s = BRepAdaptor_Surface(f)
        k, (u1, u2, v1, v2) = s.GetType(), BRepTools.UVBounds_s(f)
        if k == GeomAbs_Cylinder:
            c = s.Cylinder()
            o, d = v(c.Axis().Location()), v(c.Axis().Direction())
            out["cyl"].append({"r": c.Radius(), "a": o + d * v1, "b": o + d * v2, "d": d})
        elif k == GeomAbs_Cone:
            c = s.Cone()
            o, d, h = v(c.Axis().Location()), v(c.Axis().Direction()), c.SemiAngle()
            out["cone"].append({"a": o + d * v1 * np.cos(h), "b": o + d * v2 * np.cos(h), "d": d,
                                "ra": abs(c.RefRadius() + v1 * np.sin(h)), "rb": abs(c.RefRadius() + v2 * np.sin(h))})
        elif k == GeomAbs_Torus:
            t = s.Torus()
            p = t.Position()
            out["torus"].append({"R": t.MajorRadius(), "r": t.MinorRadius(), "o": v(t.Location()), "x": v(p.XDirection()), "y": v(p.YDirection()), "u": (u1, u2)})
        elif k == GeomAbs_Plane:
            g = GProp_GProps()
            BRepGProp.SurfaceProperties_s(f, g)
            out["plane"].append({"c": v(g.CentreOfMass()), "n": v(s.Plane().Axis().Direction()), "area": g.Mass()})
    return out


def bbox(shape):
    from OCP.Bnd import Bnd_Box
    from OCP.BRepBndLib import BRepBndLib
    b = Bnd_Box()
    BRepBndLib.AddOptimal_s(shape, b, False, False)
    x = np.array(b.Get())
    return x[:3], x[3:]


def coax(c, d, o, tol=1.0):
    return abs(c["d"].dot(d)) > .999 and np.linalg.norm(np.cross(c["a"] - o, d)) < tol


def kind_of(name, f):
    low = name.lower().replace("_", " ")
    for k, pat in WORDS:
        if re.search(pat, low):
            return k, True
    if f["torus"] and max(t["R"] for t in f["torus"]) > 1.2 * max(t["r"] for t in f["torus"]):
        return "elbow", False
    if not f["cyl"]:
        return "?", False
    big = max(f["cyl"], key=lambda c: c["r"])
    L = max(np.linalg.norm(c["b"] - c["a"]) for c in f["cyl"] if coax(c, big["d"], big["a"]))
    holes = [c for c in f["cyl"] if abs(c["d"].dot(big["d"])) > .999 and not coax(c, big["d"], big["a"])]
    if len(holes) >= 4:
        return "flange", False
    if any(np.linalg.norm(c["b"] - c["a"]) > .3 * big["r"] for c in f["cone"]):
        return "reducer", False
    if all(coax(c, big["d"], big["a"]) for c in f["cyl"]) and L > .3 * big["r"]:
        return "pipe", False
    cross = [c for c in f["cyl"] if abs(c["d"].dot(big["d"])) < .02 and c["r"] > .3 * big["r"]]
    if cross and len({round(c["r"], 1) for c in f["cyl"]}) <= 4:
        return "tee", False
    return "?", False


def elbow(f):
    t = max(f["torus"], key=lambda t: t["r"])
    us = [x["u"] for x in f["torus"] if abs(x["R"] - t["R"]) < 1]
    u1, u2 = min(u[0] for u in us), max(u[1] for u in us)

    def at(u, R):
        return t["o"] + (t["x"] * np.cos(u) + t["y"] * np.sin(u)) * R
    return {"p": at(u1, t["R"]), "q": at(u2, t["R"]), "c": at((u1 + u2) / 2, t["R"] / np.cos((u2 - u1) / 2)), "od": 2 * t["r"]}


def tee(f):
    """The run goes through to both sides of the branch."""
    top = max(c["r"] for c in f["cyl"])
    cs = sorted((c for c in f["cyl"] if c["r"] > .45 * top), key=lambda c: -c["r"])
    for run in cs:
        for br in cs:
            if abs(run["d"].dot(br["d"])) > .02 or run["r"] < br["r"] - .5:
                continue
            m = run["a"] + run["d"] * (br["a"] - run["a"]).dot(run["d"])
            s = along(f, m, run["d"], run["r"])
            if s and s[0] < -.8 * br["r"] and s[1] > .8 * br["r"]:
                tip = max((br["a"], br["b"]), key=lambda x: np.linalg.norm(x - m))
                return {"p": m + run["d"] * s[0], "q": m + run["d"] * s[1], "c": m, "b": tip}
    return None


def bore(od):
    """Outside diameter -> nominal size, ISO and GOST pipes; an unusual pipe keeps its diameter."""
    table = {15: 21.3, 20: 26.9, 25: 33.7, 32: 42.4, 40: 48.3, 50: 60.3, 65: 76.1, 80: 88.9, 100: 114.3, 125: 139.7, 150: 168.3, 200: 219.1,
             250: 273, 300: 323.9, 350: 355.6, 400: 406.4, 450: 457, 500: 508, 600: 610, 700: 711, 800: 813, 900: 914, 1000: 1016}
    dn = min(table, key=lambda k: abs(table[k] / od - 1))
    return dn if abs(table[dn] / od - 1) < .06 else round(od)


def along(f, o, d, r):
    """Extent of a part along the axis (o, d): its end planes that the axis goes through."""
    s = [(p["c"] - o).dot(d) for p in f["plane"] if abs(p["n"].dot(d)) > .999 and np.linalg.norm(np.cross(p["c"] - o, d)) < r]
    s += [(x - o).dot(d) for c in f["cyl"] + f["cone"] if coax(c, d, o, .3 * r) for x in (c["a"], c["b"])]
    return (min(s), max(s)) if s and max(s) - min(s) > .1 else None


def convert(path, under=None, given=None, lang="en", start=None, tol=6.0):
    """Returns (iso.json dict, warnings, [(name, type, by name?), ...])."""
    given, table, parts, rest, warn = given or {}, [], [], [], []
    for name, shape in read(path, under):
        f = faces(shape)
        k, sure = kind_of(name, f)
        sub = None
        for key, val in given.items():
            if key.lower() in name.lower():
                k, _, sub = val.partition(":")
                sure = True
        table.append((name, k, sure))
        low = name.lower()
        if k == "elbow" and f["torus"]:
            e = elbow(f)
            parts.append({"type": "elbow", "name": name, "dn": round(e.pop("od")), **e})
        elif k == "pipe" and f["cyl"]:
            c = max(f["cyl"], key=lambda c: c["r"])
            a, b = along(f, c["a"], c["d"], c["r"]) or (0, np.linalg.norm(c["b"] - c["a"]))
            parts.append({"type": "pipe", "name": name, "dn": round(2 * c["r"]), "p": c["a"] + c["d"] * a, "q": c["a"] + c["d"] * b})
        elif k == "reducer" and f["cone"]:
            c = max(f["cone"], key=lambda c: max(c["ra"], c["rb"]))
            ends = sorted((p for p in f["plane"] if p["n"].dot(c["d"]) ** 2 > .99), key=lambda p: p["c"].dot(c["d"]))
            a, b = (ends[0]["c"], ends[-1]["c"]) if len(ends) > 1 else (c["a"], c["b"])
            flip = (c["b"] - c["a"]).dot(b - a) < 0
            ra, rb = (c["rb"], c["ra"]) if flip else (c["ra"], c["rb"])
            parts.append({"type": "reducer", "name": name, "p": a, "q": b, "bore_p": ra, "bore_q": rb,
                          "ecc": bool(re.search(r"ecc|эксц", low)) or None, "text": [name]})
        else:
            rest.append((name, k, sub, f, shape))
    pipes = [p for p in parts if p["type"] == "pipe"]
    if not pipes:
        raise SystemExit("no pipes recognised; run with --list and name them with --as")

    def axis(c):
        """The pipe whose axis passes nearest to a point (and is not far along it)."""
        best = None
        for p in pipes:
            d = route.unit(p["q"] - p["p"])
            s = (c - p["p"]).dot(d)
            off = np.linalg.norm(c - p["p"] - d * s)
            far = max(-s, s - np.linalg.norm(p["q"] - p["p"]), 0)
            if best is None or off * 3 + far < best[0]:
                best = (off * 3 + far, p, d, off)
        return best[1:]

    for name, k, sub, f, shape in rest:
        low, (lo, hi) = name.lower(), bbox(shape)
        c = (lo + hi) / 2
        p, d, off = axis(c)
        r = p["dn"] / 2
        if k in ("gasket", "bolt"):
            continue
        if k == "support":
            sk = "anchor" if re.search(r"anchor|неподвиж", low) else "guide" if re.search(r"guide|направл", low) else "rest"
            parts.append({"type": "support", "kind": sub or sk, "name": name, "c": c, "dn": p["dn"], "text": [name]})
            continue
        if k == "tee":
            t = tee(f)
            if t:
                parts.append({"type": "tee", "name": name, "text": [name], **t})
                continue
        if k == "olet" and f["cyl"]:
            br = max(f["cyl"], key=lambda c: c["r"])
            m = min((br["a"], br["b"]), key=lambda x: np.linalg.norm(np.cross(x - p["p"], d)))
            tip = br["b"] if m is br["a"] else br["a"]
            parts.append({"type": "olet", "name": name, "c": p["p"] + d * (m - p["p"]).dot(d), "b": tip, "text": [name]})
            continue
        s = along(f, p["p"], d, 1.2 * r)
        if s is None:
            warn.append(f"not placed: {name or 'unnamed part'} ({k}), {off:.0f} mm off the pipe axis")
            continue
        q = {"type": k if k in route.INLINE else "box", "name": name, "p": p["p"] + d * s[0], "q": p["p"] + d * s[1], "dn": p["dn"]}
        if k == "valve":
            q.update(kind=sub or next((n for n, pat in KIND if re.search(pat, low)), "gate"), text=[name],
                     ends="bw" if re.search(r"\bbw\b|приварк", low) else "flanged")
        elif k == "flange":
            q["neck"] = bool(f["cone"])
        else:
            q["text"] = [name or "?"]
            if k == "?":
                warn.append(f"unknown part drawn as a box: {name or 'unnamed'} (name it with --as \"{name}=valve:ball\")")
        parts.append(q)
    snap(parts, tol)
    doc, w = route.build(parts, tol, lang, start)
    for g in doc["legs"]:
        if g.get("dn"):
            g["dn"] = bore(g["dn"])
    return {"title": os.path.splitext(os.path.basename(path))[0], "source": "STEP: " + os.path.basename(path), **doc}, warn + w, table


def snap(parts, tol):
    """Close small gaps (gaskets, root gaps): an in-line end moves to the pipe or elbow end next to it."""
    def ends(p):
        return [(p, k) for k in ("p", "q", "b") if p.get(k) is not None]
    e = [x for p in parts if p["type"] != "support" for x in ends(p)]
    for i, (p, k) in enumerate(e):
        for q, m in e[i + 1:]:
            if p is not q and 0 < np.linalg.norm(p[k] - q[m]) <= tol:
                a, b = (p, k), (q, m)
                fix, move = (a, b) if p["type"] in ("pipe", "elbow") else (b, a)
                move[0][move[1]] = np.array(fix[0][fix[1]])


def main():
    ap = argparse.ArgumentParser(description="STEP -> iso.json")
    ap.add_argument("src")
    ap.add_argument("-o", "--out")
    ap.add_argument("--under", help="only the sub-assembly whose name contains this text")
    ap.add_argument("--list", action="store_true", help="only show what each part was taken for")
    ap.add_argument("--as", dest="given", action="append", default=[], metavar="NAME=TYPE[:KIND]")
    ap.add_argument("--start", help="X,Y,Z near the end the line starts from")
    ap.add_argument("--lang", default="en", choices=("en", "ru"))
    a = ap.parse_args()
    given = dict(x.rsplit("=", 1) for x in a.given)
    if a.list:
        for name, shape in read(a.src, a.under):
            k, sure = kind_of(name, faces(shape))
            print(f"{k:8} {'by name ' if sure else 'by shape'} {name}")
        return
    doc, warn, table = convert(a.src, a.under, given, a.lang, [float(v) for v in a.start.split(",")] if a.start else None)
    out = a.out or os.path.splitext(a.src)[0] + ".json"
    json.dump(doc, open(out, "w", encoding="utf-8"), ensure_ascii=False, indent=1)
    print(f"{out}: {len(table)} parts, {len(doc['legs'])} legs")
    for w in warn:
        print("  WARNING:", w)


if __name__ == "__main__":
    main()
