---
title: COMPAS 2.15.0
description: "9 changes."
date: 2025-11-12
type: Release
image: /news/releases/compas-2-15-0.webp
author: COMPAS Association
---

### Added

* Added `compas_rhino.install_with_pip` with corresponding command line utility `install_in_rhino`.
* Added support for `.stp` file extension in addition to `.step` for `RhinoBrep.from_step()` and `RhinoBrep.to_step()` methods.
* Added `volume()` method to `compas.datastructures.Mesh` for computing the volume of closed meshes using signed volume of triangles.
* Added functions `warning`, `message`, `error` and `remark` to `compas_ghpython`.

### Changed

* Updated minimum library version to `2.14.1` in Rhino8 GH components.
* Changed name of YAK package from `bluejay` to `compas`.
* Fixed broken `scaled()` method in `Sphere`, `Cylinder`, and `Capsule` classes by overriding to accept uniform scaling factor.
* Fixed bug in `compas.geometry.PlanarSurface`.
* Fixed bug in `Curve.offset()` in `compas_rhino`.

[Full release notes on GitHub](https://github.com/compas-dev/compas/releases/tag/v2.15.0){target="_blank" rel="noopener"}
