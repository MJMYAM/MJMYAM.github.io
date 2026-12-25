my-villa — 3D villa viewer (single file)
- Open index.html directly (double-click) or upload the folder/ZIP to any static host.
- house-config.json is the editable source (rooms in metres: [x, z, width, depth] from the plot's north-west corner).
  * When served over http(s), index.html loads house-config.json automatically.
  * Offline: use "تحميل house-config.json" in the التحكم tab.
- Modes: خارجي (orbit) · مقطع (cutaway) · مسقط (plan) · تجول (free walk, stairs + lift) · عرض (scroll presentation).
- Approximate conceptual model from the architectural plans — not for construction.
- Three.js r160 is inlined (MIT, see LICENSE-three.txt).
