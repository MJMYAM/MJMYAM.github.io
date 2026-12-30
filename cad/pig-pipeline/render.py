"""Render preview PNGs of the pig pipeline with VTK (offscreen).

Run:  python3 render.py      (after pig_pipeline.py has the model in memory)
Out:  preview_overall.png, preview_launcher.png, preview_receiver.png
"""
import os
import sys

import vtk

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import pig_pipeline as pp  # noqa: E402

OUT = pp.OUT


def actor_for(shape, rgb):
    poly = shape.toVtkPolyData(tolerance=2e-4, angularTolerance=0.12, normals=True)
    m = vtk.vtkPolyDataMapper()
    m.SetInputData(poly)
    a = vtk.vtkActor()
    a.SetMapper(m)
    p = a.GetProperty()
    p.SetColor(*rgb)
    p.SetInterpolationToPhong()
    p.SetSpecular(0.35)
    p.SetSpecularPower(30)
    p.SetDiffuse(0.85)
    p.SetAmbient(0.18)
    return a


def collect(assy, out):
    for ch in assy.children:
        if ch.shapes:
            col = ch.color.toTuple()[:3] if ch.color else (0.7, 0.7, 0.7)
            for s in ch.shapes:
                out.append((ch.name, s.moved(ch.loc), col))
        collect(ch, out)


def render(items, fname, cam_pos, focal, view_up=(0, 0, 1), size=(1800, 1000), zoom=1.0, clip=None,
           near=800, far=90000):
    ren = vtk.vtkRenderer()
    ren.SetBackground(0.93, 0.95, 0.97)
    ren.SetBackground2(0.62, 0.70, 0.80)
    ren.GradientBackgroundOn()
    for _, s, c in items:
        a = actor_for(s, c)
        if clip is not None:
            pl = vtk.vtkPlane()
            pl.SetOrigin(*clip[0])
            pl.SetNormal(*clip[1])
            a.GetMapper().AddClippingPlane(pl)
            a.GetProperty().BackfaceCullingOff()
        ren.AddActor(a)
    # ground
    g = vtk.vtkPlaneSource()
    g.SetOrigin(-8000, -8000, -301)
    g.SetPoint1(48000, -8000, -301)
    g.SetPoint2(-8000, 20000, -301)
    gm = vtk.vtkPolyDataMapper()
    gm.SetInputConnection(g.GetOutputPort())
    ga = vtk.vtkActor()
    ga.SetMapper(gm)
    ga.GetProperty().SetColor(0.80, 0.74, 0.60)
    ren.AddActor(ga)

    light = vtk.vtkLight()
    light.SetLightTypeToSceneLight()
    light.SetPosition(-20000, -30000, 40000)
    light.SetFocalPoint(15000, 5000, 0)
    light.SetIntensity(0.9)
    ren.AddLight(light)
    ren.LightFollowCameraOn()
    head = vtk.vtkLight()
    head.SetLightTypeToHeadlight()
    head.SetIntensity(0.45)
    ren.AddLight(head)

    cam = ren.GetActiveCamera()
    cam.SetPosition(*cam_pos)
    cam.SetFocalPoint(*focal)
    cam.SetViewUp(*view_up)
    cam.SetViewAngle(30)
    cam.Zoom(zoom)
    cam.SetClippingRange(near, far)

    win = vtk.vtkRenderWindow()
    win.SetOffScreenRendering(1)
    win.SetMultiSamples(8)
    win.AddRenderer(ren)
    win.SetSize(*size)
    win.Render()
    w2i = vtk.vtkWindowToImageFilter()
    w2i.SetInput(win)
    w2i.Update()
    wr = vtk.vtkPNGWriter()
    wr.SetFileName(os.path.join(OUT, fname))
    wr.SetInputConnection(w2i.GetOutputPort())
    wr.Write()
    print("wrote", fname)


def main():
    assy, la, ra, shapes, route = pp.build()
    items = []
    collect(assy, items)
    render(items, "preview_overall.png", (-9000, -22000, 16000), (16000, 4500, 600))
    lau = [i for i in items if i[0].startswith("launcher")]
    render(lau, "preview_launcher.png", (-2500, -6500, 3800), (3400, 0, 1100), near=3000, far=20000)
    # cutaway: launcher sliced on its centre plane, pig visible in the barrel
    cut = [i for i in lau if "skid" not in i[0]]
    render(cut, "preview_launcher_cutaway.png", (1800, -5200, 2300), (2600, 0, 1250),
           clip=((0, 0, 0), (0, 1, 0)))
    rec = [i for i in items if i[0].startswith("receiver")]
    xr = max(s.BoundingBox().xmax for _, s, _ in rec)
    render(rec, "preview_receiver.png", (xr + 2500, 8000 - 6500, 3800), (xr - 3800, 8000, 1100),
           near=3000, far=20000)


if __name__ == "__main__":
    main()
