"""Overlap check of a finished DXF, whoever drew it: lettering over lettering and lines through lettering.

It reads the file back and knows nothing of the placement engine, so old and new sheets are measured alike.
usage: python iso_check.py sheet.dxf [...]   (exit code 1 if anything overlaps)
"""
import math
import sys

import ezdxf
import numpy as np
from ezdxf import disassemble
from ezdxf.fonts import fonts
from ezdxf.tools.text import plain_text

SKIP = {"ISO_FRAME"}
_f = {}


def width(doc, style, text, h):
    st = doc.styles.get(style) if style in doc.styles else None
    name = (st.dxf.font if st else "") or "isocpeur.ttf"
    key = (name, round(h, 3))
    if key not in _f:
        _f[key] = fonts.make_font(name, h, (st.dxf.width if st else 1) or 1)
    return _f[key].text_width(text)


def flat(entities):
    for e in entities:
        t = e.dxftype()
        if e.dxf.get("layer") in SKIP and t in ("TEXT", "MTEXT", "INSERT", "LINE", "LWPOLYLINE"):
            continue
        if t in ("DIMENSION", "INSERT", "MULTILEADER", "LEADER"):
            yield from flat(e.virtual_entities())
        else:
            yield e


def box(c, u, v, w, h):
    """Letter box, a little inside the glyph limits, so that mere touching is not counted."""
    w, h = w * .94, h * .84
    return np.array([c + u * a * w / 2 + v * b * h / 2 for a, b in ((-1, -1), (1, -1), (1, 1), (-1, 1))])


def read(path):
    doc = ezdxf.readfile(path)
    texts, segs = [], []
    for e in flat(doc.modelspace()):
        t = e.dxftype()
        if t == "TEXT":
            s, h = plain_text(e.dxf.text), e.dxf.height
            if not s.strip():
                continue
            w, (al, p1, p2) = width(doc, e.dxf.style, s, h) * e.dxf.get("width", 1), e.get_placement()
            r, o = math.radians(e.dxf.rotation), math.radians(e.dxf.get("oblique", 0))
            u, n = np.array([math.cos(r), math.sin(r)]), np.array([-math.sin(r), math.cos(r)])
            v = n + u * math.tan(o)
            a = al.name
            dx = 0 if "CENTER" in a or a == "MIDDLE" else (-w / 2 if "RIGHT" in a else w / 2)
            dy = 0 if a.startswith("MIDDLE") else (-h / 2 if a.startswith("TOP") else h / 2)
            texts.append((s, box(np.array([p1.x, p1.y]) + u * dx + v * dy, u, v, w, h)))
        elif t == "MTEXT":
            s, h = e.plain_text(), e.dxf.char_height
            rows = [r for r in s.split("\n")]
            r = math.radians(e.get_rotation())
            u, n = np.array([math.cos(r), math.sin(r)]), np.array([-math.sin(r), math.cos(r)])
            ws = [width(doc, e.dxf.style, q, h) for q in rows]
            step = h * 5 / 3 * e.dxf.get("line_spacing_factor", 1)
            H, ap = step * (len(rows) - 1) + h, e.dxf.attachment_point - 1
            p = np.array([e.dxf.insert.x, e.dxf.insert.y]) + n * (-H / 2, 0, H / 2)[ap // 3]
            for i, (q, w) in enumerate(zip(rows, ws)):
                if q.strip():
                    texts.append((q, box(p + u * (w / 2, 0, -w / 2)[ap % 3] + n * (H / 2 - h / 2 - step * i), u, n, w, h)))
        elif t in ("LINE", "LWPOLYLINE", "POLYLINE", "CIRCLE", "ARC", "ELLIPSE", "SPLINE", "SOLID", "HATCH"):
            for prim in disassemble.to_primitives([e]):
                pts = [np.array([q.x, q.y]) for q in prim.vertices()]
                segs += list(zip(pts, pts[1:]))
    return texts, segs


def crosses(a, b, q):
    """Segment a-b goes through convex polygon q (Cyrus-Beck)."""
    t0, t1, d = 0.0, 1.0, b - a
    area = sum(p[0] * r[1] - p[1] * r[0] for p, r in zip(q, np.roll(q, -1, axis=0)))
    for p, r in zip(q, np.roll(q, -1, axis=0)):
        e = r - p
        n = np.array([e[1], -e[0]]) * (1 if area > 0 else -1)
        num, den = n.dot(p - a), n.dot(d)
        if abs(den) < 1e-12:
            if num < 0:
                return False
        elif den > 0:
            t1 = min(t1, num / den)
        else:
            t0 = max(t0, num / den)
        if t0 > t1:
            return False
    return True


def check(path):
    texts, segs = read(path)
    A, B = (np.array([s[k] for s in segs]) for k in (0, 1))
    lo, hi = np.minimum(A, B), np.maximum(A, B)
    pairs, struck = [], []
    for i, (s, q) in enumerate(texts):
        l, h = q.min(axis=0), q.max(axis=0)
        for s2, q2 in texts[i + 1:]:
            if np.all(l < q2.max(axis=0)) and np.all(h > q2.min(axis=0)):
                if any(crosses(a, b, q2) for a, b in zip(q, np.roll(q, -1, axis=0))) or crosses(q.mean(axis=0), q.mean(axis=0) + 1e-6, q2):
                    pairs.append((s, s2))
        for k in np.nonzero(np.all(lo < h, axis=1) & np.all(hi > l, axis=1))[0]:
            if crosses(A[k], B[k], q):
                struck.append((s, [round(float(x)) for x in q.mean(axis=0)]))
                break
    return len(texts), pairs, struck


if __name__ == "__main__":
    total = 0
    for f in sys.argv[1:]:
        n, pairs, struck = check(f)
        print(f"{f}: {n} texts, text over text {len(pairs)}, line through text {len(struck)}")
        total += len(pairs) + len(struck)
        for p in pairs:
            print("    text/text", p)
        for p in struck:
            print("    line/text", p)
    sys.exit(1 if total else 0)
