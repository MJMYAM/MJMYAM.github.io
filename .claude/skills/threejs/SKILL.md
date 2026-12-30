---
name: threejs
description: Builds, changes and fixes three.js / WebGL 3D views on this static GitHub Pages site (no build step) - scenes, models, materials, lights, shadows, section cuts, CSG, controls, animation - including Pipetica's g3d.js and its vendored bundle. Use when someone asks for a 3D model, viewer, scene, WebGL effect or three.js change, when a 3D view is black, blank, washed out, slow or broken on a phone, or when the three.js bundle needs a new export or an upgrade.
---

# three.js on this site

The site is plain static files served by GitHub Pages. There is no bundler at page time: a page loads ES modules straight from the repo. Everything below follows the setup that already works in `pipetica/`.

## Where three.js comes from

- **Pipetica** (`pipetica/`, also packaged as the Android/iOS app from `mobile/`) uses **its own bundle**, `pipetica/vendor/three-bw.js`: three.js 0.187 + OrbitControls + RoomEnvironment + BufferGeometryUtils + three-bvh-csg + three-mesh-bvh, minified, about 0.8 MB (0.2 MB gzipped). It must work offline, so **never import three from a CDN in Pipetica.** Import only names that `vendor/three-bw.entry.js` exports.
- **A new page anywhere else** may use the same bundle (`import {...} from '/pipetica/vendor/three-bw.js'`) or a CDN with an import map (see `references/starter.html`). Pin an exact version; never `@latest`.

### Adding an export or upgrading three

1. Edit `pipetica/vendor/three-bw.entry.js` (add the name to the `export {...} from 'three'` list, or a new `export ... from 'three/examples/jsm/...'` line).
2. Rebuild in a scratch folder, not in the repo:
   ```bash
   cd "$SCRATCH" && npm init -y >/dev/null && npm i three@0.187.0 three-bvh-csg three-mesh-bvh esbuild
   cp /home/user/MJMYAM.github.io/pipetica/vendor/three-bw.entry.js .
   npx esbuild three-bw.entry.js --bundle --minify --format=esm --legal-comments=none --outfile=three-bw.js
   cp three-bw.js /home/user/MJMYAM.github.io/pipetica/vendor/three-bw.js
   ```
   For an upgrade change the version, read the three.js release notes for every revision skipped (`https://github.com/mrdoob/three.js/releases`), update the version in `pipetica/README.md` (3D engine) and the licence notes in `vendor/LICENSE.txt`.
3. **Bump the service worker cache name** `V` in `pipetica/sw.js` (for example `pt-25` → `pt-26`), or installed apps keep the old bundle. Do the same whenever `g3d.js` changes.
4. Run `scripts/check3d.mjs` on every page that uses the bundle (below).

## How Pipetica's 3D is built (follow it, don't reinvent it)

- `pipetica/g3d.js` is loaded with a dynamic `import('./g3d.js')` the **first time a 3D view opens** (`g3Load` in `index.html`). If WebGL or the import fails, `g3Off` removes the WebGL canvases and the old 2D-canvas drawing takes over. Every new 3D feature keeps such a fallback: the page must still work with no WebGL.
- `class View` in `g3d.js` owns one `WebGLRenderer` on its own canvas, placed over the page's 2D canvas (`c2`). The page keeps all pointer, keyboard, pinch and phone-tilt handling and hands the view `yaw`, `pitch`, `zoom`; the view only draws. New views are `export function somethingView(c2){ const v=new View(c2, ...); ... return {build, draw} }`, like `waterView`, `weldView`, `leakView`.
- Renderer settings that the models are tuned for: `setPixelRatio(Math.min(2, devicePixelRatio))`, `outputColorSpace = SRGBColorSpace`, `NeutralToneMapping`, exposure about 1, `PCFShadowMap` with `shadow.radius`, light from `RoomEnvironment` through `PMREMGenerator` plus one shadow-casting `DirectionalLight` and a `HemisphereLight`, a `ShadowMaterial` floor. Keep new views on these so they match.
- `View.fit(box)` frames the model and sizes the floor and the shadow camera from its bounding box. Models are built in **millimetres** and then scaled by `1/rad`; call `fit` after every rebuild.
- Shapes come from dimensions on screen: `lathe(profile)` turns a closed `[[axial, radius], ...]` profile, `sweep(stations)` runs a hollow tube along a path, `csg(add, sub)` drills holes and cuts branches. Reuse these before writing new geometry code.
- The **quarter section cut** is two clip planes (`CLIP`) with `clipIntersection = true`; `cut(material)` makes a material double sided and paints back faces hatched, so cut walls read like the section drawings. Set `renderer.localClippingEnabled` only while the cut is on.
- **Render on demand.** The loop runs only while something moves (`auto`, `dirty`, drag, tilt) and stops when the view is off screen (`IntersectionObserver`) or the tab is hidden (`visibilitychange`). Under `prefers-reduced-motion` (`RM.matches`) there is no auto-rotation. A new view never runs an endless `requestAnimationFrame` loop.

## Rules for any three.js work

- **Colour.** Textures that hold colour (`map`, emissive) get `texture.colorSpace = SRGBColorSpace`; data textures (roughness, normal, metalness) stay linear. Hex colours in `new Color('#...')` are sRGB and three converts them. A washed-out or too-dark picture is nearly always a colour space or tone-mapping mistake, not a lighting one.
- **Phones first.** Cap the pixel ratio at 2, keep shadow maps at 1024, prefer one shadow light, reuse geometries and materials (cache them, like `matFor` in `waterView`), use `InstancedMesh` for many equal parts (bolts, nuts), and merge static parts with `mergeGeometries`. Keep segment counts sensible (64 to 160 around a pipe).
- **No allocations per frame.** Create `Vector3`, `Quaternion`, `Euler` once and reuse them in `draw`.
- **Clean up on rebuild.** When parts are replaced, remove them and call `geometry.dispose()`, and `material.dispose()` / `texture.dispose()` for ones that are not cached. Repeated rebuilds without this run phones out of GPU memory.
- **Lost context.** A page that keeps a renderer for a long time listens for `webglcontextlost` on its canvas (call `preventDefault()`) and falls back or rebuilds on `webglcontextrestored`.
- **Accessibility.** The WebGL canvas is `aria-hidden="true"`; the 2D canvas or a text label under it carries the description. Keyboard controls stay on the page, not inside three.
- **Size.** Size the renderer from its container with `renderer.setSize(w, h, false)` and set the canvas CSS size yourself; update `camera.aspect` and call `updateProjectionMatrix()`. Watch the container with `ResizeObserver`, not only `window.resize`.
- **Loading models.** For `.glb` files use `GLTFLoader` (add it to the bundle entry for Pipetica), compress large ones with meshopt or Draco, and list them in the service worker only if they must work offline.
- **Copy and wording.** Labels and explanations follow the rest of the page: plain words, true dimensions, and say which pictures are AI-generated.

## Check it renders

Headless Chromium has WebGL (software rendering), so 3D can be checked here:

```bash
node .claude/skills/threejs/scripts/check3d.mjs pipetica/index.html --click "#fView [data-v='3d']" --out "$SCRATCH/shot.png"
```

Run it from the repo root (it serves the repo root on a local port; `$SCRATCH` stands for the session's scratchpad). It opens the page, clicks each `--click` selector in turn, waits, and reports console errors, failed requests, and every canvas: its context (`webgl2`, `2d`, `unused`), size, and how much of its area shows something. It exits 1 on page errors or when no visible canvas shows anything. The screenshot is the box around the first visible WebGL canvas (or `--shot <css>`). **Open the screenshot and look at it** before saying a 3D change works: a canvas can be "drawn" and still be the wrong model, black, or washed out.

The page runs with `prefers-reduced-motion: reduce` so that views stop auto-turning and software rendering settles; a view that keeps animating under reduced motion will time out, which is itself a bug. `--motion` turns this off. Other options: `--wait ms` (default 2500), `--width`, `--height`, `--mobile` (Pixel 7 viewport and touch). In Pipetica the 3D buttons are `[data-v='3d']` inside `#fView`, `#gView`, `#hxView` and `#gmView`.

A new page should be tried with `references/starter.html` as the base: it has the import map, renderer setup, resize, on-demand rendering, reduced motion and the no-WebGL fallback already in place.
