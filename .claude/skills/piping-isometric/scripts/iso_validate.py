"""Check iso.json before drawing: structure, sums of dimensions, elevations, closing loops, overlapping parts.

The point is to catch a misread digit. Give the check something to work with: `read` (every dimension as
read), `elev` and `xyz` at nodes, `cut` of pipe pieces.
usage: python iso_validate.py line.json      exit code 1 on errors
"""
import argparse
import math
import sys

import numpy as np

from iso_draw import GO, SYM_LEN, WORDS, Iso, direction, load

KINDS = {"valve": {"gate", "globe", "ball", "plug", "butterfly", "check", "needle", "3way"}, "support": {"guide", "anchor", "rest"}}


def distance(a, b, c, d):
    """Shortest distance between two segments in space."""
    u, v, w = b - a, d - c, a - c
    A, B, C, D, E = u.dot(u), u.dot(v), v.dot(v), u.dot(w), v.dot(w)
    n = A * C - B * B
    s = np.clip((B * E - C * D) / n, 0, 1) if n > 1e-9 * A * C else 0.0
    t = np.clip((B * s + E) / C, 0, 1)
    s = np.clip((B * t - D) / A, 0, 1)
    return float(np.linalg.norm(w + u * s - v * t))


def check(d, tol=2.0):
    err, warn = [], []
    legs = d.get("legs")
    if not legs:
        return ["no legs"], []
    if d.get("lang", "en") not in WORDS:
        err.append(f"lang must be one of {list(WORDS)}")
    known = set(d.get("points", {}))
    if not known:
        known.add(legs[0].get("from"))
    for i, g in enumerate(legs):
        w = f"leg {i + 1} ({g.get('from')}-{g.get('to')})"
        if not g.get("from") or not g.get("to"):
            err.append(f"{w}: needs from and to")
        elif g["from"] == g["to"]:
            err.append(f"{w}: starts and ends in the same node")
        if "go" in g and (not g["go"] or set(g["go"].upper()) - set(GO)):
            err.append(f"{w}: go is made of the letters E W N S U D")
        if "go" in g and not (isinstance(g.get("len"), (int, float)) and g["len"] > 0):
            err.append(f"{w}: go needs len, mm")
        if g.get("from") not in known:
            err.append(f"{w}: node {g.get('from')} is not reached by an earlier leg")
        if "go" not in g and g.get("to") not in known:
            err.append(f"{w}: give go and len, or both nodes in points")
        known.add(g.get("to"))
        for it in g.get("items", []):
            if it.get("type") not in SYM_LEN:
                err.append(f"{w}: unknown item type {it.get('type')}; known: {', '.join(SYM_LEN)}")
            elif it.get("kind") and it["type"] in KINDS and it["kind"] not in KINDS[it["type"]]:
                err.append(f"{w}: unknown {it['type']} kind {it['kind']}; known: {', '.join(sorted(KINDS[it['type']]))}")
            if not isinstance(it.get("at"), (int, float)):
                err.append(f"{w}: item {it.get('type')} needs at, mm from {g.get('from')} to its middle")
            if it.get("type") in ("valve", "reducer", "flange", "bellows", "box") and not it.get("len"):
                warn.append(f"{w}: {it['type']} has no len")
    if err:
        return err, warn

    iso = Iso(d)
    for g in iso.legs:
        w, G, L = f"leg {g['a']}-{g['b']}", g["g"], g["L"]
        if "go" in G:
            miss = np.linalg.norm(iso.pts[g["b"]] - iso.pts[g["a"]] - direction(G["go"]) * G["len"])
            if miss > tol:
                err.append(f"{w}: does not close by {miss:.0f} mm: the length read ({G['len']:.0f} {G['go']}) contradicts the other way round")
        if G.get("read"):
            if G.get("read_total") and abs(sum(G["read"]) - G["read_total"]) > tol:
                warn.append(f"{w}: the source contradicts itself: {sum(G['read']):g} by parts, {G['read_total']:g} overall. Drawn {L:.0f}; printed under TO CONFIRM")
                if min(abs(L - sum(G["read"])), abs(L - G["read_total"])) > tol:
                    err.append(f"{w}: the leg is {L:.0f}, which is neither of the two")
            elif abs(sum(G["read"]) - L) > tol:
                err.append(f"{w}: dimensions read {' + '.join(f'{v:g}' for v in G['read'])} = {sum(G['read']):g}, but the leg is {L:.0f}")
        t, last = 0.0, None
        for it in g["items"]:
            a, b = it["at"] - it.get("len", 0) / 2, it["at"] + it.get("len", 0) / 2
            if a < -tol or b > L + tol:
                err.append(f"{w}: {it['type']} at {it['at']:g} sticks out of the leg (0..{L:.0f})")
            if it.get("len"):
                if last and a < t - tol:
                    err.append(f"{w}: {it['type']} at {it['at']:g} overlaps {last} by {t - a:.0f} mm")
                t, last = b, it["type"]
        for p in G.get("pieces", []):
            if p.get("cut") and "a" in p and abs(p["b"] - p["a"] - p["cut"]) > tol:
                err.append(f"{w}: pipe piece <{p['no']}> is cut to {p['cut']}, but its place is {p['b'] - p['a']:.0f} long")
        ws = set(G.get("welds", []))
        ws |= {s for n, s, k in ((g["a"], 0, 1), (g["b"], L, -1)) if iso.corner(n) and iso.takeout(n) for s in [s + k * iso.takeout(n)]}
        ws |= {s for it in g["items"] if it["type"] == "valve" and it.get("ends") == "bw" for s in it["s"]}
        ws = [x for i, x in enumerate(sorted(ws)) if i == 0 or x - sorted(ws)[i - 1] > tol]
        dn = G.get("dn") or d.get("dn")
        for x, y in zip(ws, ws[1:]):
            if dn and y - x < max(50, dn):
                warn.append(f"{w}: welds {y - x:.0f} mm apart, less than the bore (check against your code)")
        if any(x < -tol or x > L + tol for x in ws):
            err.append(f"{w}: a weld lies outside the leg")
    # elevations and coordinates given in the source against the computed route
    ref, info = None, {**d.get("ends", {}), **{k: {**d.get("ends", {}).get(k, {}), **v} for k, v in d.get("nodes", {}).items()}}
    for n, e in info.items():
        if n not in iso.pts:
            err.append(f"node {n} is described but no leg reaches it")
            continue
        given = e.get("xyz") or ([None, None, e["elev"]] if e.get("elev") is not None else None)
        if given is None:
            continue
        ref = ref or {}
        for k, v in enumerate(given):
            if v is None:
                continue
            if k in ref:
                n0, v0 = ref[k]
                want, have = v - v0, iso.pts[n][k] - iso.pts[n0][k]
                if abs(want - have) > tol:
                    err.append(f"{'XYZ'[k]} between {n0} and {n}: {want:+.0f} in the source, {have:+.0f} along the pipe")
            else:
                ref[k] = (n, v)
    for i, g in enumerate(iso.legs):                                  # pipes that would run through each other
        for h in iso.legs[i + 1:]:
            if not {g["a"], g["b"]} & {h["a"], h["b"]}:
                gap = distance(iso.pts[g["a"]], iso.pts[g["b"]], iso.pts[h["a"]], iso.pts[h["b"]])
                size = sum((x["g"].get("dn") or d.get("dn") or 25) / 2 for x in (g, h))
                if gap < size:
                    warn.append(f"legs {g['a']}-{g['b']} and {h['a']}-{h['b']} run through each other: misread direction or length?")
    for w in sorted({f"{g['a']}-{g['b']}" for g in iso.uncut if not g["g"].get("approx") and None in (iso.takeout(g["a"]), iso.takeout(g["b"]))}):
        warn.append(f"leg {w}: no cut lengths, the tee size is not known (give tee)")
    used = {str(q) for x in [*(it for g in iso.legs for it in g["items"]), *d.get("nodes", {}).values()] for k in ("pos", "joint")
            for q in (x.get(k) if isinstance(x.get(k), list) else [x.get(k)])}
    for m in d.get("materials", []):
        if str(m["pos"]) not in used and not m.get("text", "").lower().startswith(("pipe", "tube", "труба")):
            warn.append(f"materials: nothing on the sheet has position {m['pos']} ({m.get('text', '')})")
    seen, todo = set(), [legs[0]["from"]]
    while todo:
        n = todo.pop()
        if n not in seen:
            seen.add(n)
            todo += [g["b"] if e == 0 else g["a"] for g, e in iso.at[n]]
    if len(seen) < len(iso.at):
        warn.append("the pipe is in separate pieces: " + ", ".join(sorted(set(iso.at) - seen)) + " not connected to the rest")
    for n, v in iso.at.items():
        if len(v) == 1 and n not in iso.ends:
            warn.append(f"free end {n} has no entry in ends (continuation, nozzle or open end?)")
        if len(v) > 3:
            warn.append(f"{len(v)} legs meet in {n}")
    checks = sum(bool(g.get("read")) for g in legs) + sum(1 for e in info.values() if e.get("xyz") or e.get("elev") is not None)
    if not checks and not d.get("points"):
        warn.append("nothing to verify the dimensions with: add read, elev or xyz from the source")
    if len(legs) > 25 or math.fsum(len(g["items"]) for g in iso.legs) > 45:
        warn.append("a lot for one sheet: consider iso_split.py")
    return err, warn


def main():
    ap = argparse.ArgumentParser(description="Check iso.json before drawing")
    ap.add_argument("src")
    a = ap.parse_args()
    err, warn = check(load(a.src))
    for e in err:
        print("ERROR:  ", e)
    for w in warn:
        print("warning:", w)
    print(f"{a.src}: {len(err)} errors, {len(warn)} warnings")
    sys.exit(1 if err else 0)


if __name__ == "__main__":
    main()
