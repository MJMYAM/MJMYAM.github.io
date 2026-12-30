"""Rotating display stand for a scale-model V8 engine, in the style of a shop engine stand.

Printed in 8 parts (FDM, PLA or PETG, 0.2 mm layers), assembled with M3 hardware:
  base x1, column x1, head (mounting plate + shaft) x1, collar x1, arm x4.
The head turns in the column's sleeve and locks every 45 degrees with an index pin.

Use frame: millimetres, +Z up, origin on the table under the column, +Y toward the engine.
Each part model returns the part laid on the bed as it prints; the `stand` assembly places them.

Check: cad model dfm "$ID" --process printing --technology fdm --build-volume 220x220x250
"""

import math

import build123d as bd
from bd_materials import plastics
from bd_materials.processes import fdm
from cad import model

# --- sizes a person tunes ---------------------------------------------------------------
SHAFT_HEIGHT = model.param("shaft_height", 150.0, min=110, max=200, unit="mm")  # table to rotation axis
BASE_FRONT = model.param("base_front", 150.0, min=110, max=170, unit="mm")  # column to front foot
BASE_WIDTH = model.param("base_width", 150.0, min=110, max=190, unit="mm")  # front foot width
ARM_SLIDE = model.param("arm_slide", 11.0, min=0, max=22, unit="mm")  # arm position in its slot (assembly view)

# --- fixed design numbers ---------------------------------------------------------------
FIT = 0.2  # per-side clearance between printed parts that slide together
M3 = 3.4  # M3 clearance hole
NUT_AF = 5.5 + 0.3  # M3 nut across flats, with clearance
NUT_DEPTH = 2.6

BEAM_W, BEAM_H = 16.0, 14.0  # base beams
BASE_REAR = -40.0  # rear foot centre line
REAR_WIDTH = 110.0
BOSS, BOSS_H = 32.0, 36.0  # column socket on the base
SOCKET_DEPTH = 30.0
COL = 18.0  # square column
COL_BOLT_Z = 20.0  # cross bolt through socket and column

SHAFT_D = 16.0
BORE_D = SHAFT_D + 0.5
SLEEVE_D = 36.0
SLEEVE_FRONT = 21.0  # sleeve spans y = -COL/2 .. SLEEVE_FRONT
CBORE_D, CBORE_DEPTH = 23.0, 3.8  # clears the shaft's root fillet
INDEX_R = 14.5  # index pin circle, 8 stops
INDEX_DEPTH = 4.0

GAP = 0.5  # plate to sleeve
PLATE_D, PLATE_T = 60.0, 6.0
BOLT_R = 22.0  # arm bolt circle on the plate
ROOT_FILLET = 3.0

COLLAR_D, COLLAR_T = 22.0, 6.0
COLLAR_GAP = 0.3

ARM_W, ARM_T = 12.0, 5.0
SLOT_LEN = 22.0  # travel of the plate bolt in the arm
BOSS_X, ARM_BOSS_D, ARM_BOSS_H = 36.0, 12.0, 12.0  # engine-side standoff

PLATE_BACK_Y = SLEEVE_FRONT + GAP
PLATE_FRONT_Y = PLATE_BACK_Y + PLATE_T
COLLAR_FRONT_Y = -COL / 2 - COLLAR_GAP
PIN_Y = COLLAR_FRONT_Y - COLLAR_T / 2  # collar/shaft cross pin
SHAFT_END_Y = COLLAR_FRONT_Y - COLLAR_T
ENGINE_FACE_Y = PLATE_FRONT_Y + ARM_T + ARM_BOSS_H

def _finish(part, label, color):
    part.label = label
    part.material = plastics.pla(process=fdm(layer_height_mm=0.2))
    part.color = color
    return part


# --- part bodies, in the use frame unless named "local" ---------------------------------
def base_body():
    spine_len = (BASE_FRONT + BEAM_W / 2) - (BASE_REAR - BEAM_W / 2)
    spine_mid = ((BASE_FRONT + BEAM_W / 2) + (BASE_REAR - BEAM_W / 2)) / 2
    outline = (
        bd.Pos(0, spine_mid) * bd.Rectangle(BEAM_W, spine_len)
        + bd.Pos(0, BASE_REAR) * bd.Rectangle(REAR_WIDTH, BEAM_W)
        + bd.Pos(0, BASE_FRONT) * bd.Rectangle(BASE_WIDTH, BEAM_W)
    )
    slab = bd.extrude(outline, BEAM_H)
    slab = bd.fillet(slab.edges().filter_by(bd.Axis.Z), 4)
    slab = bd.chamfer(slab.edges().group_by(bd.Axis.Z)[-1], 1.5)

    boss = bd.Pos(0, 0, BOSS_H / 2) * bd.Box(BOSS, BOSS, BOSS_H)
    boss = bd.fillet(boss.edges().filter_by(bd.Axis.Z), 3)
    body = slab + boss
    body = bd.chamfer(body.edges().group_by(bd.Axis.Z)[-1], 1.0)

    sock = COL + 2 * FIT
    body -= bd.Pos(0, 0, BOSS_H - SOCKET_DEPTH / 2) * bd.Box(sock, sock, SOCKET_DEPTH)
    body -= bd.Pos(0, 0, COL_BOLT_Z) * bd.Rot(0, 90, 0) * bd.Cylinder(M3 / 2, BOSS + 2)
    return body


def column_body():
    bottom = BOSS_H - SOCKET_DEPTH
    length = SHAFT_HEIGHT - bottom
    post = bd.Pos(0, 0, bottom + length / 2) * bd.Box(COL, COL, length)
    post = bd.chamfer(post.edges().group_by(bd.Axis.Z)[0], 0.8)  # lead-in for the socket

    sleeve_len = SLEEVE_FRONT + COL / 2
    sleeve_mid = (SLEEVE_FRONT - COL / 2) / 2
    sleeve = bd.Pos(0, sleeve_mid, SHAFT_HEIGHT) * bd.Rot(90, 0, 0) * bd.Cylinder(SLEEVE_D / 2, sleeve_len)
    body = post + sleeve

    axis = bd.Rot(90, 0, 0)
    body -= bd.Pos(0, sleeve_mid, SHAFT_HEIGHT) * axis * bd.Cylinder(BORE_D / 2, sleeve_len + 2)
    body -= bd.Pos(0, SLEEVE_FRONT - CBORE_DEPTH / 2, SHAFT_HEIGHT) * axis * bd.Cylinder(CBORE_D / 2, CBORE_DEPTH + 0.01)
    body -= bd.Pos(0, sleeve_mid, SHAFT_HEIGHT + INDEX_R) * axis * bd.Cylinder(M3 / 2, sleeve_len + 2)
    # 0.5 mm lead-in at the bore's back mouth, which prints on the bed (elephant's foot)
    body -= bd.Pos(0, -COL / 2 + 0.25, SHAFT_HEIGHT) * bd.Rot(-90, 0, 0) * bd.Cone(BORE_D / 2 + 0.5, BORE_D / 2, 0.5 + 0.01)
    body -= bd.Pos(0, 0, COL_BOLT_Z) * bd.Rot(0, 90, 0) * bd.Cylinder(M3 / 2, COL + 2)
    return body


def head_local():
    """Mounting plate face-down on z=0, shaft up +Z (its print orientation)."""
    plate = bd.Pos(0, 0, PLATE_T / 2) * bd.Cylinder(PLATE_D / 2, PLATE_T)
    plate = bd.chamfer(plate.edges().group_by(bd.Axis.Z)[0], 0.8)
    shaft_len = PLATE_BACK_Y - SHAFT_END_Y
    shaft = bd.Pos(0, 0, PLATE_T + shaft_len / 2) * bd.Cylinder(SHAFT_D / 2, shaft_len)
    body = plate + shaft
    root = body.edges().filter_by(bd.GeomType.CIRCLE).filter_by_position(bd.Axis.Z, PLATE_T - 0.01, PLATE_T + 0.01)
    root = [e for e in root if abs(e.radius - SHAFT_D / 2) < 0.01]
    body = bd.fillet(root, ROOT_FILLET)
    body = bd.chamfer(body.edges().group_by(bd.Axis.Z)[-1], 0.8)

    for i in range(4):  # arm bolts, nut traps on the back
        a = math.radians(45 + 90 * i)
        x, y = BOLT_R * math.cos(a), BOLT_R * math.sin(a)
        body -= bd.Pos(x, y, PLATE_T / 2) * bd.Cylinder(M3 / 2, PLATE_T + 1)
        nut = bd.extrude(bd.RegularPolygon(NUT_AF / 2, 6, major_radius=False), NUT_DEPTH + 0.01)
        body -= bd.Pos(x, y, PLATE_T - NUT_DEPTH) * bd.Rot(0, 0, math.degrees(a)) * nut
    for i in range(8):  # index stops
        a = math.radians(90 + 45 * i)
        body -= bd.Pos(INDEX_R * math.cos(a), INDEX_R * math.sin(a), PLATE_T - INDEX_DEPTH / 2 + 0.005) * bd.Cylinder(
            M3 / 2, INDEX_DEPTH + 0.01
        )
    pin_z = PLATE_T + (PLATE_BACK_Y - PIN_Y)
    body -= bd.Pos(0, 0, pin_z) * bd.Rot(0, 90, 0) * bd.Cylinder(M3 / 2, SHAFT_D + 2)
    return body


def collar_local():
    body = bd.Pos(0, 0, COLLAR_T / 2) * bd.Cylinder(COLLAR_D / 2, COLLAR_T)
    body -= bd.Pos(0, 0, COLLAR_T / 2) * bd.Cylinder(SHAFT_D / 2 + FIT, COLLAR_T + 1)
    body = bd.chamfer(body.edges().filter_by(bd.GeomType.CIRCLE), 0.5)
    body -= bd.Pos(0, 0, COLLAR_T / 2) * bd.Rot(0, 90, 0) * bd.Cylinder(M3 / 2, COLLAR_D + 2)
    return body


def arm_local():
    """Flat on z=0, plate-bolt slot from x=0 to SLOT_LEN, engine standoff at BOSS_X."""
    bar = bd.extrude(bd.Pos((BOSS_X) / 2, 0) * bd.SlotCenterToCenter(BOSS_X, ARM_W), ARM_T)
    boss = bd.Pos(BOSS_X, 0, ARM_T + ARM_BOSS_H / 2) * bd.Cylinder(ARM_BOSS_D / 2, ARM_BOSS_H)
    body = bar + boss
    body = bd.fillet(
        [e for e in body.edges().filter_by(bd.GeomType.CIRCLE) if abs(e.center().Z - ARM_T) < 0.01 and abs(e.radius - ARM_BOSS_D / 2) < 0.01],
        2.0,
    )
    body -= bd.extrude(bd.Pos(SLOT_LEN / 2, 0) * bd.SlotCenterToCenter(SLOT_LEN, M3), ARM_T + 1)
    body -= bd.Pos(BOSS_X, 0, (ARM_T + ARM_BOSS_H) / 2) * bd.Cylinder(M3 / 2, ARM_T + ARM_BOSS_H + 2)
    return body


# --- placements: local part frame -> use frame -----------------------------------------
HEAD_TO_USE = (0, PLATE_FRONT_Y, SHAFT_HEIGHT)  # then Rot(90,0,0): local +Z becomes -Y


def head_in_use(shape):
    return bd.Pos(*HEAD_TO_USE) * bd.Rot(90, 0, 0) * shape


def collar_in_use(shape):
    return bd.Pos(0, COLLAR_FRONT_Y, SHAFT_HEIGHT) * bd.Rot(90, 0, 0) * shape


def arm_in_use(shape, angle_deg):
    r0 = BOLT_R - ARM_SLIDE  # slot start sits this far out from the axis
    a = math.radians(angle_deg)
    return (
        bd.Pos(r0 * math.cos(a), PLATE_FRONT_Y, SHAFT_HEIGHT + r0 * math.sin(a))
        * bd.Rot(0, -angle_deg, 0)
        * bd.Rot(-90, 0, 0)
        * shape
    )


def on_bed(shape):
    bb = shape.bounding_box()
    return bd.Pos(-bb.center().X, -bb.center().Y, -bb.min.Z) * shape


# --- printable parts, each as it lies on the bed ----------------------------------------
@model
def base():
    return _finish(base_body(), "base", "#2f5d8a")


@model
def column():
    return _finish(on_bed(bd.Rot(90, 0, 0) * column_body()), "column", "#2f5d8a")


@model
def head():
    return _finish(head_local(), "head", "#c0392b")


@model
def collar():
    return _finish(collar_local(), "collar", "#c0392b")


@model
def arm():
    return _finish(arm_local(), "arm", "#c0392b")


# --- the assembled stand ----------------------------------------------------------------
def stand_parts():
    parts = [
        _finish(base_body(), "base", "#2f5d8a"),
        _finish(column_body(), "column", "#2f5d8a"),
        _finish(head_in_use(head_local()), "head", "#c0392b"),
        _finish(collar_in_use(collar_local()), "collar", "#c0392b"),
    ]
    for i, ang in enumerate((45, 135, 225, 315)):
        parts.append(_finish(arm_in_use(arm_local(), ang), f"arm_{i + 1}", "#c0392b"))
    return parts


def engine_reference():
    """A rough 1:6-scale V8 (about 140 x 110 x 120 mm) to show fit and swing; not printed."""
    y0, length = ENGINE_FACE_Y, 140.0
    ym = y0 + length / 2
    z = SHAFT_HEIGHT
    crankcase = bd.Pos(0, ym, z - 8) * bd.Box(84, length, 56)
    pan = bd.Pos(0, ym + 6, z - 52) * bd.Box(70, length - 20, 32)
    banks = []
    for side in (-1, 1):
        bank = bd.Pos(0, 0, 34) * bd.Box(44, length - 10, 60)
        cover = bd.Pos(0, 0, 68) * bd.Box(36, length - 20, 12)
        banks.append(bd.Pos(0, ym, z + 6) * bd.Rot(0, side * 45, 0) * (bank + cover))
    eng = crankcase + pan + banks[0] + banks[1]
    eng.label = "engine_reference"
    eng.color = "#8d939a"
    return eng


@model
def stand():
    return bd.Compound(children=stand_parts(), label="stand")


@model
def stand_with_engine():
    return bd.Compound(children=stand_parts() + [engine_reference()], label="stand_with_engine")


if __name__ == "__main__":
    base()
    column()
    head()
    collar()
    arm()
    stand()
    stand_with_engine()
