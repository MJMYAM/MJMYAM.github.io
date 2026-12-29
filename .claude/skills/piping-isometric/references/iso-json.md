# iso.json

All lengths in millimetres. Start with the shortest file that works and add detail.

```json
{
  "title": "100-CW-1001",
  "legs": [
    {"from": "A", "to": "B", "go": "U", "len": 1500},
    {"from": "B", "to": "C", "go": "E", "len": 3200,
     "items": [{"type": "valve", "kind": "gate", "at": 1314, "len": 229, "text": ["HV-101"]}]}
  ],
  "ends": {"A": {"type": "open", "text": ["PUMP P-1"]}, "C": {"type": "cont", "text": ["CONTINUES ON SHEET 2"]}}
}
```

## Legs
A leg is a straight pipe run between two nodes: elbow corners, tee centres, free ends. Name nodes as you like.

| Field | Meaning |
|---|---|
| `from`, `to` | nodes. `from` must be reached by an earlier leg |
| `go`, `len` | direction: `E W N S U D`, 45 degrees as two letters (`NE`, `EU`); length centre to centre |
| `read` | the dimensions exactly as written in the source, in order: `[1200, 229, 1771]`. The check adds them up |
| `read_total` | the overall dimension as written, if it **disagrees** with the sum of `read`. Set `len` to the one you trust; the conflict is printed under TO CONFIRM by itself |
| `approx` | `true`: the whole length is a guess. Drawn as `~1500` |
| `flow` | `1` along the leg, `-1` against it |
| `dn` | nominal size, if it differs from the line's `dn` |
| `insulated`, `traced` | `true`: dashed and dash-dot line along the pipe |
| `items`, `welds`, `pieces` | below, `pieces` rarely needed; every position is counted from `from` |
| `text` | lettering along the pipe, such as a line number |
| `bare` | nodes of this leg whose elbow has no weld here |

Models use coordinates instead of `go`: `"points": {"N1": [x, y, z], ...}`, X = east, Y = north, Z = up. A slope under 3 % is not drawn.

Two legs meeting at an angle make an elbow with its two welds; three legs make a tee. Nothing else is needed for them.

## Items
`at` is the **middle** of the part, `len` its length along the pipe.

| `type` | Options |
|---|---|
| `valve` | `kind`: gate globe ball plug butterfly check needle 3way; `ends`: flanged (default) bw sw; `drive`: actuator relief; `operator`: E W N S U D or null for no stem |
| `flange` | `face`: `a` or `b`, the leg end the joint face looks at; `neck`: false for a flat or blind flange |
| `reducer` | `big`: `a` or `b`; `ecc`: true; `flat`: top or bottom; `dn`: [large, small] |
| `support` | `kind`: guide anchor rest |
| `olet` | branch boss; `go`: direction of the branch; `branch`: label rows |
| `orifice`, `bellows`, `cap` | |
| `box` | anything else; label it |
| `mark` | no symbol, only a label |

Common: `text` (list of label rows), `pos` (number in a box, or a list of them), `dim` (true or false: is the part dimensioned), `approx` (true: place or length of the part is assumed; its dimensions get `~`, no cut lengths next to it).

A flanged valve on welded pipe is three items: flange (`face: b`), valve, flange (`face: a`). `at` of a flange is half its length away from the valve face. `"joint": [3, 7, 8]` on a flange gives the positions of the flange, its gasket and its bolt set, one of each per joint; with two flanges bolted together put it on one of them and `pos` on the other.

The stem of a valve points up, or sideways on a vertical pipe, unless `operator` says otherwise; `null` means no stem.

## Cut lengths and welds
Give the size of the fittings once and the rest follows:

`"elbow": 114, "tee": 86`: centre to end of the line's 90 degree elbows and of its tees, mm (`nodes.X.size` for a single one that differs).

Then every pipe piece gets its number and cut length, and the welds at flanges, reducers, tees and caps appear by themselves. Left out, because the length is not known: legs and parts with `approx`, and legs at a tee without `tee`. Cut lengths do not include weld gaps, gaskets or allowances.

- `"welds": [3000]`: only what is left: field joints in a straight pipe (they divide the piece) and welds between two fittings. Distances from `from`. Without `elbow` list every weld except those at elbows and `bw` valves.
- `"pieces": [{"no": 1, "a": 152, "b": 848, "cut": 696}]`: only if the source gives them. `cut` is checked against the place.

Usual sizes, centre to end, mm. **Take the pipe class of the project first**; when you use this table, say so in `unsure`.

| DN | 25 | 40 | 50 | 80 | 100 | 150 | 200 | 250 | 300 |
|---|---|---|---|---|---|---|---|---|---|
| long radius elbow, ASME B16.9 | 38 | 57 | 76 | 114 | 152 | 229 | 305 | 381 | 457 |
| elbow 1.5D, GOST 17375 | | | 75 | 120 | 150 | 225 | 300 | 375 | 450 |
| equal tee, ASME B16.9 | 38 | 57 | 64 | 86 | 105 | 143 | 178 | 216 | 254 |
| weld neck flange, ASME B16.5 Class 150 | 54 | 60 | 62 | 68 | 75 | 87 | 100 | 100 | 113 |

## Nodes and ends
- `"nodes": {"B": {"pos": 2, "text": "EL +3.200", "elev": 3200}}`
- `"ends"`: `type` is `cont` (break mark), `open` or `cap`; `text` rows.
- `elev` (mm) or `xyz` ([x, y, z], `null` where not given) in either: values **written in the source**. The check compares differences between nodes with the route. Give them whenever the source has them.

## Sheet
| Field | Meaning |
|---|---|
| `title`, `source`, `notes` | `notes` are lines in the lower left corner |
| `unsure` | list of open questions; printed as TO CONFIRM. Name places by words, weld or piece numbers: node names are not on the sheet |
| `lang` | `en` or `ru` |
| `sheet` | `[width, height]`, default A3 `[420, 297]` |
| `side` | free margin left and right for labels, default 52 |
| `view` | where X and Y point: `up-right up-left down-right down-left`. Default X up-right, Y up-left |
| `axes` | names on the axis mark, `{"x": "E", "y": "N", "z": "UP"}` |
| `start` | node the weld and piece numbers start from |
| `weld_prefix`, `weld_from`, `weld_names`, `weld_numbers` | numbering; `weld_names` lists them all, `weld_numbers: false` hides them |
| `legend` | `false` removes the legend line |
| `materials` | `[{"pos": 1, "text": "Pipe DN100"}]`, texts for the parts list. The row that starts with *Pipe* or *Труба* gets the total length |
