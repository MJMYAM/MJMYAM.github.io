"""
12" pipeline with pig launcher and pig receiver, modelled in CadQuery.

Run:  python3 pig_pipeline.py
Out:  pig_pipeline.step  (coloured assembly, one solid per component)
      pig_pipeline.glb   (for web viewers)
      pig_launcher.step, pig_receiver.step  (each trap on its own)
      pig_pipeline.stl   (all solids merged, for quick viewing)

Units are millimetres. X is the launcher axis, Z is up, ground (top of
concrete) is Z = 0.

The layout follows common pig-trap practice:
  * major barrel one or two sizes over the line (16" on a 12" line)
  * eccentric reducer, flat on the bottom, so the pig sits on the barrel
    floor in line with the pipeline bore
  * minor barrel (neck) with a pig signaller between reducer and trap valve
  * full-bore trap valve (ball valve, gear operated)
  * quick-opening closure with a hinged door
  * kicker line (launcher) / balance line (receiver) from the barrel back
    to the main line, with its own valve
  * vent, PSV and pressure gauge on top, drains underneath
  * saddle supports on a concrete skid; pipeline on shoes and sleepers
  * 5D bends so the pig can pass
Sizes are representative (ASME B36.10M pipe, Class 600 style flanges),
not a construction design.
"""
import math
import os

import cadquery as cq

# ----------------------------------------------------------------- inputs
OUT = os.path.dirname(os.path.abspath(__file__))

# pipe sizes: (OD, wall) in mm, ASME B36.10M
LINE = (323.9, 12.7)      # 12" XS - pipeline and neck
BARREL = (406.4, 12.7)    # 16" XS - major barrel
KICK = (114.3, 6.02)      # 4" STD - kicker / balance line
SMALL = (60.3, 3.91)      # 2" STD - vent, drain, PSV inlet
GAUGE = (33.4, 3.38)      # 1"     - gauge stem

Z_LINE = 1200.0           # pipeline centreline above grade
BEND_R = 5 * LINE[0]      # 5D piggable bends
KICK_BEND_R = 1.5 * KICK[0]

# launcher / receiver layout (local frame: closure at x = 0, line toward +x)
TRAP = {
    "launcher": dict(barrel_len=3000, neck_len=1000, drains=[600, 2600],
                     kicker_x=700, psv_x=1300, gauge_x=1850, vent_x=420,
                     saddles=[900, 2700]),
    "receiver": dict(barrel_len=4200, neck_len=1200, drains=[600, 2000, 3800],
                     kicker_x=3500, psv_x=1300, gauge_x=1850, vent_x=420,
                     saddles=[1000, 3700]),
}
HUB_LEN = 220
DOOR_T = 110
REDUCER_LEN = 508         # B16.9 H for 16x12
VALVE_FTF = 838           # 12" Class 600 ball valve face to face
FLANGE_OD, FLANGE_T = 560, 75

# pipeline route after the launcher valve and before the receiver valve
ROUTE_DX1 = 9000          # first straight
ROUTE_DY = 8000           # dog-leg across
ROUTE_DX2 = 9000          # last straight
SUPPORT_SPACING = 6000

COLORS = {
    "pipe": (0.78, 0.80, 0.82),
    "barrel": (0.86, 0.55, 0.14),
    "closure": (0.80, 0.16, 0.12),
    "valve": (0.17, 0.33, 0.62),
    "small": (0.60, 0.62, 0.64),
    "psv": (0.85, 0.12, 0.12),
    "gauge": (0.95, 0.95, 0.92),
    "steel": (0.30, 0.31, 0.33),
    "concrete": (0.70, 0.69, 0.66),
    "pig": (0.95, 0.80, 0.10),
    "signaller": (0.10, 0.55, 0.30),
}


# ----------------------------------------------------------------- helpers
def V(*a):
    return cq.Vector(*a)


def unit(v):
    return v.normalized()


def cyl(r, p0, p1):
    """Solid cylinder of radius r from p0 to p1."""
    p0, p1 = V(*p0), V(*p1)
    d = p1 - p0
    return cq.Solid.makeCylinder(r, d.Length, p0, unit(d))


def tube(od, wt, p0, p1):
    """Straight pipe from p0 to p1."""
    return cyl(od / 2, p0, p1).cut(cyl(od / 2 - wt, p0, p1))


def bent_path(points, radius):
    """Wire through points with tangent arcs of the given radius at corners."""
    pts = [V(*p) for p in points]
    edges = []
    start = pts[0]
    for i in range(1, len(pts) - 1):
        a, b, c = pts[i - 1], pts[i], pts[i + 1]
        d1, d2 = unit(b - a), unit(c - b)
        theta = math.acos(max(-1.0, min(1.0, d1.dot(d2))))
        if theta < 1e-6:
            continue
        t = radius * math.tan(theta / 2)
        p_in, p_out = b - d1 * t, b + d2 * t
        bis = unit(d2 - d1)
        centre = b + bis * (radius / math.cos(theta / 2))
        mid = centre - bis * radius
        if (p_in - start).Length > 1e-6:
            edges.append(cq.Edge.makeLine(start, p_in))
        edges.append(cq.Edge.makeThreePointArc(p_in, mid, p_out))
        start = p_out
    edges.append(cq.Edge.makeLine(start, pts[-1]))
    return cq.Wire.assembleEdges(edges)


def swept_pipe(od, wt, points, radius):
    """Pipe swept along a polyline with bends; returns a solid."""
    path = bent_path(points, radius)
    p0 = V(*points[0])
    d = unit(V(*points[1]) - p0)
    plane = cq.Plane(origin=p0, normal=d)
    ring = (cq.Workplane(plane).circle(od / 2).circle(od / 2 - wt)
            .sweep(cq.Workplane().add(path), transition="round"))
    return ring.val()


def flange(p, axis, od_bore, fod=FLANGE_OD, ft=FLANGE_T, nbolt=12):
    """Raised-face flange with bolt studs, centred at p along axis."""
    p, ax = V(*p), unit(V(*axis))
    body = cq.Solid.makeCylinder(fod / 2, ft, p - ax * (ft / 2), ax)
    body = body.cut(cq.Solid.makeCylinder(od_bore / 2, ft, p - ax * (ft / 2), ax))
    # bolt studs on the pitch circle
    ref = V(0, 0, 1) if abs(ax.z) < 0.9 else V(1, 0, 0)
    u = unit(ax.cross(ref))
    w = ax.cross(u)
    pcd = (fod + od_bore) / 2 / 2 + 8
    studs = []
    for k in range(nbolt):
        a = 2 * math.pi * (k + 0.5) / nbolt
        c = p + u * (pcd * math.cos(a)) + w * (pcd * math.sin(a))
        studs.append(cq.Solid.makeCylinder(14, ft * 2.2, c - ax * ft * 1.1, ax))
    return body.fuse(*studs)


def ball_valve(p, axis, od, ftf, flange_od, flange_t, gear=True):
    """Full-bore flanged ball valve centred at p, flow along axis.

    Returns (body_shape, operator_shape). The operator stands on +Z
    (or +Y for a vertical valve).
    """
    p, ax = V(*p), unit(V(*axis))
    up = V(0, 0, 1) if abs(ax.z) < 0.9 else V(0, 1, 0)
    r_body = flange_od * 0.52
    body = cq.Solid.makeSphere(r_body).translate(p)
    neck = cq.Solid.makeCylinder(od * 0.62, ftf - 2 * flange_t,
                                 p - ax * (ftf / 2 - flange_t), ax)
    f1 = flange(p - ax * (ftf / 2 - flange_t / 2), ax, od * 0.9, flange_od, flange_t)
    f2 = flange(p + ax * (ftf / 2 - flange_t / 2), ax, od * 0.9, flange_od, flange_t)
    bore = cq.Solid.makeCylinder(od / 2 - 6, ftf + 2, p - ax * (ftf / 2 + 1), ax)
    shape = body.fuse(neck, f1, f2).cut(bore)
    # bonnet and stem
    stem_top = p + up * (r_body + 0.45 * flange_od)
    bonnet = cq.Solid.makeCylinder(od * 0.32, r_body + 0.15 * flange_od, p, up)
    stem = cq.Solid.makeCylinder(od * 0.08, stem_top.sub(p).Length, p, up)
    op = bonnet.fuse(stem)
    if gear:
        side = ax.cross(up)
        gb = (cq.Solid.makeBox(flange_od * 0.55, flange_od * 0.45, flange_od * 0.30)
              .translate(V(-flange_od * 0.275, -flange_od * 0.225, 0)))
        # orient the gearbox frame: local x -> ax, y -> side, z -> up
        loc = cq.Location(cq.Plane(origin=stem_top, xDir=ax, normal=up))
        gb = gb.moved(loc)
        shaft_p = stem_top + up * (flange_od * 0.15)
        wheel_c = shaft_p + side * (flange_od * 0.55)
        shaft = cq.Solid.makeCylinder(18, flange_od * 0.55, shaft_p, side)
        wheel = cq.Solid.makeTorus(flange_od * 0.30, 16, pnt=wheel_c, dir=side)
        spokes = [cq.Solid.makeCylinder(10, flange_od * 0.60,
                                        wheel_c - d * (flange_od * 0.30), d)
                  for d in (up, unit(up.cross(side)))]
        op = op.fuse(gb, shaft, wheel, *spokes)
    else:
        lever_c = stem_top
        lever = (cq.Solid.makeBox(flange_od * 1.8, 30, 14)
                 .translate(V(0, -15, 0)))
        lever = lever.moved(cq.Location(cq.Plane(origin=lever_c, xDir=ax, normal=up)))
        op = op.fuse(lever)
    return shape, op


def saddle(x, cz, od, width=260, y0=0.0):
    """Steel saddle support from grade (z=0) up under a pipe of outer dia od."""
    h = cz
    base = cq.Solid.makeBox(width + 160, od + 200, 25).translate(V(x - width / 2 - 80, y0 - od / 2 - 100, 0))
    web = cq.Solid.makeBox(width, od * 0.9, h).translate(V(x - width / 2, y0 - od * 0.45, 0))
    web = web.cut(cyl(od / 2, (x - width, y0, cz), (x + width, y0, cz)))
    wear = (cyl(od / 2 + 12, (x - width / 2 - 40, y0, cz), (x + width / 2 + 40, y0, cz))
            .cut(cyl(od / 2, (x - width, y0, cz), (x + width, y0, cz)))
            .cut(cq.Solid.makeBox(width + 200, od + 100, od).translate(
                V(x - width / 2 - 100, y0 - od / 2 - 50, cz + od * 0.05))))
    return base.fuse(web, wear)


def pipe_support(p, direction, od, cz):
    """Pipe shoe on a concrete sleeper at point p (on pipe centreline)."""
    p, d = V(*p), unit(V(*direction))
    side = unit(d.cross(V(0, 0, 1)))
    # sleeper (concrete) - centred, top at z = 0, long across the line
    sleeper = (cq.Solid.makeBox(500, 1400, 400)
               .translate(V(-250, -700, -400)))
    sleeper = sleeper.moved(cq.Location(cq.Plane(origin=V(p.x, p.y, 0),
                                                 xDir=d, normal=V(0, 0, 1))))
    # steel pedestal and shoe
    ped_h = cz - od / 2 - 20
    ped = (cq.Solid.makeBox(220, 220, ped_h).translate(V(-110, -110, 0)))
    ped = ped.moved(cq.Location(cq.Plane(origin=V(p.x, p.y, 0), xDir=d, normal=V(0, 0, 1))))
    shoe = (cq.Solid.makeBox(400, od * 0.7, 20).translate(V(-200, -od * 0.35, ped_h)))
    shoe = shoe.moved(cq.Location(cq.Plane(origin=V(p.x, p.y, 0), xDir=d, normal=V(0, 0, 1))))
    return sleeper, ped.fuse(shoe)


def cup_pig(x0, cz, length=760, body_od=200, cup_od=None, n_cups=4):
    """Bi-directional cup pig lying along +x starting at x0, axis at height cz."""
    cup_od = cup_od or (LINE[0] - 2 * LINE[1]) * 1.02
    body = cyl(body_od / 2, (x0, 0, cz), (x0 + length, 0, cz))
    parts = [body]
    for k in range(n_cups):
        xc = x0 + 60 + k * (length - 120) / (n_cups - 1)
        parts.append(cyl(cup_od / 2, (xc - 22, 0, cz), (xc + 22, 0, cz)))
    nose = cq.Solid.makeSphere(body_od / 2).translate(V(x0 + length, 0, cz))
    parts.append(nose)
    return parts[0].fuse(*parts[1:])


# ----------------------------------------------------------------- one trap
def build_trap(kind):
    """Build a launcher or receiver in its local frame.

    Local frame: closure door at x <= 0, line connection toward +x,
    pipeline centreline at y = 0, z = Z_LINE.
    Returns (parts, x_line) where parts is a list of (name, shape, color)
    and x_line is the x where the trap valve's downstream flange face ends.
    """
    t = TRAP[kind]
    od_b, wt_b = BARREL
    od_l, wt_l = LINE
    # eccentric reducer flat on bottom: barrel axis sits higher
    z_b = Z_LINE + (od_b - od_l) / 2
    parts = []

    # --- quick-opening closure: hub + domed door + hinge + davit
    x_hub0, x_hub1 = 0.0, HUB_LEN
    hub = tube(od_b + 150, 75 + wt_b, (x_hub0, 0, z_b), (x_hub1, 0, z_b))
    lip = tube(od_b + 230, 120, (x_hub0, 0, z_b), (x_hub0 + 60, 0, z_b))
    parts.append((f"{kind}_closure_hub", hub.fuse(lip), "closure"))
    door = cyl(od_b / 2 + 110, (-DOOR_T * 0.45, 0, z_b), (0, 0, z_b))
    dome = (cq.Solid.makeSphere(od_b * 0.62).translate(V(od_b * 0.62 * 0.55 - DOOR_T * 0.45, 0, z_b))
            .intersect(cq.Solid.makeBox(DOOR_T * 2, od_b * 2, od_b * 2)
                       .translate(V(-DOOR_T * 0.45 - DOOR_T * 2, -od_b, z_b - od_b))))
    handle = cyl(22, (-DOOR_T * 0.45 - od_b * 0.62 * 0.45 - 80, 0, z_b),
                 (-DOOR_T * 0.45 - od_b * 0.62 * 0.45 + 30, 0, z_b))
    hinge_y = od_b / 2 + 150
    hinge_arm = cq.Solid.makeBox(60, hinge_y + 40, 80).translate(V(-DOOR_T * 0.45 - 30, 0, z_b - 40))
    hinge_pin = cyl(35, (40, hinge_y, z_b - 160), (40, hinge_y, z_b + 160))
    hinge_lug = cq.Solid.makeBox(120, 120, 60).translate(V(20, od_b / 2 + 40, z_b - 30))
    parts.append((f"{kind}_closure_door", door.fuse(dome, handle, hinge_arm), "closure"))
    parts.append((f"{kind}_closure_hinge", hinge_pin.fuse(hinge_lug), "steel"))

    # --- major barrel
    x_b0, x_b1 = x_hub1, x_hub1 + t["barrel_len"]
    parts.append((f"{kind}_major_barrel", tube(od_b, wt_b, (x_b0, 0, z_b), (x_b1, 0, z_b)), "barrel"))

    # --- eccentric reducer (flat bottom): loft between offset circles
    x_r1 = x_b1 + REDUCER_LEN

    def ecc(ro_big, ro_small):
        return (cq.Workplane("YZ", origin=(x_b1, 0, 0))
                .center(0, z_b).circle(ro_big)
                .workplane(offset=REDUCER_LEN).center(0, Z_LINE - z_b).circle(ro_small)
                .loft(ruled=True).val())
    red = ecc(od_b / 2, od_l / 2).cut(ecc(od_b / 2 - wt_b, od_l / 2 - wt_l))
    parts.append((f"{kind}_eccentric_reducer", red, "barrel"))

    # --- neck (minor barrel) with pig signaller
    x_n1 = x_r1 + t["neck_len"]
    parts.append((f"{kind}_neck", tube(od_l, wt_l, (x_r1, 0, Z_LINE), (x_n1, 0, Z_LINE)), "pipe"))
    xs = (x_r1 + x_n1) / 2
    sig_base = tube(SMALL[0] + 30, 15, (xs, 0, Z_LINE + od_l / 2 - 10), (xs, 0, Z_LINE + od_l / 2 + 120))
    sig_fl = cyl(85, (xs, 0, Z_LINE + od_l / 2 + 120), (xs, 0, Z_LINE + od_l / 2 + 150))
    sig_head = cyl(55, (xs, 0, Z_LINE + od_l / 2 + 150), (xs, 0, Z_LINE + od_l / 2 + 330))
    sig_flag = cq.Solid.makeBox(12, 90, 60).translate(V(xs - 6, 55, Z_LINE + od_l / 2 + 250))
    parts.append((f"{kind}_pig_signaller", sig_base.fuse(sig_fl, sig_head, sig_flag), "signaller"))

    # --- trap valve (full bore ball valve, gear op)
    xv = x_n1 + VALVE_FTF / 2
    vb, vop = ball_valve((xv, 0, Z_LINE), (1, 0, 0), od_l, VALVE_FTF, FLANGE_OD, FLANGE_T)
    parts.append((f"{kind}_trap_valve", vb, "valve"))
    parts.append((f"{kind}_trap_valve_operator", vop, "steel"))
    x_line = x_n1 + VALVE_FTF
    # valve pedestal
    ped = cq.Solid.makeBox(300, 300, Z_LINE - FLANGE_OD * 0.52 + 20).translate(V(xv - 150, -150, 0))
    parts.append((f"{kind}_valve_support", ped, "steel"))

    # --- kicker (launcher) / balance (receiver) line
    od_k, wt_k = KICK
    xk = t["kicker_x"]
    z_top = z_b + od_b / 2 + 700
    y_k = 0.0
    x_tie = x_line + 900                      # tie-in on the main line
    k_pts = [(xk, y_k, z_b + od_b / 2 - 12), (xk, y_k, z_top),
             (x_tie, y_k, z_top), (x_tie, y_k, Z_LINE + od_l / 2 - 15)]
    kick = swept_pipe(od_k, wt_k, k_pts, KICK_BEND_R)
    parts.append((f"{kind}_{'kicker' if kind == 'launcher' else 'balance'}_line", kick, "pipe"))
    # nozzle reinforcement pads
    for (x, zc, odp) in ((xk, z_b, od_b), (x_tie, Z_LINE, od_l)):
        pad = cyl(od_k * 0.9, (x, 0, zc + odp / 2 - 30), (x, 0, zc + odp / 2 + 10))
        pad = pad.cut(cyl(odp / 2, (x - 200, 0, zc), (x + 200, 0, zc)))
        pad = pad.cut(cyl(od_k / 2 - wt_k, (x, 0, zc), (x, 0, zc + odp)))
        parts.append((f"{kind}_kicker_pad_{int(x)}", pad, "steel"))
    # kicker valve on the horizontal run (smaller flange set)
    xkv = (xk + x_tie) / 2 - 600
    kvb, kvop = ball_valve((xkv, y_k, z_top), (1, 0, 0), od_k, 432, 275, 40)
    parts.append((f"{kind}_kicker_valve", kvb, "valve"))
    parts.append((f"{kind}_kicker_valve_operator", kvop, "steel"))
    # kicker pipe support post near the tie-in end
    post = cq.Solid.makeBox(150, 150, z_top - od_k / 2).translate(V(x_line + 300 - 75, -75, 0))
    post_top = cq.Solid.makeBox(300, 200, 15).translate(V(x_line + 300 - 150, -100, z_top - od_k / 2 - 15))
    parts.append((f"{kind}_kicker_support", post.fuse(post_top), "steel"))

    # --- vent nozzle with valve and blind
    def small_branch(x, z0, length, up=True, name="vent", with_valve=True):
        s = 1 if up else -1
        zs, ze = z0, z0 + s * length
        pipe = tube(SMALL[0], SMALL[1], (x, 0, zs), (x, 0, ze))
        out = [(f"{kind}_{name}_pipe_{int(x)}", pipe, "small")]
        if with_valve:
            zv = ze + s * 120
            b, op = ball_valve((x, 0, zv), (0, 0, s), SMALL[0], 240, 165, 30, gear=False)
            out.append((f"{kind}_{name}_valve_{int(x)}", b, "valve"))
            out.append((f"{kind}_{name}_valve_lever_{int(x)}", op, "steel"))
            cap = cyl(82, (x, 0, zv + s * 120), (x, 0, zv + s * 150))
            out.append((f"{kind}_{name}_blind_{int(x)}", cap, "steel"))
        return out

    parts += small_branch(t["vent_x"], z_b + od_b / 2 - 12, 260, True, "vent")
    for xd in t["drains"]:
        parts += small_branch(xd, z_b - od_b / 2 + 12, 230, False, "drain")

    # --- PSV: inlet nozzle + body + bonnet + side outlet
    xp = t["psv_x"]
    z0 = z_b + od_b / 2 - 12
    inlet = tube(SMALL[0], SMALL[1], (xp, 0, z0), (xp, 0, z0 + 220))
    fl_in = cyl(82, (xp, 0, z0 + 220), (xp, 0, z0 + 250))
    body = cyl(70, (xp, 0, z0 + 250), (xp, 0, z0 + 400))
    outlet = cyl(52, (xp, 0, z0 + 330), (xp, 170, z0 + 330))
    out_fl = cyl(95, (xp, 170, z0 + 330), (xp, 200, z0 + 330))
    bonnet = cq.Solid.makeCone(62, 32, 300, V(xp, 0, z0 + 400), V(0, 0, 1))
    cap = cyl(30, (xp, 0, z0 + 700), (xp, 0, z0 + 780))
    parts.append((f"{kind}_psv_inlet", inlet, "small"))
    parts.append((f"{kind}_psv", fl_in.fuse(body, outlet, out_fl, bonnet, cap), "psv"))

    # --- pressure gauge (1" stem, dial facing -y)
    xg = t["gauge_x"]
    z0 = z_b + od_b / 2 - 10
    stem = tube(GAUGE[0], GAUGE[1], (xg, 0, z0), (xg, 0, z0 + 320))
    dial = cyl(80, (xg, -25, z0 + 400), (xg, 25, z0 + 400))
    face = cyl(70, (xg, -27, z0 + 400), (xg, -25, z0 + 400))
    neck = cyl(15, (xg, 0, z0 + 320), (xg, 0, z0 + 330))
    parts.append((f"{kind}_gauge_stem", stem.fuse(neck), "small"))
    parts.append((f"{kind}_gauge_case", dial, "steel"))
    parts.append((f"{kind}_gauge_face", face, "gauge"))

    # --- saddle supports
    for i, xsd in enumerate(t["saddles"]):
        parts.append((f"{kind}_saddle_{i + 1}", saddle(x_b0 + xsd, z_b, od_b), "steel"))

    # --- concrete skid under the trap
    x_s0, x_s1 = -900, x_tie + 600
    slab = cq.Solid.makeBox(x_s1 - x_s0, 2600, 300).translate(V(x_s0, -1300, -300))
    parts.append((f"{kind}_skid_slab", slab, "concrete"))

    # --- pig: in the launcher ready to go, in the receiver just arrived
    # cups are 2 % over the line bore; the pig rests on the barrel floor
    cup_od = (od_l - 2 * wt_l) * 1.02
    z_pig = z_b - (od_b / 2 - wt_b) + cup_od / 2 + 1
    x_pig = x_b1 - (900 if kind == "launcher" else 1400)
    pig = cup_pig(x_pig, z_pig, cup_od=cup_od)
    parts.append((f"{kind}_pig", pig, "pig"))

    return parts, x_line, x_tie


# ----------------------------------------------------------------- layout
def place(shape, rot_deg, dx, dy):
    s = shape
    if rot_deg:
        s = s.rotate(V(0, 0, 0), V(0, 0, 1), rot_deg)
    return s.translate(V(dx, dy, 0))


def build():
    assy = cq.Assembly(name="pig_pipeline")
    launcher_assy = cq.Assembly(name="pig_launcher")
    receiver_assy = cq.Assembly(name="pig_receiver")
    all_shapes = []

    def add(target, name, shape, color):
        c = cq.Color(*COLORS[color])
        target.add(shape, name=name, color=c)
        assy.add(shape, name=name, color=c)
        all_shapes.append(shape)

    # launcher at the origin
    l_parts, l_x_line, _ = build_trap("launcher")
    for n, s, c in l_parts:
        add(launcher_assy, n, s, c)

    # pipeline route
    x0 = l_x_line
    route = [(x0, 0, Z_LINE),
             (x0 + ROUTE_DX1, 0, Z_LINE),
             (x0 + ROUTE_DX1, ROUTE_DY, Z_LINE),
             (x0 + ROUTE_DX1 + ROUTE_DX2, ROUTE_DY, Z_LINE)]
    line = swept_pipe(LINE[0], LINE[1], route, BEND_R)
    assy.add(line, name="pipeline_12in", color=cq.Color(*COLORS["pipe"]))
    all_shapes.append(line)

    # supports along straight runs, kept clear of bends and trap skids
    sup_i = 0
    for a, b in zip(route[:-1], route[1:]):
        pa, pb = V(*a), V(*b)
        d = pb - pa
        L = d.Length
        n = int(L // SUPPORT_SPACING)
        for k in range(1, n + 1):
            s = k * L / (n + 1)
            if s < 2400 or L - s < BEND_R + 300:
                continue
            p = pa + unit(d) * s
            sl, ped = pipe_support((p.x, p.y, p.z), (d.x, d.y, d.z), LINE[0], Z_LINE)
            sup_i += 1
            assy.add(sl, name=f"sleeper_{sup_i}", color=cq.Color(*COLORS["concrete"]))
            assy.add(ped, name=f"pipe_shoe_{sup_i}", color=cq.Color(*COLORS["steel"]))
            all_shapes += [sl, ped]

    # receiver: build in its own frame, turn 180 deg so its line end meets the route
    r_parts, r_x_line, _ = build_trap("receiver")
    end = V(*route[-1])
    dx, dy = end.x + r_x_line, end.y
    for n, s, c in r_parts:
        s2 = place(s, 180, dx, dy)
        add(receiver_assy, n, s2, c)

    return assy, launcher_assy, receiver_assy, all_shapes, route


def main():
    assy, la, ra, shapes, route = build()
    bad = [s for s in shapes if not s.isValid()]
    print(f"solids: {len(shapes)}, invalid: {len(bad)}")
    comp = cq.Compound.makeCompound(shapes)
    bb = comp.BoundingBox()
    print(f"overall size: {bb.xlen / 1000:.2f} m x {bb.ylen / 1000:.2f} m x {bb.zlen / 1000:.2f} m")
    line_len = sum((V(*b) - V(*a)).Length for a, b in zip(route[:-1], route[1:]))
    print(f"pipeline centreline (polyline) length: {line_len / 1000:.2f} m, bends 5D R={BEND_R:.0f} mm")

    assy.export(os.path.join(OUT, "pig_pipeline.step"))
    la.export(os.path.join(OUT, "pig_launcher.step"))
    ra.export(os.path.join(OUT, "pig_receiver.step"))
    assy.export(os.path.join(OUT, "pig_pipeline.glb"), tolerance=2.0, angularTolerance=0.25)
    cq.exporters.export(cq.Workplane().add(comp), os.path.join(OUT, "pig_pipeline.stl"),
                        tolerance=2.0, angularTolerance=0.3)
    print("exported STEP, GLB and STL to", OUT)


if __name__ == "__main__":
    main()
