"""Fit, clearance and tipping checks for the V8 stand. Run: cad run checks/check_fits.py"""

import math
import sys
from pathlib import Path

import build123d as bd

sys.path.insert(0, str(Path(__file__).resolve().parents[1] / "src"))
import stand as S  # noqa: E402

ENGINE_KG = 1.5  # assumed model-engine mass
PLA_DENSITY = 1.24e-6  # kg/mm^3, solid


def parts():
    return {p.label: p for p in S.stand_parts()}


def overlap(a, b):
    common = a & b
    return 0.0 if common is None else common.volume


def rod(d, p0, p1):
    p0, p1 = bd.Vector(*p0), bd.Vector(*p1)
    axis = p1 - p0
    return bd.Solid.make_cylinder(d / 2, axis.length, bd.Plane(origin=p0, z_dir=axis))


def check_hardware(P, shift=0.0):
    """Each pin or bolt (3.0 mm, an M3 shank) must pass through its holes without touching."""
    H = S.SHAFT_HEIGHT
    results = {}
    # index pin through the sleeve's top hole into the plate's top stop
    pin = rod(3.0, (0, -S.COL / 2 - 2, H + S.INDEX_R + shift), (0, S.PLATE_BACK_Y + S.INDEX_DEPTH - 0.2, H + S.INDEX_R + shift))
    results["index pin vs column"] = overlap(pin, P["column"])
    results["index pin vs head"] = overlap(pin, P["head"])
    results["index pin vs collar"] = overlap(pin, P["collar"])
    # cross pin through collar and shaft
    cross = rod(3.0, (-15, S.PIN_Y + shift, H), (15, S.PIN_Y + shift, H))
    results["cross pin vs head"] = overlap(cross, P["head"])
    results["cross pin vs collar"] = overlap(cross, P["collar"])
    # column bolt through socket and column
    cb = rod(3.0, (-20, 0, S.COL_BOLT_Z + shift), (20, 0, S.COL_BOLT_Z + shift))
    results["column bolt vs base"] = overlap(cb, P["base"])
    results["column bolt vs column"] = overlap(cb, P["column"])
    # plate bolts through plate and arm slots, arm bolts at their bosses
    for i, ang in enumerate((45, 135, 225, 315)):
        a = math.radians(ang)
        r = S.BOLT_R  # a fault is planted across the slot: along it, the bolt is free to move
        x, z = r * math.cos(a) - shift * math.sin(a), H + r * math.sin(a) + shift * math.cos(a)
        b = rod(3.0, (x, S.PLATE_BACK_Y - 1, z), (x, S.PLATE_FRONT_Y + S.ARM_T + 1, z))
        results[f"plate bolt {i + 1} vs head"] = overlap(b, P["head"])
        results[f"plate bolt {i + 1} vs arm"] = overlap(b, P[f"arm_{i + 1}"])
    return results


def main():
    P = parts()
    ok = True

    print("hardware passes through its holes (overlap mm^3, must be 0):")
    for k, v in check_hardware(P).items():
        flag = "ok" if v < 1e-6 else "FAIL"
        ok &= v < 1e-6
        print(f"  {flag:4} {k}: {v:.4f}")

    planted = check_hardware(P, shift=1.0)
    guards = {k: v for k, v in planted.items() if k != "index pin vs collar"}  # a clearance, not an alignment
    missed = [k for k, v in guards.items() if v <= 1e-6]
    print(f"planted fault (every pin moved 1 mm off its hole): {len(guards) - len(missed)} of {len(guards)} alignment checks catch it {missed or ''}")
    ok &= not missed

    # shaft running clearance and arm reach
    print(f"shaft {S.SHAFT_D} mm in bore {S.BORE_D} mm: {(S.BORE_D - S.SHAFT_D) / 2:.2f} mm per side")
    lo, hi = S.BOLT_R + S.BOSS_X - S.SLOT_LEN, S.BOLT_R + S.BOSS_X
    print(f"engine bolt circle with arms pointing straight out: {2 * lo:.0f} to {2 * hi:.0f} mm diameter")

    # engine swing: the reference engine turning on the shaft axis must clear the base
    eng = S.engine_reference()
    H = S.SHAFT_HEIGHT
    reach = max(math.hypot(v.X, v.Z - H) for v in eng.vertices())
    room = H - S.BEAM_H
    print(f"reference engine swing radius {reach:.1f} mm, room above the base {room:.1f} mm")
    ok &= reach < room

    # tipping: combined centre of mass must sit inside the feet, front to back and side to side
    total_m, moment = 0.0, bd.Vector(0, 0, 0)
    for p in P.values():
        m = p.volume * PLA_DENSITY
        total_m += m
        moment += p.center(bd.CenterOf.MASS) * m
    eng_c = eng.center(bd.CenterOf.MASS)
    total_m += ENGINE_KG
    moment += eng_c * ENGINE_KG
    cg = moment / total_m
    front_edge = S.BASE_FRONT + S.BEAM_W / 2
    rear_edge = S.BASE_REAR - S.BEAM_W / 2
    print(
        f"stand {total_m - ENGINE_KG:.3f} kg solid + engine {ENGINE_KG} kg (its centre at y={eng_c.Y:.0f}): "
        f"combined centre at y={cg.Y:.1f}, feet span y={rear_edge:.0f}..{front_edge:.0f}"
    )
    margin = front_edge - cg.Y
    print(f"  tipping margin forward: {margin:.1f} mm")
    # how far forward could the engine's own centre be before the stand tips?
    stand_m = total_m - ENGINE_KG
    stand_cy = (moment.Y - eng_c.Y * ENGINE_KG) / stand_m
    limit = (front_edge * total_m - stand_cy * stand_m) / ENGINE_KG
    print(f"  a {ENGINE_KG} kg engine tips it once its centre is past y={limit:.0f} ({limit - S.ENGINE_FACE_Y:.0f} mm in front of its mounting face)")
    ok &= margin > 10

    print("OK" if ok else "FAILED")
    sys.exit(0 if ok else 1)


if __name__ == "__main__":
    main()
