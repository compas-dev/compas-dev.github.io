---
title: Making a box
description: Make a box, move it, and draw it in Rhino
headline: Examples
---

This example builds a box, rotates and moves it, turns it into a mesh and draws it in the Rhino document through the COMPAS scene.

## The script

Open the `ScriptEditor` and run:

```python [box.py]
#! python3
# r: compas, compas_rhino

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

The scene detects that it runs inside Rhino and adds the mesh to the document.

Transformations are 4x4 matrices. Combine them with `*`; the right-hand one applies first, so the box rotates about the world origin and then moves.
