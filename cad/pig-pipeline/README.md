# 12" pipeline with pig launcher and receiver (CadQuery)

A parametric 3D model of a short above-ground pipeline with a pig launcher at one end and a pig receiver at the other. It is written in [CadQuery](https://cadquery.readthedocs.io) and is for layout, study and teaching. It is not a construction design.

**3D viewer:** https://mjmyam.github.io/cad/pig-pipeline/ (turn, zoom, frame each trap, see the pig through the barrel, and tap a part to name it).

![Overall](preview_overall.png)

| Launcher | Receiver |
|---|---|
| ![Launcher](preview_launcher.png) | ![Receiver](preview_receiver.png) |

The launcher cut on its centre plane, with a cup pig loaded in the major barrel and resting on the barrel floor:

![Launcher cutaway](preview_launcher_cutaway.png)

## What is in the model

| Item | Launcher | Receiver |
|---|---|---|
| Pipeline | 12" XS (323.9 × 12.7), 26 m of route with two 90° 5D bends (R = 1620 mm) | same line |
| Major barrel | 16" XS (406.4 × 12.7), 3.0 m | 16" XS, 4.2 m (longer, to hold the pig and debris) |
| Reducer | 16 × 12 eccentric, flat on the bottom, so the pig sits in line with the bore | same |
| Neck (minor barrel) | 12", 1.0 m, with a pig signaller | 12", 1.2 m, with a pig signaller |
| Trap valve | 12" full-bore ball valve, flanged, gear operated with a handwheel | same |
| Closure | quick-opening hub, domed hinged door, hinge pin | same |
| Kicker / balance line | 4" from the barrel top, 1.5D bends, 4" gear-operated ball valve, tie-in on the main line 900 mm past the trap valve | 4" balance line from near the reducer |
| Barrel nozzles | 2" vent, PSV with side outlet, 1" pressure gauge, two 2" drains, each with a valve and blind | the same, with three drains |
| Supports | two steel saddles with wear pads, valve pedestal, kicker post, concrete skid | same |
| Pipeline supports | steel shoes on concrete sleepers about every 6 m, kept clear of the bends | |
| Pig | bi-directional cup pig, four cups 2 % over the line bore | arrived pig in the barrel |

Units are millimetres. X runs along the launcher, Z is up, and the top of concrete is Z = 0. The pipeline centreline is 1200 mm above grade.

## Files

| File | What it is |
|---|---|
| `pig_pipeline.py` | The model. All sizes are named parameters at the top of the file. |
| `render.py` | Makes the preview PNGs with VTK. |
| `pig_pipeline.step` | The whole site as a coloured STEP assembly, one named solid per component. Opens in FreeCAD, SolidWorks, Inventor, Fusion and other CAD tools. |
| `pig_launcher.step`, `pig_receiver.step` | Each trap on its own. |
| `pig_pipeline.glb` | A mesh for web viewers and Blender. |
| `pig_pipeline.web.glb` | The same mesh compressed for the web page (0.7 MB instead of 6.6 MB, meshopt), made with `npx gltfpack -i pig_pipeline.glb -o pig_pipeline.web.glb -cc -kn -km`. Remake it whenever the model changes. |
| `index.html` | The 3D viewer page (three.js 0.187 from jsDelivr). Without WebGL it shows `preview_overall.png`. |
| `pig_pipeline.stl` | All solids merged into one mesh. Made by the script but not committed, because it is large. |

## Run it

```bash
pip install cadquery
```

```bash
python3 pig_pipeline.py
```

To remake the previews on a machine with no screen:

```bash
xvfb-run -a python3 render.py
```

## Change the design

Edit the parameters at the top of `pig_pipeline.py`:

- `LINE`, `BARREL`, `KICK`, `SMALL`: pipe OD and wall for each size. The eccentric reducer, the pig and the pig's height in the barrel follow from these.
- `TRAP["launcher"]` and `TRAP["receiver"]`: barrel and neck lengths, and where the drains, vent, PSV, gauge, kicker and saddles sit along the barrel.
- `ROUTE_DX1`, `ROUTE_DY`, `ROUTE_DX2`, `BEND_R`: the pipeline route and bend radius. Keep the bends at 3D or more so a pig can pass.
- `Z_LINE`, `SUPPORT_SPACING`: elevation and support pitch.

The receiver is built from the same function as the launcher and then turned 180° to meet the end of the route, so one change updates both traps.

## Limits

Sizes are typical (ASME B36.10M pipe, Class 600-style flange and valve proportions). Valves, closures, the PSV and the signaller are simplified shapes, not vendor models. Before using the layout for a real job, check barrel lengths, the closure, valve face-to-face dimensions, wall thickness for the design pressure (ASME B31.4 or B31.8), and supports against your project specification.
