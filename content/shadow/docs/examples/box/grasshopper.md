---
title: Making a box
description: Make a simple box and output it in Grasshopper
headline: Examples
---

This example builds a box, turns it into a mesh and outputs it from a Grasshopper component through the COMPAS scene.

## The script

Paste this into a **Python 3 Script** component:

```python
#! python3
# r: compas

from compas.geometry import Box, Frame
from compas.scene import Scene

box = Box(1, 2, 3, frame=Frame.worldXY())
mesh = box.to_mesh()

scene = Scene()
scene.add(mesh)
a = scene.draw()
```

In Grasshopper the scene returns Rhino geometry instead of baking it, so the mesh shows up on the `a` output.
