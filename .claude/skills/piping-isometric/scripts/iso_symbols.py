"""Sheet of the component symbols iso_draw.py can draw. usage: python iso_symbols.py [out_dir] [en|ru]"""
import os
import sys

from iso_draw import Iso, Sheet, V

VALVES = [("gate", "Gate", "Задвижка"), ("globe", "Globe", "Клапан запорный"), ("ball", "Ball", "Кран шаровой"),
          ("plug", "Plug", "Кран пробковый"), ("butterfly", "Butterfly", "Затвор дисковый"), ("check", "Check", "Клапан обратный"),
          ("needle", "Needle", "Клапан игольчатый"), ("3way", "3-way", "Кран трёхходовой")]
ENDS = [("flanged", "flanged", "фланцы"), ("bw", "butt weld", "под приварку"), ("sw", "socket / threaded", "муфта / раструб")]
OTHER = [({"type": "valve", "kind": "globe", "drive": "actuator"}, "Control valve", "Клапан с приводом"),
         ({"type": "valve", "kind": "gate", "drive": "relief"}, "Relief valve", "Клапан предохранительный"),
         ({"type": "reducer"}, "Reducer, concentric", "Переход концентрический"),
         ({"type": "reducer", "ecc": True, "flat": "bottom"}, "Reducer, eccentric", "Переход эксцентрический"),
         ({"type": "flange", "len": 60}, "Weld neck flange", "Фланец воротниковый"),
         ({"type": "flange", "len": 25, "neck": False}, "Flat / blind flange", "Фланец плоский"),
         ({"type": "orifice"}, "Orifice plate", "Диафрагма"), ({"type": "bellows"}, "Expansion joint", "Компенсатор"),
         ({"type": "box"}, "Any other part", "Прочая деталь"),
         ({"type": "support", "kind": "guide"}, "Guide", "Опора направляющая"),
         ({"type": "support", "kind": "anchor"}, "Anchor", "Опора неподвижная"),
         ({"type": "support", "kind": "rest"}, "Rest", "Опора скользящая"), ({"type": "olet"}, "Olet / boss", "Врезка (бобышка)")]


def main(out_dir="out", lang="en"):
    k_ = 2 if lang == "ru" else 1
    cells = [(c, r, {"type": "valve", "kind": k, "ends": e}, f"{n}" if r == 0 else "") for c, (k, *_n) in enumerate(VALVES) for n in [_n[k_ - 1]]
             for r, (e, *_) in enumerate(ENDS)]
    cells += [(i % 7 * 8 / 7 + .07, 3 + i // 7, it, n[k_ - 1]) for i, (it, *n) in enumerate(OTHER)]
    legs = [{"from": f"a{i}", "to": f"b{i}", "go": "E", "len": 1000, "dim": False,
             "items": [{"at": 500, "len": 300 if it["type"] in ("valve", "reducer", "bellows", "box") else 0, **it}]} for i, (_, _, it, _) in enumerate(cells)]
    pts = {f"{s}{i}": [x, 0, 0] for i in range(len(cells)) for s, x in (("a", 0), ("b", 1000))}
    sh = Sheet(Iso({"points": pts, "legs": legs, "legend": False, "title": "Component symbols" if k_ == 1 else "Библиотека символов"}))
    sh.iso.layout(0.4)
    sh.pos = {}
    for i, (c, r, _, name) in enumerate(cells):
        g, p = sh.iso.legs[i], V(47 + 47 * c, 238 - 44 * r)
        half = g["u"] * g["map"][1][-1] / 2
        sh.pos[g["a"]], sh.pos[g["b"]] = p - half, p + half
        if name:
            sh.text(p + V(0, 21 if r < 3 else -18), name, 2.6)
    for r, n in enumerate(ENDS):
        sh.text(V(14, 219 - 44 * r), n[k_], 2.6, align="MIDDLE_LEFT")
    sh.frame()
    sh.draw_pipe()
    os.makedirs(out_dir, exist_ok=True)
    out = os.path.join(out_dir, "library")
    sh.doc.saveas(out + ".dxf")
    sh.render(out)
    print(out)


if __name__ == "__main__":
    main(*sys.argv[1:3])
