# Bore & Wall: pipe sizes and schedules

A one-page reference for steel pipe dimensions to **ASME B36.10M** (welded and seamless wrought steel pipe) and **ASME B36.19M** (stainless steel pipe, S schedules), NPS 1/8 to 48.

Live (after this branch is merged to `main`): `https://mjmyam.github.io/pipe/`

It was written from scratch as an independent alternative to the pipe page at piperef.net. It uses its own code and design. The analysis of that page is in [`PIPEREF-ANALYSIS.md`](PIPEREF-ANALYSIS.md).

## What it does

- **Blueprint look, clear and deep.** Drawings sit on a drafting-blue field with white linework; the interface uses blue for selections and amber for heat and the weld. IBM Plex type. Daylight is white paper with navy ink (text 18:1); night is a deep navy that runs from the drawings into every surface, with raised cards one step lighter (text 14:1). Both follow the system setting.
- **"What is this?" in every section.** Each section opens with a card that explains the idea with a three-step animated drawing (OD and wall, weight and water, pressure and hoop stress, bevel–taper–passes, reading the table) and a worked example that uses the live numbers for the size on screen. Drawings play from step one when they scroll into view, rest on their last frame otherwise, stop under reduced motion, and are pure CSS. Cards remember being folded.
- **Water pipes.** PE100 (HDPE), PP-R and uPVC pressure pipe by metric OD. Pick a size and a class (SDR / PN) to get wall, bore, weight, PN, the pressure allowed at your water temperature (PE100 to 40 °C, uPVC to 45 °C; PP-R hot water is sent to the maker's ISO 15874 class table), the EN 805 test pressure, flow, Hazen-Williams head loss and the Joukowsky surge if a valve slams, with advice on class, velocity and surge. Walls are built the way the standard tables are (exact ISO 4065 series, rounded up to 0.1 mm) and match EN 12201-2, DIN 8077 and ISO 1452-2; 49 table values are checked. Two more explainers: SDR and PN, and an animated joint for the chosen material (butt fusion, socket fusion or solvent cement) with times, bead and force for the size on screen (DVS 2207 pattern). Then a five-step handling guide (store, prepare, join, lay, test and commission) that changes with the material and computes expansion, cold bend radius and test pressure.
- **GRP / RTRP.** Polyester GRP (AWWA C950, ISO 10639, DN 100 to 3000, coupling joints) and epoxy GRE (ISO 14692, DN 25 to 1000, bonded joints). GRP walls are designed by each maker, so the app works with classes: PN with the AWWA M45 limits (working plus surge up to 1.4 × PN, field test up to 1.5 × PN), stiffness class SN, and a soil-only deflection screen with the modified Iowa formula (cover depth and pipe-zone compaction in, deflection against the 3% target and 5% limit out). Also flow, head loss, Joukowsky surge with the maker's wave speed, an animated PN and SN explainer, an animated coupling or taper-adhesive joint with angle, offset and curve radius for the DN on screen, and GRP-specific handling steps.
- **Section, 3D and photos.** The water picture has three views. Section is the drawing to scale. 3D is a model of the joint built from the class on screen (butt-fusion bead, PP-R socket, uPVC solvent socket, GRP coupling with gaskets, GRE taper joint), rendered in WebGL (see 3D engine below): drag to turn, pinch or Ctrl + wheel to zoom, tilt the phone to turn it, and cut a quarter away to see the wall. Photos is a slow cross-fading slideshow of studio photos and short clips of each material and its joint, made for the app with AI image and video tools (Nano Banana 2.1, Seedance 2.5) and stored in `img/` (about 0.7 MB in all, WebP and MP4).
- **Foldables.** The app reflows live when a foldable is folded or opened (the Android app keeps running through the change), keeps the 3D model sharp at the new size, and splits its two-column blocks either side of the hinge on dual-screen devices (CSS viewport segments). The layout preview adds the Galaxy Z Fold8 and Z Fold8 Ultra, folded and open, with a fold / unfold button.
- **Home.** The app opens on a home screen: a search box, a tile for every section with a live value (size, kg/m, allowable pressure, time per joint, water class, elbow take-off, flange bolting), and rows of favourite and recent sizes. Search understands `6`, `6"`, `1 1/2`, `1.5`, `DN150`, `4 sch 80`, `8 xs`, `WN 300`, `6 flange 600`, `elbow`, `tee`, `X52`, `B31.8`, `PE` and section names; Enter takes the first answer, arrow keys move through them. Tap ☆ beside the size picker to keep a size and schedule.
- **One material box for both families.** The Material box lists the steel grades (carbon steel, 304/304L, 316/316L, duplex 2205, P11/P22) and, in a separate group, the water-pipe materials (PE100, PP-R, uPVC, GRP). A steel grade drives the steel sections (density, B31.3 allowable stress). A water-pipe material does not: it never enters the steel sums, it sets the Water pipes material and opens that section. The box always shows the material of the section on screen.
- **Six layouts** (Home, under Layout, or the settings button; or `?lay=dock|rail|cmd|flow|ops` in the address). **Scroll** is the long page with the section bar, as before. The other four show one section at a time and take the controls out of the top bar: units, material and site mode move into a settings sheet, and a chip at the top always shows the working pipe (NPS, schedule, material, units); tap it to change them. **Dock** puts Home, Size, Pressure, Fittings, Flanges and More at the bottom, under the thumb. **Workbench** puts every section in a rail down the left side, with its live summary beside it on wide screens. **Command** makes the search bar the top bar, with units, material and site mode as chips under it, and Back, Previous and Next between sections. **Job flow** lays out the job in order (size, values, pressure, fittings, flanges, welding, table) as numbered steps, with Back and Next buttons at the bottom; on a phone you can also swipe sideways to move one step. **Control room** turns Home into a dark live board for the job: counters across the top (NPS, DN, schedule, OD, wall, allowable pressure, step), a dial in the middle whose segments light up as you visit each section, station cards for size, pressure, welding, fittings, flanges and water with a small bar chart drawn from the real tables (walls per schedule, pressure per schedule, weld step times, elbow sizes, the P-T row, PN per SDR), a job card with the rules that apply to the current pipe, the job stages with their live values, an EXEC log of what changed (size, material, units, flange, water) and a summary with hours per joint, welding hours, prep hours and passes; Copy job sheet puts it all on the clipboard. Tap a station or a dial segment to open that section, Back returns to the board. The board is always dark; the other layouts work with any theme.
- **Five themes** (Home, under Theme; or `?skin=dial|lens|iso|forge` in the address). **Blueprint** is the default, set like a drafting office: headings in Sofia Sans Condensed, every figure (sizes, walls, pressures, dimensions on the drawings) in Martian Mono, labels in small capitals like a title block, square corners, hairline rules and corner ticks on the figure tiles. **Dial** is a welding set's front panel: brushed metal, stencil headings, amber LCD digits and one signal orange. **Lens** is the view through a welding helmet: dark green glass, light at the centre, mint figures. **Isoline** is isometric drawing paper: ink outlines with hard shadows, wide Archivo headings, one blue and a yellow highlight. **Forge** is editorial: graphite, Anton headlines, Fraunces italic captions and one molten orange. The choice is kept on the device; site mode still overrides the colours for sunlight. The theme fonts (Big Shoulders Stencil, Chakra Petch, Share Tech Mono, Oxanium, JetBrains Mono, Archivo, DM Mono, Anton, Fraunces, Inter Tight; all SIL Open Font License) are in `fonts/` and load only with their theme.
- **Site mode** (☀ in the header and on home). Larger type and touch targets, a high-contrast light scheme for sunlight, and the screen kept awake (Screen Wake Lock) while the app is open.
- **Fittings (ASME B16.9 and B16.28).** Butt-weld 90° long and short radius elbows, 45° elbow, 180° long and short radius returns, equal and reducing tees, concentric and eccentric reducers, caps and MSS SP-43 stub ends, NPS 1/2 to 48, chosen from drawn cards. For the size and schedule on screen: a to-scale section drawing on a drawing sheet with the B16.9 dimensions (A, B, C, M, H, E, F, G, R and the centre-to-end of each outlet), the B16.9 Table 11-1 tolerances, a weight worked out from the shape and density (labelled as such: a maker's catalogue weight can differ by a few per cent) and the welds per fitting. A cut-length tool takes two ends (90° or 45° elbow, tee run or branch, cap, a weld-neck flange to its face, or a plain end) and a centre-to-centre length and gives the pipe to cut, less both take-offs and a root gap per weld. A 3D model of each fitting, with a quarter cut away and the wall hatched.
- **Flanges (ASME B16.5, B16.20, B16.21).** Weld neck, slip-on, socket weld, threaded, lap joint and blind, NPS 1/2 to 24, Class 150 to 2500, raised face, ring-type joint or flat face. Every B16.5 dimension in mm and inch (O, tf, X, Ah, Y, B, R, W, bolt holes), with the raised face kept out of tf and Y as B16.5 does. Bolting per flange (stud count, size and length for RF or RTJ, nut size across flats), the spiral-wound gasket to B16.20 (when an inner ring is required) or the RTJ ring number, and the B16.5-2020 pressure–temperature rating for seven material groups (1.1, 1.2, 1.9, 1.10, 2.1, 2.2, 2.3), interpolated at your temperature, with the shell test pressure. A half section and face view to scale, and a 3D model cut through a bolt hole. Socket-weld, threaded and lap-joint hub details come from a maker's table that follows B16.5 and are labelled so.
- **Suppliers (GCC, Arab world and global).** 314 pipe mills, water-pipe makers, fittings and flange makers, valve makers, stockists and valve agents from our supplier research (December 2026): 93 in the GCC (Kuwait, Saudi Arabia, the UAE, Qatar, Oman and Bahrain), 97 in the rest of the Arab world (Egypt, Iraq, Jordan, Lebanon, Syria, Palestine, Sudan, Libya, Algeria, Tunisia, Morocco and Yemen) and 124 in India, Pakistan, China, Japan, South Korea, the UK, Germany, Italy and the United States, grouped by region (GCC, Arab world, Asia, Europe, North America). Search by name, product, brand or city in English or Arabic, filter by region, country, type and verified contact, and open a company for its full profile (in Arabic): head office, type, what it supplies, brands it represents, approvals it states, GCC presence, caveats, and its website, phone and email with how each was checked. Company names also show in the main search. No phone or email is guessed; an approval is what the company states or a published contract shows.
- **Pipeline codes.** The pressure section also works to ASME B31.4 (liquids: 0.72 × E × SMYS, hydrotest at 1.25 × design) and ASME B31.8 (gas: location class 1 Div 1 to 4, design factor F, joint factor E and temperature derating T), with API 5L grades B to X80 and their SMYS.
- **Weld test (game).** Lay a cap pass on a 150 mm coupon (8 mm plate, single V, SMAW E7018): set the current, strike the arc on the start mark and drag along the groove. Speed, centring and heat input show as you go; then an inspector checks it to ASME B31.3 visual limits (undercut, cap reinforcement, lack of fusion, overlap, restarts) with the defects ringed on the coupon and a macro section of the worst spot. Keyboard: hold the right arrow to weld, up and down to steer.
- **How a pipe weld is made.** A second explainer in the weld section animates the sequence in section, one stage at a time: bevel and land, fit-up with root gap and tacks, the root pass under argon purge, the hot pass, fill passes layer by layer, the cap, then inspection. A table compares GTAW, SMAW and FCAW, and "This joint" retells the joint you picked: process, groove, material notes (purge, preheat, interpass, PWHT), root travel time, the pass plan, weld metal and filler.
- **3D engine** (`g3d.js`, loaded the first time a 3D view opens). WebGL through three.js: forged and machined steel, pipe, weld beads and plastic pipes with physical materials under a studio environment light, a soft shadow on the floor, and the quarter cut done with clip planes, so every cut face shows hatched like the section drawings. Fittings are swept along their centreline from the B16.9 dimensions; flanges are turned from their B16.5 profile, with the bolt holes and tee branches cut by CSG (three-bvh-csg). If WebGL or the module is missing, the old canvas drawing takes over. The bundle is `vendor/three-bw.js` (three.js 0.187, three-bvh-csg, three-mesh-bvh, all MIT, see `vendor/LICENSE.txt`; rebuilt with esbuild from `vendor/three-bw.entry.js`), about 0.8 MB, 0.2 MB gzipped.
- **Every screen, animated** (`showcase.html`). Six devices at their true relative sizes (three phones, Galaxy Z Fold8, Z Fold8 Ultra and a tablet), each running the live app. They tour the app together in ten scenes, including home, the 3D joint, the photo slideshow, fittings and flanges, while the foldables open and close like a book. Pause, step, pick the theme, or tap any screen to use it. The app accepts a `wv` message from a parent page to choose the water material and picture view.
- **Info section.** Version, standards, privacy, a roadmap, and dashed slots reserved for release notes, support contact, store pages and licences.
- Pick a nominal size (NPS / DN) and a schedule. Every value updates at once.
- **To-scale cross-section.** The selected wall is hatched and the bore is outlined in orange. Dashed rings show the bore at every other schedule of the same size, so you can see how the bore shrinks as the wall gets heavier.
- **Schedule bars.** Each schedule is a row whose bar length is its wall thickness. Click a row to select it.
- **Values.** OD, wall, bore, empty and water-filled weight, flow area, internal volume, outside and inside surface, metal area, wall less 12.5% mill tolerance, D/t, moment of inertia, section modulus, radius of gyration, and the weight of one 6 m (or 20 ft) length.
- **Units:** mm (kg/m, cm², L/m) or inch (lb/ft, in², US gal/ft).
- **Material:** carbon steel, 304/304L, 316/316L, duplex 2205 or chrome-moly. The weight is scaled by typical density.
- **Full table** of every size and schedule, showing wall, bore or weight. You can filter it by NPS or DN, and copy it as tab-separated text that pastes straight into Excel.
- **Weld to another schedule.** Plan a butt weld between two pipes of the same NPS with different walls, for example Sch 40 to Sch XS:
  - A to-scale drawing of the joint profile shows the V groove split into its passes: root, hot pass, fill passes laid in layers, and cap beads.
  - **Weld animation.** Press play to watch the joint fill pass by pass. Each bead glows while it is laid and cools to its colour. A ring beside it shows the arc travelling round the pipe for the current pass, with the pass name and the arc time so far. It plays once when you scroll to it (not if the system asks for reduced motion), and you can pause or replay it.
  - When the walls differ by more than 1.6 mm, it also shows the 1:4 internal taper bored into the thicker pipe (ASME B16.25 / B31.3 Fig. 328.4.3).
  - Time per joint is broken into bevel, taper, fit-up, preheat, root and hot pass, fill and cap, and final clean. Every time is shown in decimal hours (2.19 h, not 2 h 11 min), as estimates and man-hour sheets use; the CSV column is hours per joint.
  - It also gives hours per inch-dia, total welder-hours and shifts for N joints and W welders, and compares the time with an equal-wall joint of each schedule.
  - It works out weld metal and filler to buy, and passes for four processes: GTAW+SMAW, GTAW, SMAW, GTAW+FCAW.
  - Notes cover the thinner wall setting the joint rating, mismatch limits, the B16.25 compound bevel over 22 mm, PWHT over 19 mm, preheat, and when a transition piece beats boring.
  - The operating factor can be edited. Prep allowances are listed under "Assumptions and method".
- **Allowable pressure (ASME B31.3 eq. 3a).** P = 2SEW·t / (D − 2Yt), where t is the nominal wall less 12.5% mill tolerance and less corrosion allowance.
  - S defaults to the Table A-1 value at up to 38 °C for each material: A106 B 138 MPa, TP304L/316L 115 MPa, S31803 207 MPa, P11/P22 138 MPa. You can edit it, together with the joint factor E and the corrosion allowance.
  - It also shows a 1.5 × P hydrotest figure.
  - The full table can show pressure for every size and schedule.
  - The weld planner shows the joint's rating, which the thinner wall sets.
- **Joint list.** Add each weld of a job (size, schedules, process, count) and see per-joint time, inch-dia and welder-hours, with totals. You can edit counts, remove lines, copy the list for Excel or download a CSV.
- **Your shop's numbers.** Travel speeds and prep minutes (a fixed part plus a part per inch) can be edited under "Assumptions and method". They are saved on the device, and a reset button restores the defaults.
- **Works offline and installs as an app** (manifest, icons and the `sw.js` service worker, scoped to `/pipe/`). This needs https, so it works on GitHub Pages.
- **Native Android and iPhone apps** built from this page with Capacitor: see [`../mobile`](../mobile/README.md). The page detects the app and uses the phone's share sheet for the CSV.
- Safe-area padding for phones with notches or rounded corners.
- **Copy these values** puts a plain-text summary of the selected pipe on the clipboard.
- **Shareable links:** the address keeps the selection, for example `/pipe/#6in-sch40` or `/pipe/#1-1_2in-schxs`.
- Remembers your last size, schedule, units, material, pressure inputs, weld settings, shop numbers, and joint list on this device (localStorage keys `bw_s` and `bw_jl`).
- Keyboard: ← / → step through sizes, Tab reaches every control, table rows open with Enter.
- A sticky section bar (Size, Values, Pressure, Welding, Table, Water, Fittings, Flanges, Suppliers, Weld test, Info) jumps to each part and highlights the one in view.
- **Layout preview** ([`preview.html`](preview.html)): the live app inside a 3D phone you can turn, tilt and zoom (drag, sliders, Ctrl + scroll or pinch, arrow keys), in four device sizes (360, 390, 430 px and a 744 px tablet), with the app theme and section switchable from outside. Below it: the screen anatomy, the theme tokens with contrast, the explainers and design notes. The preview talks to the app only through `postMessage` (`theme`, `go` to a section, and `sec` back), and the app accepts those only from its parent frame.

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

## Weld time method (estimate)

- Groove: B16.25 single V. 37.5° bevel, 1.6 mm land, 2.4 mm gap, cap 1.5 mm proud. A compound 37.5°/10° bevel is used above 22 mm.
- Weld depth = the thinner wall when the thicker end is tapered, otherwise the thicker wall.
- Passes: root and hot pass with the root process. Fill passes are stacked in layers: beads per layer = groove width ÷ bead width (√(3 × bead area)), and layer height = bead area × beads ÷ groove width. Cap passes = crown width ÷ bead width.
- Arc time = passes × circumference ÷ travel speed. Welding time = arc time ÷ operating factor (35% by default).
- Prep, entered in minutes (the shop settings stay in minutes because a bevel takes a few minutes) and shown in hours, with N = NPS in inches:
  - bevel 2 × (4 + 0.8N)
  - taper (8 + 1.2N) × max(1, difference ÷ 4 mm)
  - fit-up 10 + N
  - preheat 10 + N
  - final 5 + 0.3N
- Not included: cutting, NDT, PWHT, hydrotest, scaffolding and waiting.

These are planning numbers. Calibrate them against your own shop's records before using them for bids.

## Files

- `manifest.webmanifest`, `sw.js`, `icon-192.png`, `icon-512.png`: install and offline support. Bump `V` in `sw.js` on each release.
- `index.html`: the whole tool (HTML, CSS, JS and data in one file, about 1,430 lines).
- `preview.html`: the layout review with the 3D phone; it loads `index.html` in an iframe.
- `fonts/`: IBM Plex Sans (variable, 400–600) and IBM Plex Sans Condensed 500/600/700, latin subset, with the SIL Open Font License. Served from this folder, so the page makes no outside requests.

## Privacy

No analytics, no cookies, no outside network calls.
