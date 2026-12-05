# Bore & Wall: pipe sizes and schedules

A one-page reference for steel pipe dimensions to **ASME B36.10M** (welded and seamless wrought steel pipe) and **ASME B36.19M** (stainless steel pipe, S schedules), NPS 1/8 to 48.

Live (after this branch is merged to `main`): `https://mjmyam.github.io/pipe/`

It was written from scratch as an independent alternative to the pipe page at piperef.net. It uses its own code and design. The analysis of that page is in [`PIPEREF-ANALYSIS.md`](PIPEREF-ANALYSIS.md).

## What it does

- Pick a nominal size (NPS / DN) and a schedule. Every value updates at once.
- **To-scale cross-section.** The selected wall is hatched and the bore is outlined in orange. Dashed rings show the bore at every other schedule of the same size, so you can see how the bore shrinks as the wall gets heavier.
- **Schedule bars.** Each schedule is a row whose bar length is its wall thickness. Click a row to select it.
- **Values.** OD, wall, bore, empty and water-filled weight, flow area, internal volume, outside and inside surface, metal area, wall less 12.5% mill tolerance, D/t, moment of inertia, section modulus, radius of gyration, and the weight of one 6 m (or 20 ft) length.
- **Units:** mm (kg/m, cm², L/m) or inch (lb/ft, in², US gal/ft).
- **Material:** carbon steel, 304/304L, 316/316L, duplex 2205 or chrome-moly. The weight is scaled by typical density.
- **Full table** of every size and schedule, showing wall, bore or weight. You can filter it by NPS or DN, and copy it as tab-separated text that pastes straight into Excel.
- **Copy these values** puts a plain-text summary of the selected pipe on the clipboard.
- **Shareable links:** the address keeps the selection, for example `/pipe/#6in-sch40` or `/pipe/#1-1_2in-schxs`.
- Remembers your last size, schedule, units and material on this device (localStorage, `bw_s` key).
- Keyboard: ← / → step through sizes, Tab reaches every control, table rows open with Enter.
- Light and dark themes follow the system setting.

## Data and formulas

| Item | Source / formula |
|---|---|
| OD and wall, inch | ASME B36.10M and B36.19M tables |
| OD, mm | Metric OD as listed in B36.10M (e.g. 60.3, 168.3, 457, 610) |
| Wall, mm | inch × 25.4, rounded to 0.01 mm (as in the standard) |
| Bore | OD − 2 × wall |
| Weight, empty (mm) | 0.0246615 × (D − t) × t kg/m, the B36.10M plain-end formula, scaled by ρ / 7850 |
| Weight, empty (inch) | 10.69 × (D − t) × t lb/ft, scaled by ρ / 7850 |
| Water-filled | + π/4 × ID² × 1000 kg/m³ (or 0.3405 × ID² lb/ft) |
| Moment of inertia | π/64 × (D⁴ − d⁴) |
| Section modulus | 2I / D |
| Radius of gyration | √(I / A metal) |

Stainless 40S and 80S walls equal STD and XS up to NPS 12. The page warns that at NPS 12, Sch 40 and Sch 80 are heavier than 40S and 80S.

Always check values against the current edition of the standard and your project piping class before issuing drawings or MTOs.

## Files

- `index.html`: the whole tool (HTML, CSS, JS and data in one file, about 330 lines). Its only outside request is Google Fonts.

## Privacy

No analytics, no cookies, no network calls apart from the font stylesheet.
