---
title: Subdivision
description: Smooth a cube with Catmull-Clark subdivision and draw them in the browser
headline: Examples
---

Subdivision turns a coarse control mesh into a smooth, dense one. This example subdivides a cube three times and draws them in the browser side by side. See [Making a box](/docs/examples/box?env=browser) for how the result reaches the viewer.

## The script

::run-in-browser
```python [main.py]
from compas.datastructures import Mesh
from compas.geometry import Translation
from compas_pb import pb_dump_bts

cube = Mesh.from_polyhedron(6)
steps = [cube]
for _ in range(3):
    steps.append(steps[-1].subdivided("catmullclark"))

for i, mesh in enumerate(steps):
    mesh.transform(Translation.from_vector([3 * i, 0, 0]))
    print(mesh.number_of_faces(), "faces, volume", round(mesh.volume, 3))

pb_dump_bts(steps)
```
::

The printed values appear below the drawing.

Catmull-Clark splits every face into quads and moves the vertices towards a smooth limit surface, so each step has four times as many faces and the volume shrinks towards it. `subdivided` returns a new mesh and leaves the input as it was. Other schemes are `"quad"`, `"tri"`, `"loop"` for triangle meshes, `"doosabin"` and `"corner"`.
