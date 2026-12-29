"""Loose piping parts -> the legs, nodes and ends of iso.json. Used by from_step.py and from_pcf.py.

A part is a dict: type, p and q (its two ends), and by type
  elbow: c, the corner;  tee: c and b, the branch end;  olet: c on the run and b;
  support, mark: only c;  reducer: bore_p, bore_q.
Optional: text (label rows), pos, kind, ends, face ("p"/"q", joint face of a flange), dn, name.
"""
import math

import numpy as np

INLINE = ("valve", "reducer", "flange", "orifice", "bellows", "box", "cap")


def unit(v):
    n = np.linalg.norm(v)
    return v / n if n > 1e-9 else v * 0


def build(parts, tol=1.0, lang="en", start=None, ends_info=()):
    """Returns (iso.json dict, list of warnings)."""
    warn, verts = [], []
    parts = [{k: (np.array(v, float) if k in "pqcb" and v is not None else v) for k, v in p.items()} for p in parts]

    def vid(p):
        for i, v in enumerate(verts):
            if np.linalg.norm(v - p) <= tol:
                return i
        verts.append(p)
        return len(verts) - 1

    segs, points = [], []
    for p in parts:
        t = p["type"]
        if t == "elbow":
            segs += [[vid(p["p"]), vid(p["c"]), p, "elbow"], [vid(p["c"]), vid(p["q"]), p, "elbow"]]
        elif t == "tee":
            segs += [[vid(p["p"]), vid(p["c"]), p, "tee"], [vid(p["c"]), vid(p["q"]), p, "tee"], [vid(p["c"]), vid(p["b"]), p, "tee"]]
        elif t in ("support", "mark", "olet"):
            points.append(p)
        elif np.linalg.norm(p["q"] - p["p"]) <= tol:
            continue                                                  # a gasket: its joint is the vertex
        else:
            segs.append([vid(p["p"]), vid(p["q"]), p, "body"])
    segs = [s for s in segs if s[0] != s[1]]

    def nearest(c, only=None):
        best = None
        for s in segs:
            if only and s[2]["type"] not in only:
                continue
            a, b = verts[s[0]], verts[s[1]]
            t = float(np.clip((c - a).dot(b - a) / (b - a).dot(b - a), 0, 1))
            d = float(np.linalg.norm(a + (b - a) * t - c))
            if best is None or d < best[0]:
                best = (d, s, t)
        return best

    # a boss splits the run it sits on; its branch becomes a leg if that pipe is in the data
    olets = {}
    for p in [x for x in points if x["type"] == "olet"]:
        hit = nearest(p["c"])
        if hit is None:
            continue
        d, s, t = hit
        a, b = s[0], s[1]
        q = verts[a] + (verts[b] - verts[a]) * t
        n = vid(q)
        if n not in (a, b):
            s[1] = n
            segs.append([n, b, s[2], s[3]])
        m = vid(p["b"])
        if m != n:
            if any(m in x[:2] for x in segs):
                segs.append([n, m, p, "olet"])
                olets[n] = p
            else:
                p["alone"] = True
    points = [p for p in points if p["type"] != "olet" or p.get("alone")]
    if not segs:
        raise SystemExit("no pipe parts found")

    at = {}
    for s in segs:
        at.setdefault(s[0], []).append(s)
        at.setdefault(s[1], []).append(s)

    def other(s, n):
        return s[1] if s[0] == n else s[0]

    # walk the pipe. An eccentric reducer steps sideways: everything after it is moved back onto one
    # straight axis, so that lengths stay true and no short crooked piece appears
    pos, order, groups = {}, [], 0
    tips = [n for n in at if len(at[n]) == 1] or list(at)
    if start is not None:
        tips.sort(key=lambda n: np.linalg.norm(verts[n] - np.array(start, float)))
    for root in tips + list(at):
        if root in pos:
            continue
        groups += 1
        pos[root], todo = verts[root].copy(), [root]
        while todo:
            n = todo.pop()
            for s in at[n]:
                if any(s is x for x in order):
                    continue
                m = other(s, n)
                v = verts[m] - verts[n]
                if s[2]["type"] == "reducer":
                    for x in at[n] + at[m]:
                        w = unit(verts[x[1]] - verts[x[0]])
                        if x[2] is not s[2] and abs(w.dot(unit(v))) > .8:
                            side = v - w * v.dot(w)
                            if np.linalg.norm(side) > .5:
                                s[2]["offset"] = float(np.linalg.norm(side))
                            v = w * v.dot(w)
                            break
                order.append(s)
                if m not in pos:
                    pos[m] = pos[n] + v
                    todo.append(m)
                elif np.linalg.norm(pos[m] - pos[n] - v) > max(tol, 2):
                    warn.append(f"loop does not close by {np.linalg.norm(pos[m] - pos[n] - v):.0f} mm")
    if groups > 1:
        warn.append(f"{groups} separate pieces of pipe: something between them was not recognised")

    def node(n):
        if len(at[n]) != 2:
            return True
        a, b = (unit(pos[other(s, n)] - pos[n]) for s in at[n])
        return a.dot(b) > -math.cos(math.radians(1.5))

    legs, used, names = [], [], {}

    def name(n):
        return names.setdefault(n, f"N{len(names) + 1}")

    nodes = {n for n in pos if node(n)}

    def extend(s, n):
        """Straight on from part s through its end n, up to the next corner, tee or free end."""
        first, ids, path = s, [], [n]
        while n not in nodes:
            s = next(x for x in at[n] if x is not s)
            if s is first:
                break
            n = other(s, n)
            ids.append(s)
            path.append(n)
        return ids, path

    for s0 in order:                                                  # legs in walking order
        if any(s0 is x for x in used):
            continue
        i1, p1 = extend(s0, s0[1])
        i0, p0 = extend(s0, s0[0])
        ids, path = i0[::-1] + [s0] + i1, p0[::-1] + p1
        if list(pos).index(path[0]) > list(pos).index(path[-1]):
            ids, path = ids[::-1], path[::-1]
        used += ids
        legs.append((ids, path))
    legs.sort(key=lambda g: min(next(i for i, x in enumerate(order) if x is s) for s in g[0]))

    out, info, no = [], {}, 0
    for ids, path in legs:
        o = pos[path[0]]
        u = unit(pos[path[-1]] - o)
        st = [float((pos[n] - o).dot(u)) for n in path]
        g = {"from": name(path[0]), "to": name(path[-1]), "items": [], "welds": [], "pieces": [], "bare": []}
        dn = [s[2]["dn"] for s in ids if s[2].get("dn")]
        if dn:
            g["dn"] = max(set(dn), key=dn.count)
        done = []
        for s, a, b, na in zip(ids, st, st[1:], path):
            p = s[2]
            if any(p is x for x in done):
                continue
            same = [(x, y) for q, x, y in zip(ids, st, st[1:]) if q[2] is p]      # a pipe split by a boss is one piece
            b = max(y for _, y in same)
            done.append(p)
            fwd = s[0] == na
            if p["type"] == "pipe":
                no += 1
                g["pieces"].append({"no": no, "a": round(a, 1), "b": round(b, 1), "cut": round(b - a)})
            elif p["type"] in INLINE:
                it = {"type": p["type"], "at": round((a + b) / 2, 1), "len": round(b - a, 1)}
                it.update({k: p[k] for k in ("kind", "ends", "text", "pos", "neck", "drive", "ecc") if p.get(k) is not None})
                if p["type"] == "flange":
                    f = p.get("face") or flange_face(p, s, at)
                    it["face"] = "b" if (f == "q") == fwd else "a"
                if p["type"] == "reducer":
                    it["big"] = "a" if (p.get("bore_p", 1) >= p.get("bore_q", 0)) == fwd else "b"
                    if p.get("offset"):
                        it["text"] = it.get("text", []) + [("offset " if lang == "en" else "смещение ") + f"{p['offset']:.0f}"]
                g["items"].append(it)
        # welds: where two parts meet, unless it is a flanged joint; elbows bring their own dots
        for i in range(1, len(path) - 1):
            l, r = ids[i - 1], ids[i]
            if l[2] is r[2]:
                continue
            if l[3] == r[3] == "elbow":
                g["bare"].append(name(path[-1]))
            elif "elbow" not in (l[3], r[3]) and welded(l, path[i]) and welded(r, path[i]):
                g["welds"].append(round(st[i], 1))
            elif "elbow" in (l[3], r[3]) and not (welded(l, path[i]) and welded(r, path[i])):
                g["bare"].append(name(path[0] if l[3] == "elbow" else path[-1]))
        if len(path) == 2 and ids[0][3] == "elbow":                   # an elbow with nothing after it
            g["bare"] += [name(n) for n in path if len(at[n]) > 1]
        g["items"].sort(key=lambda i: i["at"])
        out.append({k: v for k, v in g.items() if v != []})

    def leg_of(seg):
        k = next(i for i, (ids, _) in enumerate(legs) if any(seg is x for x in ids))
        ids, path = legs[k]
        o, u = pos[path[0]], unit(pos[path[-1]] - pos[path[0]])
        return out[k], o, u

    for p in points:
        d, s, t = nearest(p["c"])
        lim = 1.5 * (p.get("dn") or s[2].get("dn") or 300) + 150
        if d > lim:
            warn.append(f"{p['type']} {p.get('name', '')} is {d:.0f} mm away from the pipe: left out")
            continue
        g, o, u = leg_of(s)
        at_ = float((pos[s[0]] + (pos[s[1]] - pos[s[0]]) * t - o).dot(u))
        it = {"type": p["type"], "at": round(at_, 1), **{k: p[k] for k in ("kind", "text", "pos") if p.get(k) is not None}}
        if p["type"] == "olet":
            v = p["b"] - p["c"]
            k = int(np.argmax(np.abs(v)))
            it["go"] = ("EW", "NS", "UD")[k][int(v[k] < 0)]
        g.setdefault("items", []).append(it)
        g["items"].sort(key=lambda i: i["at"])

    for s in segs:                                                    # part numbers of elbows and tees
        p, corner = s[2], s[2].get("c")
        if s[3] in ("elbow", "tee") and (p.get("pos") is not None or p.get("text")):
            n = name(vid(corner))
            info[n] = {k: v for k, v in (("pos", p.get("pos")), ("text", " ".join(p.get("text") or []))) if v}
    ends = {}
    for n in pos:
        if len(at[n]) == 1:
            xyz = [f"{a} {v:.0f}" for a, v in zip("ENU" if lang == "en" else "XYZ", verts[n])]
            e = next((e for e in ends_info if np.linalg.norm(np.array(e["c"], float) - verts[n]) <= max(tol, 5)), None)
            ends[name(n)] = {"type": e["type"] if e else "open", "text": (e["text"] if e else []) + xyz}
    doc = {"lang": lang, "start": name(next(iter(pos))),
           "points": {name(n): [round(float(v), 3) for v in pos[n]] for n in pos if n in names}, "legs": out, "ends": ends, "nodes": info}
    return doc, sorted(set(warn))


def welded(s, n):
    """Is this end of the part a welding end?"""
    p = s[2]
    e = (p.get("ends") or "bw") if p["type"] in ("valve", "box", "bellows") else p.get("ends", "bw")
    if p["type"] == "flange":
        f = p.get("face")
        return f is None or n != (s[1] if f == "q" else s[0])
    return e != "flanged" and p["type"] != "orifice"


def flange_face(p, s, at):
    """The joint face looks at another flange, a flanged part or nothing; the other end is welded."""
    def score(n):
        o = [x[2] for x in at[n] if x is not s]
        return 1 if not o else (2 if o[0]["type"] in ("flange", "valve", "orifice", "box", "bellows") else 0)
    p["face"] = "q" if score(s[1]) >= score(s[0]) else "p"
    return p["face"]
