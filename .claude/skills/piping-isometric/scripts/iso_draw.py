"""iso.json -> clean machine-drawn piping isometric (DXF + PDF + PNG).

The drawing engine knows nothing about where the pipe came from: a STEP model, a PCF, a flat drawing,
a photo or a hand sketch is first described as iso.json (references/iso-json.md). This script lays the
pipe out not to scale, draws symbols, two-level dimension chains and labels, and places every label
where it touches nothing.

usage: python iso_draw.py line.json [-o out_dir]
"""
import argparse
import json
import math
import os
import sys

import ezdxf
import numpy as np
from ezdxf.enums import TextEntityAlignment
from ezdxf.fonts import fonts

FONTS = ("isocpeur.ttf", "osifont.ttf", "DejaVuSans.ttf")     # the first one installed is used
C30, S30 = math.cos(math.radians(30)), 0.5
PAPER = {"up-right": (C30, S30), "up-left": (-C30, S30), "down-right": (C30, -S30), "down-left": (-C30, -S30)}
GO = {"E": (1, 0, 0), "W": (-1, 0, 0), "N": (0, 1, 0), "S": (0, -1, 0), "U": (0, 0, 1), "D": (0, 0, -1)}

WORDS = {
    "en": {"weld": "W", "legend": "W - welds along the route. <n> L - pipe piece and its cut length, mm. Not to scale.",
           "approx": "~ - taken from the picture or assumed, not a given dimension.", "unsure": "TO CONFIRM: ",
           "pos": "Numbers in boxes: see the parts list.", "sum": "{} = {:g}, but the overall dimension in the source is {:g}"},
    "ru": {"weld": "Ш", "legend": "Ш — сварные швы по ходу трубы. <n> L — отрезок трубы и длина реза, мм. Длины на листе не в масштабе.",
           "approx": "~ — снято с картинки или принято, а не задано размером.", "unsure": "УТОЧНИТЬ: ",
           "pos": "Номера в рамках — позиции ведомости деталей.", "sum": "{} = {:g}, а общий размер в источнике {:g}"},
}


def direction(go):
    """'N', 'U', also 45 degree ones: 'NE', 'EU'."""
    v = np.sum([GO[c] for c in go.upper()], axis=0).astype(float)
    return v / np.linalg.norm(v)


# line weights, 1/100 mm: pipe / symbols / lettering boxes / thin
LW_PIPE, LW_SYM, LW_BOX, LW_THIN = 70, 35, 25, 18
H_DIM, H_TXT, H_SMALL = 3.0, 2.5, 2.0       # text heights, mm
ARROW, GAP = 2.6, 1.0                       # dimension arrow length; gap round a value in its line
ELBOW = 5.0                                 # paper length of an elbow leg (corner to weld dot)
FLANGE_W, FLANGE_H = 1.3, 3.6               # flange plate: thickness, half height
DIM_FIRST, DIM_STEP = 11.0, 7.0             # offset of the first chain, distance to the overall one
_font = {}


def pick_font():
    """ISOCPEUR comes with CAD programs and cannot be shipped here; DejaVu Sans comes with matplotlib."""
    fm = fonts.font_manager
    for f in FONTS[:-1]:
        if fm.has_font(f):
            return f
    if not fm.has_font(FONTS[-1]):
        import matplotlib
        from pathlib import Path
        fm.scan_folder(Path(matplotlib.get_data_path()) / "fonts" / "ttf")
    return FONTS[-1]


FONT = pick_font()


def tw(text, h):
    if h not in _font:
        _font[h] = fonts.make_font(FONT, h)
    return _font[h].text_width(text)


def V(*a):
    return np.array(a, float)


def unit(v):
    n = np.linalg.norm(v)
    return v / n if n > 1e-9 else v * 0


# ---------------------------------------------------------------- collisions

def box_poly(c, w, h, ang=0.0):
    ca, sa = math.cos(ang), math.sin(ang)
    return np.array([(c[0] + x * ca - y * sa, c[1] + x * sa + y * ca)
                     for x, y in ((-w / 2, -h / 2), (w / 2, -h / 2), (w / 2, h / 2), (-w / 2, h / 2))])


def seg_poly(a, b, r):
    a, b = np.asarray(a, float), np.asarray(b, float)
    u = unit(b - a) if np.linalg.norm(b - a) > 1e-6 else V(1, 0)
    n = V(-u[1], u[0]) * r
    return np.array([a - u * r * .2 - n, b + u * r * .2 - n, b + u * r * .2 + n, a - u * r * .2 + n])


def meet(p, q):
    """Convex polygons overlap (separating axis test)."""
    for P in (p, q):
        e = np.roll(P, -1, axis=0) - P
        for nx, ny in zip(-e[:, 1], e[:, 0]):
            a, b = p[:, 0] * nx + p[:, 1] * ny, q[:, 0] * nx + q[:, 1] * ny
            if a.max() <= b.min() + 1e-9 or b.max() <= a.min() + 1e-9:
                return False
    return True


# cost of a moving part (row) touching something on the sheet (column)
COST = {
    "text": {"text": 1000, "sym": 700, "pipe": 700, "dot": 500, "lead": 400, "dim": 260, "ext": 200},
    "lead": {"text": 1000, "sym": 90, "pipe": 120, "dot": 60, "lead": 200, "dim": 25, "ext": 12},
    "dim": {"text": 1000, "sym": 250, "pipe": 200, "dot": 100, "lead": 60, "dim": 150, "ext": 30},
    "ext": {"text": 700, "sym": 60, "pipe": 45, "dot": 60, "lead": 15, "dim": 40, "ext": 6},
}


class Paper:
    """Everything on the sheet as convex shapes with an owner, for placement and for the final check."""

    def __init__(self, area):
        self.area, self.items = area, []

    def add(self, owner, kind, poly):
        self.items.append((owner, kind, poly, poly.min(axis=0), poly.max(axis=0)))

    def drop(self, owner):
        self.items = [i for i in self.items if i[0] != owner]

    def cost(self, shapes, skip=(), limit=1e18):
        total = 0.0
        for kind, poly in shapes:
            lo, hi = poly.min(axis=0), poly.max(axis=0)
            x0, y0, x1, y1 = self.area
            if lo[0] < x0 or lo[1] < y0 or hi[0] > x1 or hi[1] > y1:
                total += 3000 if kind in ("text", "dim") else 1500
            row = COST[kind]
            for owner, k, q, qlo, qhi in self.items:
                if owner in skip or lo[0] >= qhi[0] or hi[0] <= qlo[0] or lo[1] >= qhi[1] or hi[1] <= qlo[1]:
                    continue
                if meet(poly, q):
                    total += row[k]
                    if total > limit:
                        return total
        return total


# ---------------------------------------------------------------- description -> geometry

SYM_LEN = {"valve": 11.0, "reducer": 7.0, "flange": 3.4, "orifice": 3.0, "bellows": 11.0, "cap": 3.0,
           "box": 9.0, "support": 0.0, "olet": 0.0, "weld": 0.0, "mark": 0.0}


class Iso:
    def __init__(self, data):
        self.d = data
        view = {"x": "up-right", "y": "up-left", **data.get("view", {})}
        self.ax = [V(*PAPER[view["x"]]), V(*PAPER[view["y"]]), V(0, 1)]
        self.view = view
        self.pts = {k: V(*v) for k, v in data.get("points", {}).items()}
        self.legs = []
        self.words = WORDS[data.get("lang", "en")]
        for i, g in enumerate(data["legs"]):
            a, b = g["from"], g["to"]
            if a not in self.pts:
                if self.pts and "go" not in g:
                    raise SystemExit(f"leg {i}: unknown point {a}")
                self.pts.setdefault(a, V(0, 0, 0))
            if b not in self.pts:
                self.pts[b] = self.pts[a] + direction(g["go"]) * float(g["len"])
            v = self.pts[b] - self.pts[a]
            L = float(np.linalg.norm(v))
            w = np.where(np.abs(v) < 0.03 * L, 0, v)            # a small slope is not drawn
            p2 = sum(w[k] * self.ax[k] for k in range(3))
            axes = [k for k in range(3) if abs(w[k]) > 0]
            self.legs.append({"i": i, "a": a, "b": b, "L": L, "v": w, "u": unit(p2), "axes": axes, "g": g,
                              "k": np.linalg.norm(p2) / max(np.linalg.norm(w), 1e-9), "f": 1.0,
                              "items": sorted((dict(it) for it in g.get("items", [])), key=lambda t: t["at"])})
        self.at = {}
        for g in self.legs:
            self.at.setdefault(g["a"], []).append((g, 0))
            self.at.setdefault(g["b"], []).append((g, 1))
        self.ends = data.get("ends", {})
        for g in self.legs:
            self.stations(g)
        self.uncut = []                                      # legs whose pipe lengths cannot be worked out
        if data.get("elbow"):
            self.cut_pipe()

    def takeout(self, n):
        """What the elbow or tee at a node takes from every leg, mm. None: not given in the source."""
        own = self.d.get("nodes", {}).get(n, {}).get("size")
        if self.corner(n):
            (g, e), (h, f) = self.at[n]
            c = unit(g["v"]).dot(unit(h["v"])) * (1 if e == f else -1)
            return own or self.d["elbow"] * math.tan((math.pi - math.acos(max(-1.0, min(1.0, c)))) / 2) if self.d.get("elbow") else own
        return (own or self.d.get("tee")) if len(self.at[n]) > 2 else 0.0

    def cut_pipe(self):
        """Fill in pipe pieces with cut lengths, and the welds at their ends, wherever a leg has no `pieces` yet."""
        no = max([p["no"] for g in self.legs for p in g["g"].get("pieces", []) if isinstance(p["no"], int)], default=0)
        for g, n in self.route():
            if "pieces" in g["g"]:
                continue
            G = g["g"] = {**g["g"], "welds": list(g["g"].get("welds", [])), "pieces": []}
            a, b = self.takeout(g["a"]), self.takeout(g["b"])
            if G.get("approx") or a is None or b is None:
                self.uncut.append(g)
                continue
            parts = [it for it in g["items"] if it["type"] in ("valve", "reducer", "flange", "bellows", "box")]
            def end(n, s):
                capped = self.ends.get(n, {}).get("type") == "cap" or any(it["type"] == "cap" and abs(it["at"] - s) < 2 for it in g["items"])
                return "tee" if len(self.at[n]) > 2 else "cap" if capped else ""
            parts = [(end(g["a"], 0), 0.0, a, {})] + [(it["type"], *it["s"], it) for it in parts] + [
                (end(g["b"], g["L"]), g["L"] - b, g["L"], {})]
            for (t, _, x, it), (t2, y, _, it2) in zip(parts, parts[1:]):
                if y - x < 3:
                    continue
                joints = [w for w in G["welds"] if x + 2 < w < y - 2]
                for kind, s in ((t, x), (t2, y)):            # valves draw their own welds, elbows too
                    if kind in ("tee", "flange", "reducer", "cap") and all(abs(w - s) > 2 for w in G["welds"]):
                        G["welds"].append(s)
                if it.get("approx") or it2.get("approx"):
                    self.uncut.append(g)
                    continue
                s = [x, *sorted(joints), y]
                G["pieces"] += [{"a": p, "b": q, "cut": math.floor(q - p + .5)} for p, q in zip(s, s[1:])]
            for p in G["pieces"] if n == g["a"] else reversed(G["pieces"]):
                no += 1
                p["no"] = no

    def route(self):
        """(leg, node it is entered from): one walk through the whole pipe, main run before branches."""
        tips = [n for n, v in self.at.items() if len(v) == 1]
        todo, seen, out = [self.d.get("start") or (tips or list(self.at))[0]], set(), []
        for extra in tips + list(self.at):
            todo.insert(0, extra)
        while todo:
            n = todo.pop()
            nxt = [(g, e) for g, e in self.at[n] if g["i"] not in seen]
            if not nxt:
                continue
            last = out[-1][0]["u"] if out else V(0, 0)
            g, e = max(nxt, key=lambda t: abs(t[0]["u"].dot(last)))
            seen.add(g["i"])
            out.append((g, n))
            todo += [n, g["b"] if e == 0 else g["a"]]
        return out

    def corner(self, n):
        """Two legs meeting at an angle: an elbow."""
        if len(self.at[n]) != 2:
            return False
        (g, e), (h, f) = self.at[n]
        u = g["u"] if e == 0 else -g["u"]
        w = h["u"] if f == 0 else -h["u"]
        return abs(u.dot(w)) < 0.999

    def stations(self, g):
        """Breakpoints of a leg: model distance, minimal paper distance between neighbours, dimension stops."""
        L = g["L"]
        s = [(0.0, "node")]
        spans = []
        for it in g["items"]:
            ln = float(it.get("len", 0))
            a, b = it["at"] - ln / 2, it["at"] + ln / 2
            it["s"] = (max(a, 0), min(b, L))
            spans.append(it)
        blocks = [("node", 0.0, 0.0, ELBOW if self.corner(g["a"]) else 0.0, None)]
        for it in spans:
            size = it.get("size", SYM_LEN[it["type"]])
            blocks.append((it["type"], it["s"][0], it["s"][1], size, it))
        blocks.append(("node", L, L, ELBOW if self.corner(g["b"]) else 0.0, None))
        g["blocks"] = blocks
        stops = {0.0, L}
        for it in spans:
            if it.get("dim", it["type"] in ("valve", "reducer", "support", "olet", "orifice", "bellows", "box")):
                stops |= {it["at"]} if it["type"] in ("support", "olet", "orifice") else set(it["s"])
        out = []
        for t in sorted(stops):
            if not out or t - out[-1] > 3:
                out.append(t)
            elif t == L:
                out[-1] = L
        g["stops"] = out

    def paper_map(self, g, k):
        """Model distance -> paper distance along the leg: fixed sizes for symbols, k*sqrt(len) for pipe."""
        xs, ys, y = [0.0], [0.0], 0.0
        bl = g["blocks"]
        free = []                                            # indices of stretchable pieces
        prev = bl[0]
        for cur in bl[1:]:
            start = prev[3] if prev[0] == "node" else 0.0
            stop = cur[3] if cur[0] == "node" else 0.0
            ln = max(cur[1] - prev[2], 0)
            pipe = start + stop + (0 if ln < 1 else max(k * math.sqrt(ln) * g["f"] * g["k"], 14.0 if len(bl) > 3 else 6.0))
            y += pipe
            xs.append(cur[1]); ys.append(y); free.append(len(xs) - 1)
            if cur[2] > cur[1]:
                y += cur[3]
                xs.append(cur[2]); ys.append(y)
            prev = cur
        xs, ys = np.array(xs), np.array(ys)
        keep = np.concatenate([[True], np.diff(xs) > 1e-6])
        xs, ys = xs[keep], ys[keep]
        # every dimension needs room for its value between the arrows
        for a, b in zip(g["stops"], g["stops"][1:]):
            need = tw(f"~{b - a:.0f}", H_DIM) + 2 * ARROW + 2 * GAP + 1.0
            pa, pb = np.interp([a, b], xs, ys)
            if pb - pa < need:
                m = (xs >= b - 1e-6)
                inside = (xs > a + 1e-6) & (xs < b - 1e-6)
                scale = need / max(pb - pa, 1e-6)
                ys[inside] = pa + (ys[inside] - pa) * scale
                ys[m] += need - (pb - pa)
        return xs, ys

    def layout(self, k):
        pos, todo = {}, []
        first = self.legs[0]["a"]
        for g in self.legs:
            g["map"] = self.paper_map(g, k)
        for root in [first] + list(self.at):
            if root in pos:
                continue
            pos[root] = V(0, 0) if not pos else V(max(p[0] for p in pos.values()) + 40, 0)
            todo = [root]
            while todo:
                n = todo.pop()
                for g, e in self.at[n]:
                    m = g["b"] if e == 0 else g["a"]
                    if m not in pos:
                        pos[m] = pos[n] + g["u"] * g["map"][1][-1] * (1 if e == 0 else -1)
                        todo.append(m)
        return pos

    def tangle(self, pos, clear=14.0):
        """Unrelated legs that cross or run close: total depth, 0 when the layout is clean."""
        bad = 0.0
        for i, g in enumerate(self.legs):
            for h in self.legs[i + 1:]:
                if {g["a"], g["b"]} & {h["a"], h["b"]}:
                    continue
                d = seg_gap(pos[g["a"]], pos[g["b"]], pos[h["a"]], pos[h["b"]])
                if d < clear:
                    bad += 1 + (clear - d) / clear
        return bad

    def fit(self, w, h, kmax=3.0):
        """Largest scale that fits, with crossing legs pulled apart first."""
        def scale():
            lo, hi = 0.02, kmax
            for _ in range(22):
                k = (lo + hi) / 2
                p = np.array(list(self.layout(k).values()))
                size = p.max(axis=0) - p.min(axis=0)
                lo, hi = (k, hi) if size[0] <= w and size[1] <= h else (lo, k)
            return lo
        k = scale()
        bad = self.tangle(self.layout(k))
        for _ in range(4):
            if not bad:
                break
            best = None
            for g in self.legs:
                f0 = g["f"]
                for m in (0.6, 1.25, 1.5, 2.2):
                    g["f"] = f0 * m
                    if 0.3 <= g["f"] <= 4:
                        kk = scale()
                        t = self.tangle(self.layout(kk)) + 0.1 * abs(math.log(g["f"]))
                        if best is None or t < best[0]:
                            best = (t, g, g["f"], kk)
                g["f"] = f0
            if best is None or best[0] >= bad - 0.05:
                break
            bad, best[1]["f"], k = best[0], best[2], best[3]
        pos = self.layout(k)
        self.crossed = sum(seg_gap(pos[g["a"]], pos[g["b"]], pos[h["a"]], pos[h["b"]]) == 0 for i, g in enumerate(self.legs)
                           for h in self.legs[i + 1:] if not {g["a"], g["b"]} & {h["a"], h["b"]})
        return pos


def seg_gap(a, b, c, d):
    def cr(p, q, r):
        return (q[0] - p[0]) * (r[1] - p[1]) - (q[1] - p[1]) * (r[0] - p[0])

    def pt(p, s, e):
        v = e - s
        t = np.clip((p - s).dot(v) / max(v.dot(v), 1e-9), 0, 1)
        return np.linalg.norm(p - s - v * t)
    if cr(a, b, c) * cr(a, b, d) < 0 and cr(c, d, a) * cr(c, d, b) < 0:
        return 0.0
    return min(pt(a, c, d), pt(b, c, d), pt(c, a, b), pt(d, a, b))


# ---------------------------------------------------------------- sheet

class Sheet:
    def __init__(self, iso, size=(420, 297), margin=10):
        self.iso, self._size = iso, size
        W, H = size
        self.area = (margin + 3, margin + 3, W - margin - 3, H - margin - 3)
        self.paper = Paper(self.area)
        self.ink = []                                        # (function, args) drawn once all is placed
        self.doc = doc = ezdxf.new("R2018", setup=True)
        doc.units = 4
        doc.styles.add("ISO", font=FONT)
        for name, lw in (("ISO_PIPE", LW_PIPE), ("ISO_SYMBOL", LW_SYM), ("ISO_DIM", LW_THIN), ("ISO_LABEL", LW_THIN),
                         ("ISO_WELD", LW_THIN), ("ISO_TEXT", LW_BOX), ("ISO_FRAME", LW_BOX)):
            doc.layers.add(name, lineweight=lw)
        self.msp = doc.modelspace()
        self.blk = None
        self.labels = []

    # -- primitives
    def line(self, a, b, layer, lw=None, lt=None, to=None):
        at = {"layer": layer}
        if lw:
            at["lineweight"] = lw
        if lt:
            at["linetype"], at["ltscale"] = lt, 2.5
        (to or self.msp).add_line(tuple(a), tuple(b), dxfattribs=at)

    def poly(self, pts, layer, close=True, fill=False, lw=None):
        at = {"layer": layer, **({"lineweight": lw} if lw else {})}
        if fill:
            self.msp.add_solid([tuple(p) for p in (pts if len(pts) == 3 else [pts[0], pts[1], pts[3], pts[2]])], dxfattribs=at)
        self.msp.add_lwpolyline([tuple(p) for p in pts], close=close, dxfattribs=at)

    def dot(self, c, r, layer):
        h = self.msp.add_hatch(color=256, dxfattribs={"layer": layer})
        h.paths.add_edge_path().add_arc(tuple(c), r, 0, 360)
        self.msp.add_circle(tuple(c), r, dxfattribs={"layer": layer})

    def arrow(self, tip, u, layer, L=ARROW, w=0.42, to=None):
        n = V(-u[1], u[0]) * w
        (to or self.msp).add_solid([tuple(tip), tuple(tip - u * L + n), tuple(tip - u * L - n)], dxfattribs={"layer": layer})

    def text(self, c, s, h, layer="ISO_TEXT", rot=0.0, obl=0.0, align="MIDDLE_CENTER", to=None):
        t = (to or self.msp).add_text(s, height=h, rotation=rot, dxfattribs={"layer": layer, "style": "ISO", "oblique": obl})
        t.set_placement(tuple(c), align=TextEntityAlignment[align])

    # -- pipe and symbols
    def place(self):
        iso = self.iso
        x0, y0, x1, y1 = self.area
        room = (x1 - x0 - 2 * self.iso.d.get("side", 52), y1 - y0 - 2 * 36)
        pos = iso.fit(*room)
        p = np.array(list(pos.values()))
        shift = V((x0 + x1) / 2, (y0 + y1) / 2) - (p.max(axis=0) + p.min(axis=0)) / 2
        self.pos = {k: v + shift for k, v in pos.items()}
        self.centre = V((x0 + x1) / 2, (y0 + y1) / 2)

    def P(self, g, s):
        return self.pos[g["a"]] + g["u"] * float(np.interp(s, *g["map"]))

    def cross(self, g):
        """Paper direction of a flange face / valve width: the vertical, or a horizontal axis on risers."""
        if 2 not in g["axes"]:
            return V(0, 1)
        return self.iso.ax[0]

    def sym(self, owner, pts, kind="sym"):
        self.paper.add(owner, kind, np.array(pts))

    def draw_pipe(self):
        """Pipe line work: every stretch between symbols, corners square, weld dots at the ends."""
        iso = self.iso
        self.weld_dots = []
        for g in iso.legs:
            own = f"leg{g['i']}"
            cuts = [(it["s"], it) for it in g["items"] if it["type"] in ("valve", "reducer", "flange", "bellows", "box")]
            t = 0.0
            for (a, b), it in sorted(cuts, key=lambda c: c[0][0]) + [((g["L"], g["L"]), None)]:
                pa, pb = self.P(g, t), self.P(g, a)
                if np.linalg.norm(pb - pa) > 0.05:
                    for qa, qb in self.broken(g, pa, pb):
                        self.line(qa, qb, "ISO_PIPE")
                    self.paper.add(own, "pipe", seg_poly(pa, pb, 0.5))
                    self.cover(g, pa, pb)
                t = b
            for it in g["items"]:
                getattr(self, "s_" + it["type"])(g, it, self.P(g, it["at"]), g["u"], self.cross(g))
        for g in iso.legs:
            for end, s in (("a", 0), ("b", 1)):
                if iso.corner(g[end]) and g[end] not in g["g"].get("bare", []):
                    c = self.pos[g[end]] + g["u"] * ELBOW * (1 if s == 0 else -1)
                    self.weld_at(c, g)

    def broken(self, g, pa, pb, gap=2.4):
        """A pipe that passes behind another one is interrupted there."""
        ax = np.array(self.iso.ax).T                                  # 2 x 3; its null space is the viewing direction
        d = np.linalg.svd(ax)[2][2]
        d = d if d[2] > 0 else -d
        L, u, cuts = np.linalg.norm(pb - pa), unit(pb - pa), []
        for h in self.iso.legs:
            if h is g or {g["a"], g["b"]} & {h["a"], h["b"]}:
                continue
            c, e = self.pos[h["a"]], self.pos[h["b"]]
            m = np.array([pb - pa, c - e]).T
            if abs(np.linalg.det(m)) < 1e-6:
                continue
            s, t = np.linalg.solve(m, c - pa)
            if not (0 < s < 1 and 0 < t < 1):
                continue
            tg = np.interp(np.linalg.norm(pa + (pb - pa) * s - self.pos[g["a"]]), g["map"][1], g["map"][0])
            th = np.interp(np.linalg.norm(e - c) * t, h["map"][1], h["map"][0])
            mine = (self.iso.pts[g["a"]] + unit(g["v"]) * tg).dot(d)
            if mine < (self.iso.pts[h["a"]] + unit(h["v"]) * th).dot(d):
                cuts.append(s * L)
        out, x = [], 0.0
        for c in sorted(cuts):
            if c - gap > x:
                out.append((pa + u * x, pa + u * (c - gap)))
            x = c + gap
        return out + ([(pa + u * x, pb)] if x < L else [])

    def cover(self, g, pa, pb):
        u, n = g["u"], V(-g["u"][1], g["u"][0])
        L = np.linalg.norm(pb - pa)
        for key, side, lt in (("insulated", -1, "DASHED"), ("traced", 1, "DASHDOT")):
            if g["g"].get(key) and L > 9:
                a, b = pa + u * 2.2 + n * 1.5 * side, pb - u * 2.2 + n * 1.5 * side
                self.line(a, b, "ISO_LABEL", lt=lt)
                self.paper.add(f"leg{g['i']}", "pipe", seg_poly(a, b, 0.15))

    def weld_at(self, c, g, s=None):
        """s: distance from the start of the leg, None at an elbow (its size is not in the drawing)."""
        self.dot(c, 0.62, "ISO_WELD")
        self.paper.add("weld", "dot", box_poly(c, 1.3, 1.3))
        self.weld_dots.append((c, g, s))

    def plate(self, c, u, x, t=FLANGE_W, h=FLANGE_H):
        q = [c - u * t / 2 - x * h, c + u * t / 2 - x * h, c + u * t / 2 + x * h, c - u * t / 2 + x * h]
        self.poly(q, "ISO_SYMBOL")
        self.sym("sym", q)

    def s_valve(self, g, it, c, u, x):
        """Flanged / welded valve between its two faces: [flange][body][flange], stem towards the operator."""
        a, b = self.P(g, it["s"][0]), self.P(g, it["s"][1])
        ends = it.get("ends", "flanged")
        pad = {"flanged": 1.0, "sw": 0.9}.get(ends, 0.0)
        for f, t in ((a, it["s"][0]), (b, it["s"][1])):
            if ends == "flanged":
                self.line(f - x * FLANGE_H, f + x * FLANGE_H, "ISO_SYMBOL")
            elif ends == "sw":
                self.line(f - x * 1.5, f + x * 1.5, "ISO_SYMBOL")
            else:
                self.weld_at(f, g, t)
        fa, fb = a + u * pad, b - u * pad
        h = 2.9
        A, B = [fa - x * h, fa + x * h], [fb - x * h, fb + x * h]
        k = it.get("kind", "gate")
        mid = (fa + fb) / 2
        if k == "butterfly":
            self.line(A[0], A[1], "ISO_SYMBOL"); self.line(B[0], B[1], "ISO_SYMBOL")
            self.line(A[0], B[1], "ISO_SYMBOL"); self.dot(mid, 0.7, "ISO_SYMBOL")
        elif k == "check":
            self.poly([A[0], A[1], mid], "ISO_SYMBOL", fill=True)       # the filled half is the inlet side
            self.poly([B[0], B[1], mid], "ISO_SYMBOL")
        else:
            for T in (A, B):
                if k == "ball":
                    self.poly([mid + unit(T[0] - mid) * 1.45, T[0], T[1], mid + unit(T[1] - mid) * 1.45], "ISO_SYMBOL", close=False)
                else:
                    self.poly([T[0], T[1], mid], "ISO_SYMBOL")
            if k == "plug":
                self.poly(box_poly(mid, 2.4, 2.4), "ISO_SYMBOL", fill=True)
            if k == "3way":
                self.poly([mid, mid - V(0, 5.4) - u * 2.4, mid - V(0, 5.4) + u * 2.4], "ISO_SYMBOL")
                self.sym("sym", [mid, mid - V(0, 5.4) - u * 2.4, mid - V(0, 5.4) + u * 2.4])
            if k == "globe":
                self.dot(mid, 1.0, "ISO_SYMBOL")
            if k == "ball":
                self.msp.add_circle(tuple(mid), 1.45, dxfattribs={"layer": "ISO_SYMBOL"})
        self.sym("sym", [A[0], B[0], B[1], A[1]])
        o = it.get("operator", "U" if 2 not in g["axes"] else "E")
        if k != "check" and o:
            up = unit(sum(GO[o][n] * self.iso.ax[n] for n in range(3)))
            bar = self.iso.ax[1] if abs(u.dot(self.iso.ax[1])) < 0.9 else self.iso.ax[0]
            top = mid + up * 6.2
            self.line(mid + up * (1.45 if k == "ball" else 0), top, "ISO_SYMBOL", LW_BOX)
            if it.get("drive") == "relief":
                for q in (3.2, 4.2, 5.2):
                    self.line(mid + up * q - u * 1.3, mid + up * (q + .8) + u * 1.3, "ISO_SYMBOL", LW_BOX)
            elif k == "needle":
                q = [mid + up * 4.6, top + up * 1.2 - bar * 1.7, top + up * 1.2 + bar * 1.7]
                self.poly(q, "ISO_SYMBOL")
                self.sym("sym", q)
            elif it.get("drive") == "actuator":
                self.msp.add_circle(tuple(mid + up * 7.4), 2.0, dxfattribs={"layer": "ISO_SYMBOL", "lineweight": LW_BOX})
                self.sym("sym", box_poly(mid + up * 7.4, 4, 4))
            else:
                self.line(top - bar * 2.4, top + bar * 2.4, "ISO_SYMBOL")
                self.sym("sym", seg_poly(top - bar * 2.4, top + bar * 2.4, 0.4))
            self.sym("sym", seg_poly(mid, top, 0.4))

    def s_flange(self, g, it, c, u, x):
        """Plate at the joint face; a weld neck tapers from the plate to its weld."""
        a, b = self.P(g, it["s"][0]), self.P(g, it["s"][1])
        side = 1 if it.get("face", "b") == "b" else -1         # which end of the span is the joint face
        face, neck = (b, a) if side > 0 else (a, b)
        n = u * side
        pl = face - n * (FLANGE_W / 2 + it.get("gap", 0.0))
        self.plate(pl, u, x)
        if it.get("neck", True) and np.linalg.norm(neck - pl) > FLANGE_W:
            r = pl - n * FLANGE_W / 2
            if np.linalg.norm(neck - r) > 3.2:
                self.line(neck, r - n * 3.2, "ISO_PIPE")
                neck = r - n * 3.2
            q = [r - x * 1.7, neck, r + x * 1.7]
            self.poly(q, "ISO_SYMBOL", close=False)
            self.sym("sym", q)
        else:
            self.line(neck, pl - n * FLANGE_W / 2, "ISO_PIPE")

    def s_reducer(self, g, it, c, u, x):
        a, b = self.P(g, it["s"][0]), self.P(g, it["s"][1])
        big, small = (a, b) if it.get("big", "a") == "a" else (b, a)
        H, h = 2.8, 1.2
        flat = {"bottom": -1, "top": 1}.get(it.get("flat"), 0) if it.get("ecc") else 0
        off = x * (H - h) * flat
        q = [big - x * H, big + x * H, small + off + x * h, small + off - x * h]
        self.poly(q, "ISO_SYMBOL")
        self.sym("sym", q)

    def s_bellows(self, g, it, c, u, x):
        a, b = self.P(g, it["s"][0]), self.P(g, it["s"][1])
        n, pts = 4, []
        for i in range(2 * n + 1):
            pts.append(a + (b - a) * i / (2 * n) + x * (2.8 if i % 2 else 1.6))
        self.poly(pts, "ISO_SYMBOL", close=False)
        self.poly([p - x * 2 * (p - a - (b - a) * ((p - a).dot(b - a) / (b - a).dot(b - a))).dot(x) for p in pts], "ISO_SYMBOL", close=False)
        self.sym("sym", [a - x * 2.8, b - x * 2.8, b + x * 2.8, a + x * 2.8])

    def s_box(self, g, it, c, u, x):
        """Any other in-line component: strainer, flow meter, coupling. Its label says what it is."""
        a, b = self.P(g, it["s"][0]), self.P(g, it["s"][1])
        q = [a - x * 2.6, b - x * 2.6, b + x * 2.6, a + x * 2.6]
        self.poly(q, "ISO_SYMBOL")
        self.line(q[0], q[2], "ISO_SYMBOL", LW_THIN)
        self.sym("sym", q)

    def s_orifice(self, g, it, c, u, x):
        self.plate(c, u, x, 0.7, 3.8)
        self.line(c + x * 3.8, c + x * 6, "ISO_SYMBOL")

    def s_cap(self, g, it, c, u, x):
        s = 1 if it["at"] > g["L"] / 2 else -1
        self.msp.add_ellipse(tuple(c), tuple(x * 2.0), 0.7, dxfattribs={"layer": "ISO_SYMBOL"},
                             start_param=math.pi if s * (x[0] * u[1] - x[1] * u[0]) < 0 else 0,
                             end_param=2 * math.pi if s * (x[0] * u[1] - x[1] * u[0]) < 0 else math.pi)
        self.line(c - x * 2, c + x * 2, "ISO_SYMBOL")
        self.sym("sym", box_poly(c, 4, 4))

    def s_support(self, g, it, c, u, x):
        """Guide: a short bar on each side of the pipe; anchor: a cross; rest: a shoe under the pipe."""
        k = it.get("kind", "guide")
        if k == "anchor":
            for s in (1, -1):
                self.line(c - unit(u + x * s) * 2.6, c + unit(u + x * s) * 2.6, "ISO_SYMBOL")
            self.sym("sym", box_poly(c, 4, 4))
            return
        sides = (1, -1) if k == "guide" else (-1,)
        for s in sides:
            m = c + x * 1.9 * s
            self.line(m - u * 2.6, m + u * 2.6, "ISO_SYMBOL")
            self.sym("sym", seg_poly(m - u * 2.6, m + u * 2.6, 0.3))
        if k == "rest":
            m = c - x * 3.1
            self.line(m - u * 3.4, m + u * 3.4, "ISO_SYMBOL", 50)

    def s_olet(self, g, it, c, u, x):
        """Branch boss with a dashed stub of the other line."""
        d = V(*GO[it.get("go", "U")])
        b = unit(sum(d[n] * self.iso.ax[n] for n in range(3)))
        q = [c - u * 1.9 + b * .4, c + u * 1.9 + b * .4, c + u * .9 + b * 3, c - u * .9 + b * 3]
        self.poly(q, "ISO_SYMBOL")
        self.sym("sym", q)
        tip = c + b * 13
        self.line(c + b * 3, tip, "ISO_PIPE", LW_SYM, "DASHED")
        self.paper.add("sym", "pipe", seg_poly(c + b * 3, tip, 0.4))
        self.squiggle(tip, b, u)
        it["tip"], it["p"] = tip, c

    def s_weld(self, g, it, c, u, x):
        pass

    def s_mark(self, g, it, c, u, x):
        pass

    def squiggle(self, c, u, x):
        """Break mark at the end of a pipe that continues elsewhere."""
        x = unit(x - u * x.dot(u))
        pts = [c + x * 2.6 * (1 - 2 * t) + u * 0.9 * math.sin(2 * math.pi * t) for t in np.linspace(0, 1, 15)]
        self.poly(pts, "ISO_SYMBOL", close=False, lw=LW_BOX)
        self.sym("sym", box_poly(c, 5.5, 5.5))

    def draw_ends(self):
        for n, e in self.iso.ends.items():
            g, s = self.iso.at[n][0]
            u = g["u"] if s else -g["u"]
            p = self.pos[n]
            if e.get("type", "cont") == "cont":
                self.line(p, p + u * 7, "ISO_PIPE", LW_SYM, "DASHED")
                self.paper.add("sym", "pipe", seg_poly(p, p + u * 7, 0.4))
                self.squiggle(p + u * 8, u, self.cross(g))
            elif e["type"] == "cap":
                self.s_cap(g, {"at": g["L"] * s}, p, g["u"], self.cross(g))

    def flow(self):
        """One solid arrow on the longest free pipe stretch of every leg long enough."""
        for g in self.iso.legs:
            f = g["g"].get("flow")
            if not f:
                continue
            busy = [0.0] + [t for it in g["items"] for t in it["s"]] + [g["L"]]
            a, b = max(zip(busy, busy[1:]), key=lambda q: np.interp(q[1], *g["map"]) - np.interp(q[0], *g["map"]))
            pa, pb = self.P(g, a), self.P(g, b)
            if np.linalg.norm(pb - pa) < 16:
                continue
            u = g["u"] * f
            c = pa + (pb - pa) * 0.68
            self.arrow(c + u * 2, u, "ISO_SYMBOL", 4.0, 1.15)
            self.sym("sym", [c + u * 2, c - u * 2 + V(-u[1], u[0]) * 1.2, c - u * 2 - V(-u[1], u[0]) * 1.2])

    # -- dimensions
    def dim_shapes(self, g, stops, e, off):
        """Shapes of one chain: extension lines, dimension lines, values (skewed into the pipe's plane)."""
        u = g["u"]
        q = [self.P(g, s) for s in stops]
        shapes, draw = [], []
        for p in q:
            shapes.append(("ext", seg_poly(p + e * 5.5, p + e * (off + 1.5), 0.15)))
        for a, b, pa, pb in zip(stops, stops[1:], q, q[1:]):
            txt = self.dim_text(g, a, b)
            A, B = pa + e * off, pb + e * off
            m = (A + B) / 2
            r = u if (u[0] > 1e-6 or (abs(u[0]) <= 1e-6 and u[1] > 0)) else -u
            n = V(-r[1], r[0])
            up = e if e.dot(n) > 0 else -e
            w, h = tw(txt, H_DIM), H_DIM
            obl = math.degrees(math.atan2(up.dot(r), up.dot(n)))
            t = np.array([m + r * sx * (w / 2 + .5) + up * sy * (h / 2 + .4) / max(up.dot(n), .5)
                          for sx, sy in ((-1, -1), (1, -1), (1, 1), (-1, 1))])
            shapes.append(("text", t))
            half = w / 2 + GAP
            shapes += [("dim", seg_poly(A, m - u * half, 0.3)), ("dim", seg_poly(m + u * half, B, 0.3))]
            draw.append((pa, pb, A, B, m, r, obl, half, txt))
        return shapes, draw

    @staticmethod
    def dim_text(g, a, b):
        near = any(abs(t - s) < 1 for it in g["items"] if it.get("approx") for t in (*it["s"], it["at"]) for s in (a, b) if 0 < s < g["L"])
        return ("~" if g["g"].get("approx") or near else "") + f"{b - a:.0f}"

    def dim_dirs(self, g):
        out = []
        for k in range(3):
            if k in g["axes"] and len(g["axes"]) == 1:
                continue
            a = self.iso.ax[k]
            if abs(a.dot(g["u"])) > 0.95:
                continue
            out += [(a, k), (-a, k)]
        return out

    def dimensions(self):
        chains = []
        for g in self.iso.legs:
            if g["g"].get("dim") is False:
                continue
            chains.append({"g": g, "in": g["stops"], "all": [0.0, g["L"]] if len(g["stops"]) > 2 else None})
        placed = {}

        def best(c, own):
            g, top = c["g"], None
            mid = (self.P(g, 0) + self.P(g, g["L"])) / 2
            for e, k in self.dim_dirs(g):
                for off in (DIM_FIRST, 14.0, 17.5, 21.0, 25.0, 30.0):
                    sh, dr = self.dim_shapes(g, c["in"], e, off)
                    if c["all"]:
                        s2, d2 = self.dim_shapes(g, c["all"], e, off + DIM_STEP)
                        sh, dr = sh + s2, dr + d2
                    base = off * 1.5 + (0 if e.dot(mid - self.centre) > 0 else 14)
                    if top is None or base < top[0]:
                        v = base + self.paper.cost(sh, {own, f"leg{g['i']}"}, 1e18 if top is None else top[0])
                        if top is None or v < top[0]:
                            top = (v, sh, dr, e, off)
            return top
        for _ in range(3):
            for i, c in sorted(enumerate(chains), key=lambda t: t[1]["g"]["map"][1][-1]):
                own = f"dim{i}"
                self.paper.drop(own)
                placed[i] = best(c, own)
                for kind, p in placed[i][1]:
                    self.paper.add(own, kind, p)
        for _, _, dr, e, _ in placed.values():
            for d in dr:
                self.draw_dim(e, *d)

    def draw_dim(self, e, pa, pb, A, B, m, r, obl, half, txt):
        """A real DIMENSION entity whose picture is ours: oblique extension lines, value set in the line."""
        ang = math.degrees(math.atan2(r[1], r[0]))
        dim = self.msp.add_linear_dim(base=tuple(A), p1=tuple(pa), p2=tuple(pb), angle=ang, text=txt, dimstyle="EZDXF",
                                      override={"dimtxsty": "ISO", "dimtxt": H_DIM, "dimasz": ARROW, "dimtad": 0},
                                      dxfattribs={"layer": "ISO_DIM"})
        dim.render()
        ent = dim.dimension
        ent.dxf.oblique_angle = math.degrees(math.atan2(e[1], e[0]))
        ent.dxf.text_midpoint = (*m, 0)
        b = self.doc.blocks[ent.dxf.geometry]
        b.delete_all_entities()
        u = unit(B - A)
        for p, q in ((pa, A), (pb, B)):
            self.line(p + e * 5.5, q + e * 1.5, "ISO_DIM", to=b)
        self.line(A, m - u * half, "ISO_DIM", to=b)
        self.line(m + u * half, B, "ISO_DIM", to=b)
        self.arrow(A, -u, "ISO_DIM", to=b)
        self.arrow(B, u, "ISO_DIM", to=b)
        self.text(m, txt, H_DIM, "ISO_TEXT", ang, obl, to=b)

    # -- labels
    def label(self, p, lines, box=False, h=H_TXT, pr=5, near=False, tip=1.0, free=None):
        """Queue a leader label. lines: list of rows; a row is a string or [(text, boxed), ...]."""
        self.labels.append({"p": np.asarray(p, float), "rows": [r if isinstance(r, list) else [(r, box)] for r in lines],
                            "h": h, "pr": pr, "near": near, "tip": tip, "free": free})

    def size(self, lb):
        h = lb["h"]
        ws = [sum(tw(t, h) + (2.0 if bx else 0) for t, bx in r) + 1.2 * (len(r) - 1) for r in lb["rows"]]
        step = h * 1.65
        any_box = any(bx for r in lb["rows"] for _, bx in r)
        return max(ws), step * (len(ws) - 1) + h + (1.8 if any_box else 0.4), step

    def candidates(self, lb):
        w, hh, _ = self.size(lb)
        dists = (2.2, 3.2, 4.2) if lb["near"] else (8, 11, 15, 20, 26, 33, 42, 54)
        for d in dists:
            for a in range(0, 360, 15):
                v = V(math.cos(math.radians(a)), math.sin(math.radians(a)))
                q = lb["p"] + v * d                        # leader end, on the box edge
                if lb["near"]:
                    c = q + V(v[0] * w / 2, v[1] * hh / 2)
                elif abs(v[0]) < 0.3 and len(lb["rows"]) == 1:
                    c = q + V(0, math.copysign(hh / 2, v[1]))
                else:
                    c = q + V(math.copysign(w / 2 + .6, v[0]), 0)
                yield d, a, q, c, w, hh

    def lab_shapes(self, lb, q, c, w, hh):
        sh = [("text", box_poly(c, w + 0.8, hh + 0.6))]
        if not lb["near"]:
            v = unit(q - lb["p"])
            sh.append(("lead", seg_poly(lb["p"] + v * 2.4, q, 0.2)))
        return sh

    def place_labels(self):
        order = sorted(range(len(self.labels)), key=lambda i: -self.labels[i]["pr"])
        for rnd in range(6):
            moved = False
            for i in order:
                lb, own = self.labels[i], f"lab{i}"
                self.paper.drop(own)
                top = None
                for d, a, q, c, w, hh in self.candidates(lb):
                    base = d * 2.2 + (0 if a % 90 else 1.5)
                    if top is not None and base >= top[0]:
                        continue
                    sh = self.lab_shapes(lb, q, c, w, hh)
                    v = base + self.paper.cost(sh, (), 1e18 if top is None else top[0])
                    if top is None or v < top[0]:
                        top = (v, q, c, w, hh, sh)
                if lb["near"] and top[0] > 100:
                    lb["near"], lb["tip"], moved = False, 0.8, True
                    continue
                if lb.get("at") is None or np.linalg.norm(lb["at"][1] - top[2]) > 0.1:
                    moved = True
                lb["at"] = top[1:5]
                lb["cost"] = top[0]
                for kind, p in top[5]:
                    self.paper.add(own, kind, p)
            if not moved:
                break
        for lb in self.labels:
            self.draw_label(lb)

    def draw_label(self, lb):
        q, c, w, hh = lb["at"]
        h, (_, _, step) = lb["h"], self.size(lb)
        if not lb["near"]:
            v = unit(q - lb["p"])
            start = lb["p"] + v * lb["tip"]
            self.line(start, q, "ISO_LABEL")
            self.arrow(start, -v, "ISO_LABEL", 2.0, 0.36)
        y = c[1] + step * (len(lb["rows"]) - 1) / 2
        right = q[0] > c[0] + 0.1
        for r in lb["rows"]:
            rw = sum(tw(t, h) + (2.0 if bx else 0) for t, bx in r) + 1.2 * (len(r) - 1)
            x = c[0] + w / 2 - rw if right else c[0] - w / 2
            if lb["near"] or len(lb["rows"]) == 1:
                x = c[0] - rw / 2
            for t, bx in r:
                cw = tw(t, h) + (2.0 if bx else 0)
                self.text(V(x + cw / 2, y), t, h)
                if bx:
                    self.poly(box_poly(V(x + cw / 2, y), cw, h + 1.8), "ISO_LABEL", lw=LW_BOX)
                x += cw + 1.2
            y -= step

    def along(self, g, a, b, txt, h=H_SMALL + .3, pr=3):
        """Text along a pipe stretch, in the plane of the pipe; falls back to a leader label if it has no room."""
        pa, pb = self.P(g, a), self.P(g, b)
        u = g["u"]
        r = u if (u[0] > 1e-6 or (abs(u[0]) <= 1e-6 and u[1] > 0)) else -u
        n, w = V(-r[1], r[0]), tw(txt, h)
        top = None
        for k in range(3):
            e0 = self.iso.ax[k]
            if abs(e0.dot(u)) > 0.95 or k in g["axes"]:
                continue
            up = e0 if e0.dot(n) > 0 else -e0
            for s in (1, -1):
                for t in np.linspace(0.1, 0.9, 17):
                    m = pa + (pb - pa) * t
                    if min(np.linalg.norm(m - pa), np.linalg.norm(m - pb)) < w / 2 + 1:
                        continue
                    m = m + up * s * (h / 2 + 1.7) / up.dot(n)
                    q = np.array([m + r * sx * (w / 2 + 1.0) + up * sy * (h / 2 + .3) / up.dot(n)
                                  for sx, sy in ((-1, -1), (1, -1), (1, 1), (-1, 1))])
                    v = self.paper.cost([("text", q)]) + abs(t - .5) * 10 + (0 if s > 0 else 2)
                    if top is None or v < top[0]:
                        top = (v, m, up, q)
        if top is None or top[0] >= 200:
            spot = max((pa + (pb - pa) * t for t in np.linspace(.15, .85, 15)),
                       key=lambda q: -self.paper.cost([("text", box_poly(q, 3, 3))], (f"leg{g['i']}",)) - np.linalg.norm(q - (pa + pb) / 2))
            self.label(spot, [txt], h=h, pr=pr)
            return
        _, m, up, q = top
        self.paper.add("along", "text", q)
        self.text(m, txt, h, "ISO_TEXT", math.degrees(math.atan2(r[1], r[0])), math.degrees(math.atan2(up.dot(r), up.dot(n))))

    def north(self):
        x0, _, _, y1 = self.area
        o = V(x0 + 24, y1 - 22)
        names = {"x": "E", "y": "N", "z": "UP", **self.iso.d.get("axes", {})}
        for a, k in zip(self.iso.ax, "xyz"):
            self.line(o, o + a * 11, "ISO_LABEL")
            self.arrow(o + a * 11, a, "ISO_LABEL", 3, .7)
            t = o + a * 14.5 + V(0, 0 if k != "z" else .5)
            self.text(t, names[k], H_TXT)
            self.paper.add("north", "text", box_poly(t, tw(names[k], H_TXT) + 1, 4))
            self.paper.add("north", "sym", seg_poly(o, o + a * 12, .8))

    def notes(self):
        d, w = self.iso.d, self.iso.words
        out = list(d.get("notes", []))
        if d.get("legend", True):
            out.append(w["legend"])
            if d.get("materials") and any(x.get("pos") is not None or x.get("joint") for g in d["legs"] for x in g.get("items", [])):
                out[-1] += " " + w["pos"]
        if any(x.get("approx") for g in d["legs"] for x in (g, *g.get("items", []))):
            out.append(w["approx"])
        ask = [w["sum"].format(" + ".join(f"{v:g}" for v in g["read"]), sum(g["read"]), g["read_total"]) for g in d["legs"]
               if g.get("read") and g.get("read_total") and abs(sum(g["read"]) - g["read_total"]) > 2]
        rows, width = [], self._size[0] - 40
        for s in [w["unsure"] + s for s in ask + d.get("unsure", [])] + out:
            row = ""
            for word in s.split():
                if row and tw(row + " " + word, H_TXT) > width:
                    rows.append(row)
                    row = "   "
                row += (" " if row else "") + word
            rows.append(row)
        return rows

    def frame(self):
        W, H = self._size
        self.msp.add_lwpolyline([(10, 10), (W - 10, 10), (W - 10, H - 10), (10, H - 10)], close=True,
                                dxfattribs={"layer": "ISO_FRAME", "lineweight": 50})
        t = self.iso.d.get("title")
        if t:
            w = tw(t, 4)
            c = V(W - 16 - w / 2, H - 17)
            self.text(c, t, 4)
            self.paper.add("title", "text", box_poly(c, w + 2, 6))
        for k, s in enumerate(reversed(self.notes())):
            c = V(16 + tw(s, H_TXT) / 2, 16 + 4.4 * k)
            self.text(c, s, H_TXT)
            self.paper.add("title", "text", box_poly(c, tw(s, H_TXT) + 1, 3.6))

    # -- information carried by the labels
    def annotate(self):
        iso, n = self.iso, 0
        for g in iso.legs:
            # numbered pipe pieces with their cut length, right on the pipe
            for pc in g["g"].get("pieces", []):
                self.along(g, pc["a"], pc["b"], f"<{pc['no']}> L={pc['cut']}" if pc.get("cut") else f"<{pc['no']}>")
            if g["g"].get("text"):
                self.along(g, 0, g["L"], g["g"]["text"], H_TXT)
            for it in g["items"]:
                p = it.get("p", self.P(g, it["at"]))
                if it["type"] == "flange":
                    p = self.P(g, it["s"][1 if it.get("face", "b") == "b" else 0])
                rows = []
                if it.get("joint"):
                    rows.append([(str(t), i == 0) for i, t in enumerate(it["joint"])])
                elif it.get("pos") is not None:
                    rows.append([(str(v), True) for v in (it["pos"] if isinstance(it["pos"], list) else [it["pos"]])])
                rows += [[(s, False)] for s in it.get("text", [])]
                if rows:
                    self.label(p, rows, pr=8 if len(rows) > 1 else 5, tip=1.2)
                if it.get("tip") is not None and it.get("branch"):
                    self.label(it["tip"], it["branch"], pr=9, tip=2.0)
        for node, e in iso.d.get("nodes", {}).items():
            row = ([(str(e["pos"]), True)] if e.get("pos") is not None else []) + ([(e["text"], False)] if e.get("text") else [])
            if row:
                self.label(self.pos[node], [row], tip=0.6)
        for node, e in iso.ends.items():
            if e.get("text"):
                self.label(self.pos[node], e["text"], pr=9, tip=0.8)
        no = iso.d.get("weld_from", 1)
        pre = iso.d.get("weld_prefix", iso.words["weld"])
        names = list(iso.d.get("weld_names", []))
        self.weld_list = []
        for c, g, s in self.weld_order():
            t = names.pop(0) if names else f"{pre}{no}"
            rough = g["g"].get("approx") or any(s is not None and min(abs(s - q) for q in it["s"]) < 2 for it in g["items"] if it.get("approx"))
            self.weld_list.append((t, g["a"], g["b"], s if s is None else ("~" if rough else "") + str(math.floor(s + .5))))
            no += 1
            if iso.d.get("weld_numbers", True):
                self.label(c, [t], h=H_SMALL, pr=1, near=True)
        self.n_welds = no - iso.d.get("weld_from", 1)

    def weld_order(self):
        """Weld dots along the route, walking from the start of the line."""
        out = []
        for g, n in self.iso.route():
            mine = [(c, s) for c, h, s in self.weld_dots if h is g]
            out += [(c, g, s) for c, s in sorted(mine, key=lambda t: np.linalg.norm(t[0] - self.pos[n]))]
        return out

    def draw_welds(self):
        for g in self.iso.legs:
            for w in g["g"].get("welds", []):
                if any(h is g and s is not None and abs(s - w) < 2 for _, h, s in self.weld_dots):
                    continue                                          # a butt weld valve has drawn it already
                self.weld_at(self.P(g, w), g, w)

    def check(self):
        """Independent count on the finished sheet: values and labels touching anything they must not."""
        it, bad = self.paper.items, []
        for i, (o, k, p, lo, hi) in enumerate(it):
            if k != "text":
                continue
            x0, y0, x1, y1 = self.area
            if lo[0] < x0 - 3 or lo[1] < y0 - 3 or hi[0] > x1 + 3 or hi[1] > y1 + 3:
                bad.append((o, "sheet edge"))
            for j, (o2, k2, q, lo2, hi2) in enumerate(it):
                if i == j or (k2 == "text" and j < i) or (o == o2 and k2 != "text") or k2 == "ext" and o2 == o:
                    continue
                if lo[0] < hi2[0] and hi[0] > lo2[0] and lo[1] < hi2[1] and hi[1] > lo2[1] and meet(p, q):
                    bad.append((o, k, o2, k2))
        return bad

    def build(self, out):
        self.frame()
        self.north()
        self.place()
        self.draw_pipe()
        self.draw_welds()
        self.draw_ends()
        self.flow()
        self.dimensions()
        self.annotate()
        self.place_labels()
        self.doc.header["$LWDISPLAY"] = 1
        self.doc.saveas(out + ".dxf")
        self.render(out)
        return self.check()

    def render(self, out):
        import matplotlib
        matplotlib.use("Agg")
        import matplotlib.pyplot as plt
        from ezdxf.addons.drawing import Frontend, RenderContext
        from ezdxf.addons.drawing.config import BackgroundPolicy, ColorPolicy, Configuration, LineweightPolicy
        from ezdxf.addons.drawing.matplotlib import MatplotlibBackend
        W, H = self._size
        fig = plt.figure(figsize=(W / 25.4, H / 25.4))
        ax = fig.add_axes([0, 0, 1, 1])
        cfg = Configuration(background_policy=BackgroundPolicy.WHITE, color_policy=ColorPolicy.BLACK,
                            lineweight_policy=LineweightPolicy.ABSOLUTE,
                            lineweight_scaling=72 / 25.4, min_lineweight=0.2)     # the backend wants points, DXF has mm
        Frontend(RenderContext(self.doc), MatplotlibBackend(ax), config=cfg).draw_layout(self.msp)
        fig.set_size_inches(W / 25.4, H / 25.4)                # the backend resizes the figure: back to 1:1
        ax.set_position([0, 0, 1, 1])
        ax.set_aspect("auto")
        ax.set_xlim(0, W)
        ax.set_ylim(0, H)
        ax.set_axis_off()
        fig.savefig(out + ".pdf", metadata={"Creator": None, "Producer": None, "CreationDate": None})
        fig.savefig(out + ".png", dpi=150)
        plt.close(fig)


def load(src):
    with open(src, encoding="utf-8-sig") as f:
        return json.load(f)


def draw(data, out):
    """Draw one sheet to out.dxf/.pdf/.png; returns a short report."""
    iso = Iso(data)
    sh = Sheet(iso, tuple(data.get("sheet", (420, 297))))
    bad = sh.build(out)
    return {"legs": len(iso.legs), "labels": len(sh.labels), "welds": sh.n_welds, "crossing": iso.crossed,
            "touching": bad, "crowded": sum(1 for lb in sh.labels if lb["cost"] > 250), "weld_list": sh.weld_list}


def main():
    ap = argparse.ArgumentParser(description="Draw a piping isometric from iso.json")
    ap.add_argument("src")
    ap.add_argument("-o", "--out", default="out")
    a = ap.parse_args()
    os.makedirs(a.out, exist_ok=True)
    out = os.path.join(a.out, os.path.splitext(os.path.basename(a.src))[0])
    r = draw(load(a.src), out)
    print(f"{out}.dxf/.pdf/.png: {r['legs']} legs, {r['labels']} labels, {r['welds']} welds, crossing pipes: {r['crossing']}, "
          f"texts touching something: {len(r['touching'])}, crowded labels: {r['crowded']}")


if __name__ == "__main__":
    main()
