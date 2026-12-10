---
title: "COMPAS 3 is out"
description: "The new major release: leaner, typed, Python 3 only, and ready for Rhino, Grasshopper, Blender and the browser."
date: "2026-12-10"
type: "Announcement"
image: "/news/announcements/compas-3.webp"
author: "COMPAS Association"
featured: true
---

**COMPAS 3 is here!** 🚀

It's the first major release since COMPAS 2, and it clears out a lot of history: the compatibility code for Python 2 and IronPython is gone, functionality has moved to the module where it belongs, and the API is more consistent throughout. The core devs will present it at the [COMPAS DEV EOF](/news/events/2026/compas-dev-eof-2026) on 11 December.

### What's new

- **Python 3 only.** COMPAS 3 runs on CPython 3.9 and newer. In Rhino 8 and Grasshopper it uses the Python 3 script editor and component; IronPython is no longer supported.
- **Integrations as their own packages.** `compas_rhino`, `compas_ghpython` and `compas_blender` now live in their own repositories and install next to `compas`. In Blender, COMPAS is an extension with everything bundled.
- **Typed.** COMPAS ships type information, so editors and type checkers understand your code.
- **Leaner.** Importing COMPAS no longer loads SciPy; heavy dependencies load when a function needs them. That's also why COMPAS now runs in a web page, with Python in the browser: try the [examples](/docs/examples/box?env=browser) right in the docs.
- **Consistent geometry.** Measurements read the same everywhere, as properties (`box.volume`, `mesh.area`), shapes and surfaces turn into polygonal surfaces or tessellations explicitly, and NURBS and Breps are core classes backed by plugins, with a shared Brep interchange format.
- **A new scene.** Scenes are stable, backend-neutral data, with annotations and distance dimensions.
- **And more:** Gaussian splats with PLY and SPZ files, file readers that take paths, URLs and streams, and plugins declared as entry points.

Every change is listed in the [COMPAS 3.0.0 release notes](/news/releases/2026/compas-3-0-0).

### Get it

Install or update it as always, for example with `pip install --upgrade compas`. The [installation guide](/docs/overview/installation) covers Python, Rhino, Grasshopper, Blender and the browser.

### Upgrading

COMPAS 3 reads JSON written by COMPAS 2, so your data comes along. Code needs some changes: the [upgrade guide](https://compas.dev/compas/latest/getting-started/migration/) lists what changed and what to use instead.

Questions and feedback are welcome on the [forum](https://forum.compas-framework.org/).
