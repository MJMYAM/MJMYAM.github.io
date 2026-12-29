"""Weld list, cut list and component list of iso.json as CSV files (open in Excel). usage: python iso_lists.py line.json [-o out]"""
import argparse
import csv
import math
import os
import re
from collections import Counter

from iso_draw import Iso, Sheet, load

HEAD = {"en": {"welds": ["Weld", "Leg from", "Leg to", "Distance from leg start, mm"], "cuts": ["Piece", "Cut length, mm", "Leg from", "Leg to", "DN"],
               "parts": ["Pos", "Type", "Description", "Qty"], "elbow": "at the elbow"},
        "ru": {"welds": ["Шов", "Участок от", "Участок до", "Расстояние от начала участка, мм"], "cuts": ["Отрезок", "Длина реза, мм", "Участок от", "Участок до", "DN"],
               "parts": ["Поз.", "Тип", "Описание", "Кол-во"], "elbow": "у отвода"}}


RU = {"pipe": "труба", "elbow": "отвод", "tee": "тройник", "valve": "арматура", "flange": "фланец", "gasket": "прокладка", "bolt set": "комплект крепежа",
      "reducer": "переход", "support": "опора", "olet": "бобышка", "orifice": "диафрагма", "bellows": "компенсатор", "cap": "заглушка", "box": "деталь",
      "gate": "задвижка", "globe": "запорный клапан", "ball": "шаровой кран", "plug": "пробковый кран", "butterfly": "дисковый затвор", "check": "обратный клапан",
      "needle": "игольчатый клапан", "3way": "трёхходовой кран", "guide": "направляющая", "anchor": "неподвижная", "rest": "скользящая"}


def write(data, out, weld_list=None):
    """weld_list comes from iso_draw.draw(), so that the numbers are those on the sheet."""
    head, iso = HEAD[data.get("lang", "en")], Iso(data)
    if weld_list is None:
        sh = Sheet(iso)
        sh.place()
        sh.draw_pipe()
        sh.draw_welds()
        sh.annotate()
        weld_list = sh.weld_list
    rows = {"welds": [(t, a, b, head["elbow"] if s is None else s) for t, a, b, s in weld_list]}
    rows["cuts"] = sorted((p["no"], p.get("cut") or round(p["b"] - p["a"]), g["a"], g["b"], g["g"].get("dn") or data.get("dn", ""))
                          for g in iso.legs for p in g["g"].get("pieces", [])) if all(
        isinstance(p["no"], int) for g in iso.legs for p in g["g"].get("pieces", [])) else [
        (p["no"], p.get("cut") or round(p["b"] - p["a"]), g["a"], g["b"], g["g"].get("dn") or data.get("dn", "")) for g in iso.legs for p in g["g"].get("pieces", [])]
    n, text = Counter(), {m["pos"]: m.get("text") or m.get("code", "") for m in data.get("materials", [])}
    for g in iso.legs:
        for it in g["items"]:
            if it["type"] in ("mark", "weld"):
                continue
            pos = it.get("joint") or it.get("pos")
            for i, q in enumerate(pos if isinstance(pos, list) else [pos]):
                kind = ("flange", "gasket", "bolt set", "flange")[min(i, 3)] if it["type"] == "flange" else " ".join(x for x in (it["type"], it.get("kind")) if x)
                n[q if q is not None else "", kind, text.get(q) or " ".join(it.get("text") or [])] += 1
    for k in iso.at:
        kind = "elbow" if iso.corner(k) else "tee" if len(iso.at[k]) > 2 else None
        if kind:
            q = data.get("nodes", {}).get(k, {}).get("pos")
            n[q if q is not None else "", kind, text.get(q, "")] += 1
    pipe, size = Counter(), {}
    for g in iso.legs:
        for p in g["g"].get("pieces", []):
            pipe[g["g"].get("dn") or data.get("dn", "")] += p.get("cut") or p["b"] - p["a"]
    known = {q: t for q, t in text.items() if re.match(r"pipe|tube|труба", t, re.I)}
    for dn, mm in pipe.items():                              # total length; several pipe sizes are told apart by the figure in the text
        q = next((q for q, t in known.items() if len(known) == 1 or str(dn) in re.findall(r"\d+", t)), "")
        size[q, "pipe", known.get(q, f"DN{dn}" if dn else "")] = f"{math.ceil(mm) / 1000:g} {'м' if data.get('lang') == 'ru' else 'm'}"
    rows["parts"] = [(*k, v) for k, v in sorted({**n, **size}.items(), key=lambda t: (t[0][0] == "", str(t[0][0]).zfill(4), t[0][1]))]
    if data.get("lang") == "ru":
        rows["parts"] = [(q, RU.get(t) or ", ".join(RU.get(w, w) for w in t.split()), *r) for q, t, *r in rows["parts"]]
    files = []
    for name, r in rows.items():
        if r:
            files.append(f"{out}_{name}.csv")
            with open(files[-1], "w", newline="", encoding="utf-8-sig") as f:
                csv.writer(f, delimiter=";").writerows([head[name], *r])
    return files


def main():
    ap = argparse.ArgumentParser(description="CSV lists from iso.json")
    ap.add_argument("src")
    ap.add_argument("-o", "--out", default="out")
    a = ap.parse_args()
    os.makedirs(a.out, exist_ok=True)
    print(*write(load(a.src), os.path.join(a.out, os.path.splitext(os.path.basename(a.src))[0])), sep="\n")


if __name__ == "__main__":
    main()
