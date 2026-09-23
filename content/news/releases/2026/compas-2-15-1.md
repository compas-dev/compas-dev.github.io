---
title: COMPAS 2.15.1
description: "6 changes."
date: 2026-03-19
type: Release
image: /news/releases/compas-2-15-1.webp
author: COMPAS Association
---

### Added

* Added `TOL.update()` method for explicit global state modification. 
* Added `TOL.temporary()` context manager for scoped changes.
* Added missing implementation of `Brep.to_polygons()` in `compas_rhino.geometry.RhinoBrep`.

### Changed

* Changed `Tolerance` class to no longer use singleton pattern. `Tolerance()` now creates independent instances instead of returning the global `TOL`. 
* Renamed `Tolerance.units` to `Tolerance.unit` to better reflect the documented properties. Left `units` with deprecation warning.
* Fixed `NotImplementedErorr` when calling `BrepLoop.vertices`.

[Full release notes on GitHub](https://github.com/compas-dev/compas/releases/tag/v2.15.1){target="_blank" rel="noopener"}
