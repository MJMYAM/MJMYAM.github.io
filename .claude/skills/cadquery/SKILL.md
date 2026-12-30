---
name: cadquery
description: Build parametric 3D CAD models in Python with CadQuery (https://github.com/CadQuery/cadquery) and export STEP, STL, 3MF, DXF or SVG. Use when the user asks for a CadQuery script, a parametric part, or wants a solid model generated as code.
---

# CadQuery

CadQuery 2.x is installed with `pip install --break-system-packages cadquery` (import as `import cadquery as cq`).
If `import cadquery` fails, install it first. Docs: https://cadquery.readthedocs.io

## Workflow
1. Write a script with named parameters at the top (dimensions in mm).
2. Build with the fluent `Workplane` API; keep features in order: base solid -> cuts/holes -> fillets/chamfers last.
3. Run it, check `result.val().isValid()` and print `Volume()` / `BoundingBox()` to sanity-check sizes.
4. Export with `cq.exporters.export(result, "part.step")` (extension picks the format: .step, .stl, .3mf, .dxf, .svg, .amf, .vrml).
5. For multi-part designs use `cq.Assembly()` and `assy.save("assy.step")`.

## Core API
```python
import cadquery as cq

L, W, H, hole_d, r = 60, 40, 10, 5, 2
part = (
    cq.Workplane("XY")
    .box(L, W, H)
    .faces(">Z").workplane()
    .rect(L - 12, W - 12, forConstruction=True).vertices()
    .hole(hole_d)
    .edges("|Z").fillet(r)
)
assert part.val().isValid()
cq.exporters.export(part, "plate.step")
cq.exporters.export(part, "plate.stl", tolerance=0.01, angularTolerance=0.1)
```

- 2D: `rect`, `circle`, `polygon(n, d)`, `slot2D`, `polyline`, `lineTo/hLine/vLine`, `threePointArc`, `spline`, `close()`
- 3D from 2D: `extrude(d)`, `revolve(deg, axisStart, axisEnd)`, `sweep(path)`, `loft()`, `twistExtrude`
- Primitives: `box`, `cylinder`, `sphere`, `wedge`
- Booleans: `union`, `cut`, `intersect`; `cutBlind(-d)`, `cutThruAll()`
- Features: `hole`, `cboreHole`, `cskHole`, `shell(t)` (negative = inward), `fillet`, `chamfer`, `text`
- Selectors: `">Z"` top face, `"<Z"` bottom, `"|Z"` parallel to Z, `"#Z"` perpendicular, `"%CIRCLE"` by type; combine with `and`/`or`/`not`, index with `">Z[1]"`
- Patterns: `rarray(xs, ys, nx, ny)`, `polarArray(r, start, angle, n)`, `pushPoints([...])`
- Import: `cq.importers.importStep("x.step")`, `importDXF`

## Tips
- Fillets fail if the radius is larger than adjacent geometry; apply them last and to selected edges only.
- `workplane(centerOption="CenterOfBoundBox")` when origin placement matters.
- Render a quick check image: `cq.exporters.export(part, "p.svg")`.
