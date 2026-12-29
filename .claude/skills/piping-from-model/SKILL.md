---
name: piping-from-model
description: Converts a STEP model or a PCF file of a pipe line into iso.json for the piping-isometric skill and exports PCF back. Use when a piping isometric should be made from a 3D model, a STEP/STP file, or a PCF exported from a plant design system. Also for Russian requests - изометрия из модели, изометрия из STEP, изометрия из PCF.
---

# Isometric from a model

Scripts are in `../piping-isometric/scripts/`.

**If the model lives in a plant design system, ask for a PCF first.** It carries bores, component types and tags; STEP carries only shapes and names.

## PCF
```
python from_pcf.py line.pcf -o line.json
python iso_run.py line.json -o out
```
Read the warnings: unknown components are drawn as boxes.

## STEP
Needs a CAD kernel once: `pip install -r <piping-isometric>/requirements-step.txt`.

```
python from_step.py model.step --list                      # what each part was taken for
python from_step.py model.step -o line.json --under "LINE 1001" --as "KV-7=valve:ball" --start 0,0,1200
python iso_run.py line.json -o out
```

1. `--list` first. Parts are recognised by name, then by shape; `by shape` deserves a second look, `?` needs `--as "NAME=TYPE[:KIND]"`.
2. A plant model holds many lines: `--under` takes one sub-assembly. The file must contain one line.
3. After conversion read the warnings. *Separate pieces of pipe* means a part between two pipes was missed: find it in `--list` and name it with `--as`. Do not draw a line that fell apart.
4. Compare with the model: number of elbows and tees, overall lengths, the ends.
5. Complete `iso.json` by hand where the model is silent: line number in `title`, continuations in `ends`, flow, positions.

Limits: the sizes come from outside diameters; fillet welds, threads and slopes are not recognised; an eccentric reducer is straightened and labelled with its offset; elbows must be exact tori (faceted or meshed models do not work - get a PCF or read a drawing instead).

## Out to PCF
```
python to_pcf.py line.json --dn 100 -o line.pcf
```
Elbows are taken as 1.5 D unless `--elbow-r` or `nodes.X.size` says otherwise; reducers need `"dn": [large, small]`. Have the receiving program check the file: material codes are not included.
