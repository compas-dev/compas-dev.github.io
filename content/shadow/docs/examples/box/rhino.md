---
title: Making a box
description: Make a simple box and draw it in Rhino
headline: Examples
---

This example builds a box, turns it into a mesh and draws it in the Rhino document through the COMPAS scene.

## The script

Open the `ScriptEditor` and run:

```python [box.py]
#! python3
# r: compas

from compas.geometry import Box, Frame
from compas.scene import Scene

box = Box(1, 2, 3, frame=Frame.worldXY())
mesh = box.to_mesh()

scene = Scene()
scene.add(mesh)
scene.draw()
```

The scene detects that it runs inside Rhino and adds the mesh to the document.
