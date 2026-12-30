# V8 engine display stand

A 3D-printable rotating stand for a scale-model V8, built like a shop engine stand. The engine
bolts to four slotted arms, and the head turns on a 16 mm shaft and locks every 45°.

![Stand with a reference engine](images/stand_with_engine.png)

## Print

| File | Quantity | Lay it on the bed | Size (mm) |
| --- | --- | --- | --- |
| `STL/base.stl` | 1 | as exported (flat bottom down) | 150 × 206 × 36 |
| `STL/column.stl` | 1 | as exported (on its back) | 162 × 36 × 30 |
| `STL/head.stl` | 1 | as exported (plate face down, shaft up) | 60 × 60 × 43 |
| `STL/collar.stl` | 1 | as exported | 22 × 22 × 6 |
| `STL/arm_print_4x.stl` | **4** | as exported (standoffs up) | 48 × 12 × 17 |

The files are already oriented to print. No part needs supports. It needs a bed of at least
210 × 210 mm because the base is 206 mm long.

Suggested settings: PLA or PETG, 0.2 mm layers, 4 walls (perimeters), 30% gyroid infill. If the
head will carry more than about 1 kg, print it with 5 walls and 40% infill: the shaft is printed
standing up, so its root takes the bending across the layer lines.

## Hardware (all M3)

| Qty | Part | Where |
| --- | --- | --- |
| 4 | M3 × 12 socket screw + nut | arms to the plate (nuts sit in the hex traps on the back of the plate) |
| 1 | M3 × 35 screw + nut | collar and shaft cross pin (holds the head in the sleeve) |
| 1 | M3 × 40 screw | index pin (from the back of the sleeve into one of the 8 plate stops) |
| 1 | M3 × 35 screw + nut | column cross bolt through the base socket |
| 4 | M3 screws, length to suit | arm standoffs to your engine |

## Assemble

1. Push the column into the base socket and fit the M3 × 35 cross bolt.
2. Put the four M3 nuts into the hex traps on the back of the plate, then bolt the arms to the front
   with M3 × 12 screws. Leave them loose for now.
3. Slide the shaft into the sleeve from the front. Fit the collar on the back of the shaft and push
   the M3 × 35 cross pin through the collar and the shaft.
4. Slide each arm in its slot and swing it until its standoff lines up with a mounting hole on your
   engine. With the arms pointing straight out, the standoffs cover bolt circles from 72 to 116 mm
   across. Swing them off radial to reach other patterns. Tighten the arms.
5. Bolt the engine to the standoffs. Turn it to the angle you want and push the M3 × 40 index pin
   in from the back of the sleeve.

## Sizes and limits

- Rotation axis 150 mm above the table, with 136 mm of room for the engine to swing over the base.
  The reference engine (about 140 × 110 × 120 mm, roughly 1:6 scale) swings within 81 mm.
- Tipping: with a 1.5 kg engine, the stand stays upright until the engine's centre of gravity is
  more than 136 mm in front of its mounting face. With the reference engine the margin is 55 mm.
- Clearances: 0.25 mm per side for the shaft in its bore, 0.2 mm per side for the column in its
  socket. If your printer runs tight, sand the shaft lightly.

## Change it

The model is `src/stand.py`, written for [text-to-cad](https://github.com/earthtojake/text-to-cad).
Its tunable sizes are at the top: `shaft_height`, `base_front`, `base_width` and `arm_slide`.

```bash
cad run src/stand.py            # build every part and the assembly
cad run checks/check_fits.py    # check pins and bolts line up, swing room and tipping
cad model export <id> STL/base.stl --tolerance 0.02
```
