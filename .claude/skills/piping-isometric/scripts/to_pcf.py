"""iso.json -> PCF, to hand the line on to stress analysis or an isometric package.

Geometry, bores, SKEYs, tags. No material codes beyond the descriptions in the file.
usage: python to_pcf.py line.json [-o line.pcf] [--dn 100] [--elbow-r 1.5]
"""
import argparse
import os

import numpy as np

from iso_draw import Iso, load

VALVE = {"gate": "VT", "globe": "VG", "ball": "VB", "check": "VC", "butterfly": "VY", "needle": "VN", "plug": "VP", "3way": "V3"}
END = {"flanged": "FL", "bw": "BW", "sw": "SW"}


def convert(data, dn=None, elbow_r=1.5):
    iso = Iso(data)
    out = ["ISOGEN-FILES ISOGEN.FLS", "UNITS-BORE MM", "UNITS-CO-ORDS MM", "UNITS-BOLT-LENGTH MM", "UNITS-BOLT-DIA MM", "UNITS-WEIGHT KGS",
           f"PIPELINE-REFERENCE {data.get('title') or 'LINE'}"]
    dn0 = dn or data.get("dn")
    if not dn0 and not all(g["g"].get("dn") for g in iso.legs):
        raise SystemExit("no pipe size: give --dn, or dn for the line or for every leg")

    def bore(g):
        return g["g"].get("dn") or dn0

    def P(p, d=None):
        return " ".join(f"{v:.4f}" for v in p) + (f" {d:.4f}" if d else "")

    def comp(name, pts, skey=None, extra=()):
        out.append(name)
        out.extend("    " + s for s in pts)
        if skey:
            out.append(f"    SKEY {skey}")
        out.extend("    " + s for s in extra)

    def end(p, d, t=""):
        return "END-POINT " + P(p, d) + (f" {t}" if t else "")

    def way(g, e):
        v = g["v"] / np.linalg.norm(g["v"])
        return v if e == 0 else -v

    cut = {}                                                          # what elbows and tees take from each leg end
    for n, v in iso.at.items():
        if iso.corner(n) or len(v) == 3:
            for g, e in v:
                d = bore(g)
                if iso.corner(n):
                    c = way(*v[0]).dot(way(*v[1]))
                    turn = np.pi - np.arccos(np.clip(c, -1, 1))
                    size = iso.takeout(n) or elbow_r * d * np.tan(turn / 2)
                else:
                    size = iso.takeout(n) or d
                cut[g["i"], e] = min(size, g["L"] * .49)
    for n, v in iso.at.items():
        if iso.corner(n) or len(v) == 3:
            pts = [(iso.pts[n] + way(g, e) * cut[g["i"], e], bore(g), way(g, e)) for g, e in v]
            if len(v) == 2:
                comp("ELBOW", [end(p, d, "BW") for p, d, _ in pts] + ["CENTRE-POINT " + P(iso.pts[n])], "ELBW")
            else:
                i, j = min(((i, j) for i in range(3) for j in range(i)), key=lambda t: pts[t[0]][2].dot(pts[t[1]][2]))
                b = ({0, 1, 2} - {i, j}).pop()
                comp("TEE", [end(*pts[k][:2], "BW") for k in (j, i)] + ["CENTRE-POINT " + P(iso.pts[n]), "BRANCH1-POINT " + P(pts[b][0], pts[b][1])], "TEBW")
    for g in iso.legs:
        u, o, d = g["v"] / np.linalg.norm(g["v"]), iso.pts[g["a"]], bore(g)
        t, stop = cut.get((g["i"], 0), 0.0), g["L"] - cut.get((g["i"], 1), 0.0)

        def pipe(a, b):
            s = [a] + sorted(w for w in g["g"].get("welds", []) if a + 1 < w < b - 1) + [b]
            for x, y in zip(s, s[1:]):
                if y - x > .5:
                    comp("PIPE", [end(o + u * x, d), end(o + u * y, d)])
        for it in g["items"]:
            a, b = it["s"]
            text = it.get("text") or []
            extra = [f"TAG {text[0]}"] if text else []
            if it["type"] == "support":
                comp("SUPPORT", ["CO-ORDS " + P(o + u * it["at"], d)], "01HG", [f"NAME {text[0]}"] if text else [])
                continue
            if it["type"] == "olet":
                from iso_draw import direction
                comp("OLET", ["CENTRE-POINT " + P(o + u * it["at"]), "BRANCH1-POINT " + P(o + u * it["at"] + direction(it.get("go", "U")) * d, it.get("dn", d))], "WTBW", extra)
                continue
            if b - a < .5:
                continue
            pipe(t, a)
            t = b
            e = [end(o + u * a, d), end(o + u * b, d)]
            if it["type"] == "valve":
                s = END[it.get("ends", "flanged")]
                comp("VALVE", [x + " " + s for x in e], ("VR" if it.get("drive") == "relief" else VALVE.get(it.get("kind", "gate"), "VV")) + s, extra)
            elif it["type"] == "flange":
                f = ["BW", "FL"] if it.get("face", "b") == "b" else ["FL", "BW"]
                comp("FLANGE", [x + " " + y for x, y in zip(e, f)], "FLWN" if it.get("neck", True) else "FLSO")
            elif it["type"] == "reducer":
                near = [bore(x) for n in (g["a"], g["b"]) for x, _ in iso.at[n] if x is not g]
                b1, b2 = it.get("dn") or (d, d)
                if near and not it.get("dn"):
                    b2 = min(near)
                pair = (b1, b2) if it.get("big", "a") == "a" else (b2, b1)
                comp("REDUCER-" + ("ECCENTRIC" if it.get("ecc") else "CONCENTRIC"), [end(o + u * x, y, "BW") for x, y in zip((a, b), pair)],
                     "REBW" if it.get("ecc") else "RCBW")
            else:
                comp("MISC-COMPONENT", e, None, extra)
        pipe(t, stop)
    for n, e in iso.ends.items():
        comp("END-CONNECTION-PIPELINE" if e.get("type", "cont") == "cont" else "END-POSITION-OPEN", ["CO-ORDS " + P(iso.pts[n])], None,
             [f"PIPELINE-REFERENCE {e['text'][0].split()[-1]}"] if e.get("type", "cont") == "cont" and e.get("text") else [])
    return "\n".join(out) + "\n"


def main():
    ap = argparse.ArgumentParser(description="iso.json -> PCF")
    ap.add_argument("src")
    ap.add_argument("-o", "--out")
    ap.add_argument("--dn", type=float, help="nominal bore, mm, where the file does not give one")
    ap.add_argument("--elbow-r", type=float, default=1.5, help="elbow radius in bores (1.5)")
    a = ap.parse_args()
    out = a.out or os.path.splitext(a.src)[0] + ".pcf"
    open(out, "w", encoding="utf-8").write(convert(load(a.src), a.dn, a.elbow_r))
    print(out)


if __name__ == "__main__":
    main()
