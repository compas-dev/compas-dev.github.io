---
title: Planes and frames
description: Place geometry with frames and output it in Grasshopper
headline: Examples
---

A plane is a point and a normal. A frame adds two axes, which makes it a full local coordinate system. This example builds a box on the world XY frame, moves it onto a tilted frame and outputs both from a Grasshopper component.

## The script

Paste this into a **Python 3 Script** component:

```python
#! python3
# r: compas, compas_ghpython

from compas.geometry import Box, Frame, Plane, Transformation
from compas.scene import Scene

plane = Plane([0, 0, 0], [0, 0, 1])
source = Frame.from_plane(plane)
target = Frame([4, 2, 1], [1, 1, 0], [-1, 1, 1])

box = Box(1, 1, 2, frame=source)
X = Transformation.from_frame_to_frame(source, target)
moved = box.transformed(X)

meshes = [shape.to_polygonal_surface().to_mesh() for shape in (box, moved)]

scene = Scene()
for obj in (source, target, *meshes):
    scene.add(obj)
a = scene.draw()
```

The frames and both boxes show up on the `a` output.

`Frame(point, xaxis, yaxis)` normalizes the axes and makes them perpendicular, so they don't need to be unit length. `from_frame_to_frame` maps one frame onto another; anything placed on the source frame lands on the target the same way.
