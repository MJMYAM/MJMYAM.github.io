"""PCF (piping component file, exported by most plant design systems) -> iso.json.

usage: python from_pcf.py line.pcf [-o line.json] [--lang en|ru]
"""
import argparse
import json
import os

import route

KIND = {"VT": "gate", "VG": "globe", "VB": "ball", "VC": "check", "VY": "butterfly", "VN": "needle", "VP": "plug", "VK": "plug",
        "V3": "3way", "VR": "gate"}
ENDS = {"FL": "flanged", "BW": "bw", "SW": "sw", "SC": "sw"}
TYPE = {"PIPE": "pipe", "PIPE-FIXED": "pipe", "ELBOW": "elbow", "BEND": "elbow", "ELBOW-REDUCING": "elbow", "TEE": "tee",
        "TEE-SET-ON": "tee", "TEE-STUB": "tee", "CROSS": "tee", "OLET": "olet", "REDUCER-CONCENTRIC": "reducer",
        "REDUCER-ECCENTRIC": "reducer", "FLANGE": "flange", "FLANGE-BLIND": "flange", "FLANGE-REDUCING-CONCENTRIC": "flange",
        "VALVE": "valve", "VALVE-3WAY": "valve", "INSTRUMENT": "box", "CAP": "cap", "SUPPORT": "support", "GASKET": "gasket",
        "COUPLING": "box", "UNION": "box", "FILTER": "box", "MISC-COMPONENT": "box", "ORIFICE": "orifice"}
SKIP = {"BOLT", "WELD", "MATERIALS", "MESSAGE", "MESSAGE-ROUND", "MESSAGE-SQUARE", "ISOGEN-FILES", "PIPELINE-REFERENCE",
        "END-POSITION-OPEN", "END-POSITION-CLOSED", "END-CONNECTION-PIPELINE", "END-CONNECTION-EQUIPMENT", "FLOW-ARROW"}


def blocks(path):
    """[(keyword, value, [(sub keyword, value), ...]), ...]"""
    raw = open(path, "rb").read()
    try:
        text = raw.decode("utf-8-sig")
    except UnicodeDecodeError:
        text = raw.decode("cp1251", "replace")
    out = []
    for ln in text.splitlines():
        if not ln.strip():
            continue
        k, _, v = ln.strip().partition(" ")
        if ln[0].isspace() and out:
            out[-1][2].append((k.upper(), v.strip()))
        else:
            out.append((k.upper(), v.strip(), []))
    return out


def convert(path, lang="en"):
    bl, unit = blocks(path), {}
    for k, v, _ in bl:
        if k.startswith("UNITS-"):
            unit[k[6:]] = v.upper()
    ks = 25.4 if unit.get("CO-ORDS", "MM").startswith("INCH") else 1.0
    kb = 25.4 if unit.get("BORE", "MM").startswith("INCH") else 1.0
    desc, code = {}, None
    for k, v, sub in bl:                                              # material list: indented or not, both exist
        for k2, v2 in [(k, v), *sub]:
            if k2 == "ITEM-CODE":
                code = v2
            elif k2 == "DESCRIPTION" and code:
                desc[code] = v2
    parts, ends, unknown, title = [], [], [], ""

    def pt(v):
        f = v.split()
        return [float(x) * ks for x in f[:3]], (float(f[3]) * kb if len(f) > 3 and f[3].replace(".", "", 1).isdigit() else None)

    pos = {}
    for k, v, sub in bl:
        a = {}
        for k2, v2 in sub:
            a.setdefault(k2, []).append(v2)
        if k == "PIPELINE-REFERENCE":
            title = v
        elif k.startswith("END-") and "CO-ORDS" in a:
            ref = (a.get("PIPELINE-REFERENCE") or a.get("CONNECTION-REFERENCE") or [""])[0]
            what = {"en": "CONTINUES", "ru": "ПРОДОЛЖЕНИЕ"}[lang]
            open_ = k.startswith("END-POSITION")
            ends.append({"c": pt(a["CO-ORDS"][0])[0], "type": "open" if open_ else "cont",
                         "text": [] if open_ else [f"{what} {ref}".strip()]})
        if k not in TYPE:
            if ("END-POINT" in a or "CENTRE-POINT" in a) and k not in SKIP:
                unknown.append(k)
                k = "MISC-COMPONENT" if len(a.get("END-POINT", [])) > 1 else k
            if k not in TYPE:
                continue
        t, skey = TYPE[k], (a.get("SKEY") or [""])[0].upper()
        e = [pt(x) for x in a.get("END-POINT", [])]
        c = pt((a.get("CENTRE-POINT") or a.get("CO-ORDS") or ["0 0 0"])[0])[0]
        p = {"type": t, "name": skey or k, "dn": round(e[0][1]) if e and e[0][1] else None}
        it, tag = (a.get("ITEM-CODE") or [None])[0], (a.get("TAG") or a.get("NAME") or [None])[0]
        if it and t not in ("pipe", "gasket"):
            p["pos"] = pos.setdefault(it, len(pos) + 1)
        if t in ("elbow", "tee"):
            if len(e) < 2:
                continue
            p.update(p=e[0][0], q=e[1][0], c=c)
            if t == "tee":
                b = pt((a.get("BRANCH1-POINT") or [None])[0])[0] if a.get("BRANCH1-POINT") else (e[2][0] if len(e) > 2 else None)
                if b is None:
                    continue
                p["b"] = b
        elif t == "olet":
            p.update(c=c, b=pt((a.get("BRANCH1-POINT") or a.get("END-POINT"))[0])[0])
        elif t == "support":
            p.update(c=c, text=[x for x in (tag,) if x])
        else:
            if len(e) < 2:
                if t != "cap" and len(e) == 1 and "CENTRE-POINT" in a:
                    e.append((c, None))
                elif t == "cap" and e:
                    continue
                else:
                    unknown.append(k)
                    continue
            p.update(p=e[0][0], q=e[1][0])
            if t == "gasket":
                p["type"] = "gasket"
            if t in ("valve", "box", "cap", "orifice"):
                p["text"] = [x for x in (tag, desc.get(it)) if x] or ([k.title()] if t == "box" else [])
                p["ends"] = ENDS.get(skey[2:4], "bw" if t == "cap" else "flanged")
            if t == "valve":
                p["kind"] = "3way" if k == "VALVE-3WAY" else KIND.get(skey[:2], "gate")
                if skey[:2] == "VR":
                    p["drive"] = "relief"
            if t == "reducer":
                p.update(bore_p=e[0][1] or 1, bore_q=e[1][1] or 0, ecc=k.endswith("ECCENTRIC") or None)
                if e[0][1] and e[1][1]:
                    p["text"] = [f"DN{e[0][1]:.0f}x{e[1][1]:.0f}"]
            if t == "flange":
                p["neck"] = skey[2:4] == "WN"
        parts.append(p)
    parts, gaskets = join_gaskets(parts)
    doc, warn = route.build(parts, 1.0, lang, ends_info=ends)
    if unknown:
        warn.append("drawn as a box or left out: " + ", ".join(sorted(set(unknown))))
    mats = [{"pos": n, "code": c, "text": desc.get(c, "")} for c, n in pos.items()]
    return {"title": title, "source": "PCF: " + os.path.basename(path), **doc, "materials": mats}, warn


def join_gaskets(parts):
    """A gasket is 2-5 mm long: it has no symbol of its own, its joint partner grows by its thickness."""
    out, n = [p for p in parts if p["type"] != "gasket"], 0
    for g in parts:
        if g["type"] != "gasket":
            continue
        n += 1
        for p in out:
            for k in ("p", "q"):
                if p["type"] in ("valve", "flange", "box", "orifice") and math_close(p.get(k), g["q"]):
                    p[k] = g["p"]
                    break
            else:
                continue
            break
    return out, n


def math_close(a, b):
    return a is not None and sum((x - y) ** 2 for x, y in zip(a, b)) < 1


def main():
    ap = argparse.ArgumentParser(description="PCF -> iso.json")
    ap.add_argument("src")
    ap.add_argument("-o", "--out")
    ap.add_argument("--lang", default="en", choices=("en", "ru"))
    a = ap.parse_args()
    doc, warn = convert(a.src, a.lang)
    out = a.out or os.path.splitext(a.src)[0] + ".json"
    json.dump(doc, open(out, "w", encoding="utf-8"), ensure_ascii=False, indent=1)
    print(f"{out}: {len(doc['legs'])} legs")
    for w in warn:
        print("  WARNING:", w)


if __name__ == "__main__":
    main()
