---
title: Making a box
description: Make a box, move it, and draw it in Blender
headline: Examples
---

This example builds a box, rotates and moves it, turns it into a mesh and draws it in Blender through the COMPAS scene.

## The script

Open the **Scripting** workspace, create a new text block and run:

```python [box.py]
import math
from compas.geometry import Box, Frame, Rotation, Translation
from compas.scene import Scene

box = Box(1, 2, 3, frame=Frame.worldXY())

T = Translation.from_vector([5, 0, 0])
R = Rotation.from_axis_and_angle([0, 0, 1], math.radians(45))
box.transform(T * R)

mesh = box.to_polygonal_surface().to_mesh()

scene = Scene()
scene.add(mesh)
scene.draw()
```

The scene detects that it runs inside Blender and adds the mesh as an object.

Transformations are 4x4 matrices. Combine them with `*`; the right-hand one applies first, so the box rotates about the world origin and then moves.
