---
title: Planes and frames
description: Place geometry with frames and draw it in Rhino
headline: Examples
---

A plane is a point and a normal. A frame adds two axes, which makes it a full local coordinate system. This example builds a box on the world XY frame, moves it onto a tilted frame and draws both in the Rhino document.

## The script

Open the `ScriptEditor` and run:

```python [planes_and_frames.py]
#! python3
# r: compas, compas_rhino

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
scene.draw()
```

`Frame(point, xaxis, yaxis)` normalizes the axes and makes them perpendicular, so they don't need to be unit length. `from_frame_to_frame` maps one frame onto another; anything placed on the source frame lands on the target the same way.
