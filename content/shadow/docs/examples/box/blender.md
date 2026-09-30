---
title: Making a box
description: Make a simple box and draw it in Blender
headline: Examples
---

This example builds a box, turns it into a mesh and draws it in Blender through the COMPAS scene.

## The script

Open the **Scripting** workspace, create a new text block and run:

```python [box.py]
from compas.geometry import Box, Frame
from compas.scene import Scene

box = Box(1, 2, 3, frame=Frame.worldXY())
mesh = box.to_mesh()

scene = Scene()
scene.add(mesh)
scene.draw()
```

The scene detects that it runs inside Blender and adds the mesh as an object.
