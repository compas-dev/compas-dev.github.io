---
title: Points and vectors
description: Build points and vectors, combine them, and draw them in the browser
headline: Examples
---

Points are locations, vectors are directions with a length. This example builds both, uses the cross product to find a perpendicular direction, and draws everything as a point and lines in the browser. See [Making a box](/docs/examples/box?env=browser) for how the result reaches the viewer.

## The script

::run-in-browser
```python [main.py]
from compas.geometry import Line, Point, Vector
from compas_pb import pb_dump_bts

origin = Point(0, 0, 0)
u = Vector(1, 0, 0)
v = Vector(1, 1, 0)

w = u.cross(v)      # perpendicular to u and v
angle = u.angle(v)  # radians
print(w, angle)

lines = [Line(origin, origin + vector) for vector in (u, v, w)]
pb_dump_bts([origin, *lines])
```
::

A point plus a vector gives a point; a point minus a point gives a vector. `cross` returns a vector perpendicular to both inputs, here the world Z axis. `dot`, `angle` and `length` cover the rest of everyday vector maths.
