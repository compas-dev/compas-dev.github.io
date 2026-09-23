---
title: COMPAS 2.9.1
description: New Release 2.9.1
date: 2025-02-06
type: Release
image: /news/releases/compas-2-9-1.webp
author: COMPAS Association
---

### Added

* Added method `frame_at` to `compas.geometry.BrepFace`.
* Added method `frame_at` to `compas_rhino.geometry.RhinoBrepFace`.
* Added property `is_reversed` to `compas.geometry.BrepFace`.
* Added property `is_reversed` to `compas_rhino.geometry.RhinoBrepFace`.

### Changed

* Fixed publish to YAK via CI workflow.
* Added selector for `test` and `prod` to CI workflow.
* Fixed `AttributeError` in `compas.data.DataEncoder.default` due to `np.float_` no longer being available in `numpy&gt;=2`.

### Removed
