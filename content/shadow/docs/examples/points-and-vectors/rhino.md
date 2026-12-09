---
title: Points and vectors
description: Build points and vectors, combine them, and draw them in Rhino
headline: Examples
---

Points are locations, vectors are directions with a length. This example builds both, uses the cross product to find a perpendicular direction, and draws everything as a point and lines in the Rhino document.

## The script

Open the `ScriptEditor` and run:

```python [points_and_vectors.py]
#! python3
# r: compas, compas_rhino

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
scene.draw()
```

A point plus a vector gives a point; a point minus a point gives a vector. `cross` returns a vector perpendicular to both inputs, here the world Z axis. `dot`, `angle` and `length` cover the rest of everyday vector maths.
