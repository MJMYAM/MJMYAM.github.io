"""The whole way in one command: check the description, draw, check the drawing, write the lists.

usage: python iso_run.py line.json [-o out] [--source sketch.jpg]
  --source   also writes *_compare.png: the source picture next to the new sheet, for a human eye
exit code 1 if the description has errors or anything on the sheet overlaps
"""
import argparse
import os
import sys

import iso_check
import iso_draw
import iso_lists
import iso_validate


def compare(source, sheet, out):
    from PIL import Image
    a, b = Image.open(source).convert("RGB"), Image.open(sheet).convert("RGB")
    h = 1200
    a, b = (im.resize((round(im.width * h / im.height), h)) for im in (a, b))
    both = Image.new("RGB", (a.width + b.width + 20, h), (120, 120, 120))
    both.paste(a, (0, 0))
    both.paste(b, (a.width + 20, 0))
    both.save(out)


def main():
    ap = argparse.ArgumentParser(description="iso.json -> checked isometric with lists")
    ap.add_argument("src")
    ap.add_argument("-o", "--out", default="out")
    ap.add_argument("--source", help="picture the description was read from")
    a = ap.parse_args()
    data = iso_draw.load(a.src)
    err, warn = iso_validate.check(data)
    for w in warn:
        print("warning:", w)
    if err:
        print(*("ERROR:   " + e for e in err), sep="\n")
        print("Not drawn. Fix the description (go back to the source, do not bend the numbers until they fit).")
        sys.exit(1)
    os.makedirs(a.out, exist_ok=True)
    out = os.path.join(a.out, os.path.splitext(os.path.basename(a.src))[0])
    r = iso_draw.draw(data, out)
    files = [out + e for e in (".dxf", ".pdf", ".png")] + iso_lists.write(data, out, r["weld_list"])
    _, pairs, struck = iso_check.check(out + ".dxf")
    if a.source:
        try:
            compare(a.source, out + ".png", out + "_compare.png")
            files.append(out + "_compare.png")
        except OSError:
            print(f"no comparison: {a.source} is not a picture (save the page as PNG or JPG first)")
    print(*files, sep="\n")
    print(f"{r['legs']} legs, {r['welds']} welds, pipes drawn behind others: {r['crossing']}, overlaps in the DXF: {len(pairs) + len(struck)}")
    for p in pairs + struck:
        print("   overlap:", p)
    if pairs or struck:
        print("Sheet is too tight: use a larger sheet or iso_split.py.")
        sys.exit(1)


if __name__ == "__main__":
    main()
