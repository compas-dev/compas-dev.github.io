---
title: Subdivision
description: Smooth a cube with Catmull-Clark subdivision and draw them in Blender
headline: Examples
---

Subdivision turns a coarse control mesh into a smooth, dense one. This example subdivides a cube three times and draws them in Blender side by side.

## The script

Open the **Scripting** workspace, create a new text block and run:

```python [subdivision.py]
from compas.datastructures import Mesh
from compas.geometry import Translation
from compas.scene import Scene

cube = Mesh.from_polyhedron(6)
steps = [cube]
for _ in range(3):
    steps.append(steps[-1].subdivided("catmullclark"))

for i, mesh in enumerate(steps):
    mesh.transform(Translation.from_vector([3 * i, 0, 0]))
    print(mesh.number_of_faces(), "faces, volume", round(mesh.volume, 3))

scene = Scene()
for mesh in steps:
    scene.add(mesh)
scene.draw()
```

The printed values appear in the terminal Blender was started from, or in **Window ‣ Toggle System Console** on Windows.

Catmull-Clark splits every face into quads and moves the vertices towards a smooth limit surface, so each step has four times as many faces and the volume shrinks towards it. `subdivided` returns a new mesh and leaves the input as it was. Other schemes are `"quad"`, `"tri"`, `"loop"` for triangle meshes, `"doosabin"` and `"corner"`.
