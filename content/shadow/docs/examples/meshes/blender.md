---
title: Working with meshes
description: Build a mesh, change and query it, and draw it in Blender
headline: Examples
---

Meshes are the everyday geometry of COMPAS: what CAD tools draw, what solvers take in, and what most analysis works on. This example builds a grid, shapes it into a vault, queries it and draws it in Blender.

## The script

Open the **Scripting** workspace, create a new text block and run:

```python [meshes.py]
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
scene.draw()
```

The printed values appear in the terminal Blender was started from, or in **Window ‣ Toggle System Console** on Windows.

A mesh is vertices and faces with their connections: from any vertex you can walk to its neighbors, edges and faces. Each vertex, edge and face also stores attributes. The coordinates are attributes too, which is why the script sets `z` directly. Add your own the same way, for example `mesh.vertex_attribute(vertex, "load", 1.5)`.

Measurements of the whole mesh, such as `area` and `volume`, are properties; queries about one element, such as `mesh.face_area(face)`, are methods.
