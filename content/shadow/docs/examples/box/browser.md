---
title: Making a box
description: Make a box, move it, and draw it in the browser
headline: Examples
---

This example builds a box, rotates and moves it, turns it into a mesh and draws it in the browser with COMPAS ThreeJS.

## The script

Run it here, or save it as `main.py` next to the page from [Installation](/docs/overview/installation?env=browser) and reload that page:

::run-in-browser
```python [main.py]
import math
from compas.geometry import Box, Frame, Rotation, Translation
from compas_pb import pb_dump_bts

box = Box(1, 2, 3, frame=Frame.worldXY())

T = Translation.from_vector([5, 0, 0])
R = Rotation.from_axis_and_angle([0, 0, 1], math.radians(45))
box.transform(T * R)

mesh = box.to_polygonal_surface().to_mesh()

pb_dump_bts(mesh)
```
::

The last line is the result: `pb_dump_bts` serializes the mesh, and the page hands those bytes to the viewer. Drag to orbit and scroll to zoom.

Transformations are 4x4 matrices. Combine them with `*`; the right-hand one applies first, so the box rotates about the world origin and then moves.
