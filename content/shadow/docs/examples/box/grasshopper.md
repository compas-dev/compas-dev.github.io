---
title: Making a box
description: Make a box, move it, and output it in Grasshopper
headline: Examples
---

This example builds a box, rotates and moves it, turns it into a mesh and outputs it from a Grasshopper component through the COMPAS scene.

## The script

Paste this into a **Python 3 Script** component:

```python
#! python3
# r: compas, compas_ghpython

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
a = scene.draw()
```

In Grasshopper the scene returns Rhino geometry instead of baking it, so the mesh shows up on the `a` output.

Transformations are 4x4 matrices. Combine them with `*`; the right-hand one applies first, so the box rotates about the world origin and then moves.
