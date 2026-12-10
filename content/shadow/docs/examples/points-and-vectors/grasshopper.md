---
title: Points and vectors
description: Build points and vectors, combine them, and output them in Grasshopper
headline: Examples
---

Points are locations, vectors are directions with a length. This example builds both, uses the cross product to find a perpendicular direction, and outputs everything as a point and lines from a Grasshopper component.

## The script

Paste this into a **Python 3 Script** component:

```python
#! python3
# r: compas, compas_ghpython

from compas.geometry import Line, Point, Vector
from compas.scene import Scene

origin = Point(0, 0, 0)
u = Vector(1, 0, 0)
v = Vector(1, 1, 0)

w = u.cross(v)      # perpendicular to u and v
angle = u.angle(v)  # radians
print(w, angle)

scene = Scene()
scene.add(origin)
for vector in (u, v, w):
    scene.add(Line(origin, origin + vector))
a = scene.draw()
```

The geometry shows up on the `a` output; the printed values appear on `out`.

A point plus a vector gives a point; a point minus a point gives a vector. `cross` returns a vector perpendicular to both inputs, here the world Z axis. `dot`, `angle` and `length` cover the rest of everyday vector maths.
