---
title: Working with meshes
description: Build a mesh, change and query it, and output it in Grasshopper
headline: Examples
---

Meshes are the everyday geometry of COMPAS: what CAD tools draw, what solvers take in, and what most analysis works on. This example builds a grid, shapes it into a vault, queries it and outputs it in Grasshopper.

## The script

Paste this into a **Python 3 Script** component:

```python
#! python3
# r: compas, compas_ghpython

import math

from compas.datastructures import Mesh
from compas.scene import Scene

mesh = Mesh.from_meshgrid(dx=10, nx=20)

for vertex in mesh.vertices():
    x, y, _ = mesh.vertex_coordinates(vertex)
    z = 3 * math.sin(math.pi * x / 10) * math.sin(math.pi * y / 10)
    mesh.vertex_attribute(vertex, "z", z)

print(mesh.number_of_vertices(), "vertices,", mesh.number_of_faces(), "faces")
print("Area:", round(mesh.area, 2))

top = max(mesh.vertices(), key=lambda vertex: mesh.vertex_attribute(vertex, "z"))
peak = mesh.vertex_point(top)
print("Highest point:", peak)
print("Its neighbors:", mesh.vertex_neighbors(top))

scene = Scene()
scene.add(mesh)
scene.add(peak)
a = scene.draw()
```

The geometry shows up on the `a` output; the printed values appear on `out`.

A mesh is vertices and faces with their connections: from any vertex you can walk to its neighbors, edges and faces. Each vertex, edge and face also stores attributes. The coordinates are attributes too, which is why the script sets `z` directly. Add your own the same way, for example `mesh.vertex_attribute(vertex, "load", 1.5)`.

Measurements of the whole mesh, such as `area` and `volume`, are properties; queries about one element, such as `mesh.face_area(face)`, are methods.
