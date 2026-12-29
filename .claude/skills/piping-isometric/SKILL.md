---
name: piping-isometric
description: Draws a clean, checked piping isometric (DXF, PDF, PNG) with weld, cut and component lists from any source - a hand sketch, photo, scan, flat drawing, PCF, STEP model or a verbal description of the route. Use when someone asks for a pipe isometric, spool drawing or iso, wants a sketch redrawn properly, or wants an existing isometric restyled. Also for Russian requests - изометрия трубопровода, аксонометрия, перерисовать изометрию, набросок трассы.
---

# Piping isometric

Every source becomes one small file, `iso.json`, that describes the pipe. One script draws it. You write or convert the description; you never draw lines yourself.

```
source  ->  iso.json  ->  iso_run.py  ->  DXF + PDF + PNG + CSV lists
```

## Steps

1. **Pick the way in.**
   | Source | How |
   |---|---|
   | Sketch, photo, scan, flat drawing (PDF, DWG), text | read it yourself: skill `read-piping-drawing` |
   | PCF, STEP | converters: skill `piping-from-model` |
   | Ready `iso.json` | go to step 3 |
2. **Write `iso.json`** in the folder of the user's files. If you work inside this repository, use its `work/` folder, which git ignores. Format: `references/iso-json.md`. Ready samples: `examples/` in the repository (`sketch.jpg` with `sketch.json` shows the whole way). For a cut list give the elbow and tee sizes, see *Cut lengths and welds* there.
3. **Run** (the scripts are in this skill's `scripts/` folder):
   ```
   python <skill>/scripts/iso_run.py line.json -o out --source sketch.jpg
   ```
   `--source` is for pictures: it also writes `*_compare.png` with the source and the new sheet side by side. The command stops with an error if the description contradicts itself.
4. **Look at the PNG** (and at `*_compare.png`). The overlap check is automatic; whether the route is *right* is yours to see: count the bends, compare every direction, valve and dimension with the source.
5. **Report**: the files, what was assumed or not legible, contradictions in the source, and that the sheet is not to scale.

## Rules that matter

- **Never invent a dimension.** A length that is not given gets `"approx": true` on its leg and a line in `unsure`; the sheet then shows `~` and a TO CONFIRM note.
- **Standard sizes are not inventions, but say so.** Elbow, tee and flange sizes may come from the pipe class or from the table in `references/iso-json.md`; list them in `unsure` as assumed.
- **Never bend a number to make the check pass.** An error from the check is either your misreading (look again, zoom in) or a mistake in the source. In the second case keep the more reliable value, write the conflict into `unsure`, and tell the user.
- An isometric made here is a working drawing for an engineer to check. Do not present it as approved for construction.
- Client drawings stay in the user's folder. Do not commit them to this repository or send them to outside services.

## When the sheet does not look good

- *Too tight, overlaps reported*: a larger sheet (`"sheet": [594, 420]`) or `iso_split.py line.json --at NODE`, which makes two sheets with continuation notes.
- *Pipes cross*: the script stretches legs to separate them; where it cannot, the rear pipe is interrupted. Another `view` often helps (`"view": {"x": "down-right", "y": "up-right"}`).
- *A symbol is missing*: use `"type": "box"` with a text label. All symbols: `python <skill>/scripts/iso_symbols.py out`.

## Other scripts

| Script | Does |
|---|---|
| `iso_validate.py line.json` | only the check of the description |
| `iso_draw.py line.json -o out` | only the drawing |
| `iso_check.py sheet.dxf` | overlaps in any DXF: lettering over lettering, lines through lettering |
| `iso_lists.py line.json -o out` | weld, cut and component lists as CSV |
| `to_pcf.py line.json --dn 100` | PCF for stress analysis or another isometric package |

Setup, once: `pip install -r <skill>/requirements.txt`.
