---
title: COMPAS 3.0.0
description: "109 changes."
date: 2026-12-09
type: Release
image: /news/releases/compas-3-0-0.webp
author: COMPAS Association
---

### Added

* Added optional sibling indices when inserting scene objects and tree nodes.
* Added `compas.scene.register_scene_context_detector` so `Scene()` detects the
  running visualisation context again when several are registered in one
  process, such as Rhino and Grasshopper. `detect_current_context` is public.

* Added plain JSON interchange methods on `Brep` with explicit reader and
  writer selection and a packaged version 1 BRep schema.
* Added `brep_json_context` to select a receiving codec and declare model
  units for standalone and nested BReps using standard COMPAS JSON.
* Use shared `Brep.__data__` with native COMPAS geometry records for planar,
  NURBS, spherical, cylindrical, conical, and ring-toroidal face surfaces.
* Preserve vertex, edge, and face GUIDs and attribute dictionaries in BRep JSON.
* Added backend-neutral text, arrow, and fixed or associative distance
  annotations to `compas.scene`.
* Added an ordered scene-scoped annotation collection and durable distance
  styles with color, line width, text size, arrow size, and label offset.
* Added optional durable label background colors and nonnegative logical-pixel
  padding for text and distance annotation entries.
* Added durable world-space distance-dimension layouts with signed offsets and
  optional plane normals.
* Added durable, reference-only scene objects with declarative persistent-state
  fields, explicit data rebinding, inspectable unresolved references, and
  hierarchy-only scene nodes.
* Added stable semantic scene objects for shapes, surfaces, frames, planes, and
  vectors, with backend-neutral discretization and display state.
* Added MRO-composed editable scene-state fields, narrowly scoped non-state
  declarations, and data-only mutation callbacks for contextual object editors.
* Exposed scene-object visibility and base color through the editable attribute
  API used by scene editors.
* Added a verified Linux Python 3.12 candidate wheel artifact for framework-wide pre-release integration.
* Added the public `compas.typing` structural vocabulary with NumPy-aware `PointLike`, `VectorLike`, collection, and neutral `VerticesFaces` aliases.
* Added the PEP 561 `py.typed` marker and installed-wheel static-consumer verification.
* Added structural validation for polygonization, ephemeral `Tessellation` buffers, mixed-face triangulation, and planar Delaunay triangulation.
* Added producer-specific `to_polygonal_surface` and exactly composed `to_tessellation` conversions for structured shapes and untrimmed surfaces.
* Added `quad_diagonal` to structured tessellation and polygonal surface triangulation to select consistent quad splits.
* Added named polygon triangulators, including explicit projected ear clipping for bounded near-planar polygons and minimum-area dynamic programming for twisted 3D polygons.
* Added parameter-derived continuous AABBs for analytic shapes and surfaces, minimum-volume OBBs where established, and certified conservative control-net bounds for positive-weight NURBS surfaces.
* Added `LineCurve` as the finite linear implementation of the shared parametric `Curve` API while keeping `Line` as a lightweight geometry primitive.
* Added pluggable line, plane, curve, surface, and BRep intersection operations returning `IntersectionResult`.
* Added `read_ply_arrays()` and `write_ply_arrays()` to read and write PLY elements with scalar properties as NumPy structured arrays, without creating a Python object per value.
* Added `GaussianSplats` for 3D Gaussian splatting, with NumPy-backed positions, scales, rotations, opacities, and spherical harmonic colors, reading and writing of the PLY layout of the reference implementation, selection, and similarity transformations that rotate the view-dependent colors with the splats.
* Added `read_spz()` and `write_spz()`, and `GaussianSplats.from_spz()` and `GaussianSplats.to_spz()`, for Gaussian splats in the SPZ format, versions 2 and 3 with the standard library and version 4 with Zstandard.

### Changed

* Standardized `to_polyline()` for Circle, Arc, Ellipse, Parabola, Hyperbola,
  Bézier, NURBS, and LineCurve. The conversion validates ordered bounds and
  segment counts, preserves open endpoints, and closes full periodic seams.
* Made `DistanceDimension.unit` and `DistanceDimension.precision` validated
  mutable properties. Unit declarations remain informational and precision
  is limited to 0–15 inclusive; rejected assignments leave the stored value
  unchanged, and neither property converts or rescales the dimension. Values
  outside the precision domain are rejected rather than clamped or truncated.
* Changed the color of newly constructed default distance-dimension styles from
  white to magenta. Explicit and serialized colors remain unchanged.
* Advanced Scene serialization to schema v5 for durable distance-dimension
  layout, with schema-v4 annotation entries receiving type-safe defaults when
  their independently loaded items are bound.
* Advanced Scene serialization to schema v6, annotation entries to schema v3,
  and dimension styles to schema v2 for independently durable extension-line
  widths. Schema-v5 styles retain their appearance by copying the legacy main
  line width to the extension-line width during migration.
* Moved annotations out of the spatial scene hierarchy into schema-v3
  `SceneAnnotation` entries. Annotation items remain independently serialized
  and bound by GUID; the former annotation `SceneObject` classes are removed.
* Made scene objects stable backend-neutral data records and replaced class
  substitution with deterministic context- and MRO-keyed `draw` and `clear`
  operations. Runtime resources remain outside durable scene objects.
* Migrated core geometry constructors and plugin contracts from private overlapping type aliases to semantic structural inputs, including copied NumPy coordinates and integral face indices.
* Added a committed uv development lock, documented direct quality commands while retaining Invoke convenience tasks, and migrated CI, release, artifact, and documentation mechanics to immutably pinned shared actions.
* Standardized numerical triangle-mesh plugin inputs and outputs on structural `(vertices, triangles)` buffers. `Tessellation` remains an ephemeral discrete representation for geometry producers and scene handoff, but is not required at numerical backend boundaries.
* Defined core triangle-mesh Gaussian curvature as the dimensionless angle deficit, using $\pi - \sum_i \theta_i$ at boundary vertices and $2\pi - \sum_i \theta_i$ at interior vertices.
* Replaced strategy-selected planar Delaunay operations with `delaunay_triangulation`, `constrained_delaunay_triangulation`, and `conforming_delaunay_triangulation`, returning structural buffers with core-owned validation.
* Replaced backend-specific `NurbsCurve` and `NurbsSurface` substitution with stable core wrappers and operation-level plugin contracts.
* Modernized internal path, URL, text-stream, and binary-stream handling and made ownership of opened resources explicit.
* Corrected variance, standard-deviation, Gram-Schmidt, determinant, inverse, matrix-decomposition, and projection edge-case behavior in `compas.linalg`.
* Removed the undocumented `Memoized` and `memoize` factorization cache API. `chofactor()` and `lufactorized()` now directly factor the supplied matrix instead of relying on a caller-provided cache key for mutable NumPy data.
* Grouped triangle-mesh algorithms in `compas.geometry.trimesh`, removed obsolete `_numpy` names, exposed useful numerical utilities, and corrected curvature, pulling, sampling, gradient, and smoothing defects.
* Standardized triangle-mesh parameter names and matrix return types, with explicit errors for meshes that cannot support area sampling or normalized cotangent weights.
* Grouped all transformation classes in `compas.geometry.transformations` while preserving their root-level public imports and serialized dtype identifiers.
* Renamed `pca_numpy` to `pca`, moved it to the canonical `pca` module, and made its numerical imports lazy.
* Consolidated the barycentric, Coons-patch, and point-tweening interpolation modules into one canonical module.
* Added built-in SciPy-interpolated scalar-field contours with Python marching-squares path extraction.
* Modernized geometry offset annotations and documentation and replaced mutable normal defaults.
* Added generic annotations and MkDocs-compatible documentation throughout `compas.itertools` while preserving lazy iterator behavior.
* Removed obsolete casts and type suppressions from glTF conversion, subdivision, JSON encoding, NumPy scalar handling, and URL retrieval. Added subclass-preserving `gltf_to_scene` overloads.
* Made scene-context selection deterministic and simplified scene serialization to store local transformations without redundant derived frames.
* Separated scene ownership into GUID-indexed data and scene-object stores plus a lightweight hierarchy tree. Scene objects resolve their represented data through the scene store and no longer serve as tree nodes.
* Made `Tree` and `TreeNode` generic and enforced cycle, parent, and tree-ownership invariants. Child collections are now immutable views and specialized node deserialization is configurable through `Tree.node_type`.
* Made graph and volmesh scene coordinate caches detect changes to ancestor transformations lazily while preserving explicitly assigned view coordinates.
* Modernized typing and MkDocs-compatible API documentation throughout `compas.scene`.
* Fixed class-level scene descriptor access and `ColorDict` assignment semantics.
* Fixed Core Scene reloads losing uniform face, edge, and vertex color overrides on meshes.
* Added explicit scene-object cache invalidation for mutations of underlying data.
* Removed the obsolete IronPython-era vendored mapping ABCs in favor of `collections.abc`.
* Standardized geometry and datastructure bounding volumes as fresh-computation `aabb` and `obb` properties returning `Box`, and removed the redundant `compute_aabb()` and `compute_obb()` API.
* Standardized whole-object measurements such as `area`, `volume`, `centroid`, `normal`, and `length` as properties across geometry and datastructures.
* Moved the configurable mesh volume calculation to `Mesh.compute_volume()`. The `Mesh.volume` property uses the default calculation on a copy.
* Removed the redundant `Polygon.bounding_box` alias in favor of the canonical `Polygon.aabb` property.
* Consolidated bounding-box algorithms in `bbox.py`, replaced `_numpy` public names with canonical unsuffixed functions, made numerical imports lazy, and modernized their annotations and documentation.
* Consolidated best-fit algorithms in `bestfit.py`, removed `_numpy` public names, made numerical imports lazy, switched the canonical plane fit to PCA, and standardized fitted radii as scalar floats.
* Consolidated hull and ICP algorithms under unsuffixed APIs, corrected convex-hull polyhedron construction and stable ICP returns, and moved optional Shapely polygon Boolean defaults into `booleans.py`.
* Added deferred topology validation to `PlanarRegion` triangulation, with clear errors for invalid boundary loops, holes outside or touching the exterior, and overlapping, touching, or nested holes.
* Added a zero-copy, triangle-only `Tessellation` result with shared vertex indexing for triangles, normals, and texture coordinates. Continuous structured geometry uses producer-specific conversion keywords, BReps use deflection keywords, and polygonal collections accept named or duck-typed triangulation callables.
* Changed `Mesh.triangulated()` to return an independent mesh of the same concrete type, preserving mesh data, existing keys and attributes, and editable topology while leaving other aggregate triangulation results as `Tessellation`.
* Removed the public tessellation and triangulation strategy hierarchies and the old `polygonize`/`tessellate` operation aliases in favor of one explicit public path per operation.
* Defined discretization as the broad category of operations producing finite representations of continuous geometry, polygonization as the persistent `PolygonalSurface` operation, and tessellation as the ephemeral indexed-triangle operation.
* Renamed the NURBS surface defining-point grid from `points` to `control_points`.
* Made shape and surface strategy arguments non-mutating and added aligned analytic normals and normalized UV coordinates to surface tessellations.
* Changed `Frame.__from_data__` to trust canonical data produced by `Frame.__data__` and copy its axes without repeating validation or orthonormalization. The same internal path now accelerates copies, world frames, and rotation-based factories whose axes are already orthonormal. Malformed serialized axes are no longer repaired during reconstruction; use `Frame(...)` for arbitrary axes that require normalization and orthogonalization.
* Cached successful COMPAS JSON dtype resolution and consolidated unavailable dtype failures into a single `DecoderError` path.
* Scoped the COMPAS JSON `minimal` option to each `DataEncoder` instance instead of sharing mutable global state between serialization calls.
* Simplified `Data` pickle state by removing the redundant embedded COMPAS JSON representation.
* Preserved explicitly assigned empty `Data.name` values; only `None` now selects the class-name default.
* Renamed `Tolerance.units` to `Tolerance.unit` to better reflect the documented property.
* Replaced legacy pluggable marker attributes with the typed plugin metadata used by the current dispatcher.
* Added Pyright to the development checks and CI, and resolved the remaining core-package type errors.
* Replaced the deprecated SciPy distance-matrix helper used by point-cloud nearest-neighbor queries.
* Fixed `Surface.to_tessellation()` for surfaces with poles or apexes, such as `SphericalSurface` and `ConicalSurface`, by collapsing their degenerate grid cells to triangles.
* Restored Python 3.9 support so that COMPAS 3 runs in Rhino 8 and Grasshopper. Annotations use `typing.Union`, `TypeAlias` assignments, and `typing_extensions`, and plugin discovery uses `importlib_metadata` on Python 3.9.
* Deferred SciPy imports in `compas.linalg` and `compas.geometry` to the operations that use SciPy, so importing geometry no longer loads SciPy.
* Defined `__all__` for the top-level `compas` package, added annotations to `compas.get()` and `compas.get_bunny()`, and corrected their documentation, including the remote URL used for samples that are not installed.
* Made the `frame` setters of shapes, curves, and surfaces raise a descriptive `TypeError` for values other than a `Frame` or `None`, instead of an `AttributeError` about `copy`.
* Fixed extension point identifiers losing a slash of the URL scheme, such as `https:/plugins.compas.dev/booleans/...`.
* Made `ColorDict` and `Hyperbola` read data written by COMPAS 2. COMPAS 2 hyperbolas are read as their branch on the positive x-axis.
* Deferred the `mapbox_earcut` import to ear-clipping triangulation, so that importing `compas.geometry` works without the compiled extension.

### Removed

* Removed the documentation examples that drew with `compas_viewer`.
* Removed the sample data files from the release distributions. `compas.get()` falls back to their remote URLs.
* Removed the private `compas._typing` module and its ambiguous coordinate and tuple-valued mesh aliases.
* Removed implicit and misspelled tessellation conversions, scalar resolution overrides, and implicit quad splitting in favor of explicit producer controls, named triangulators, and result types.
* Removed the unsupported core triangle-mesh mean and principal curvature plugin contracts and the obsolete tessellation-specific pluggable decorator.
* Removed stored shape and surface resolution state, derived discretization caches, generic sampled geometry properties, `Shape.to_vertices_and_faces()`, and `Mesh.from_shape()`.
* Removed unused runtime tessellation capability discovery and speculative approximation-error schemas.
* Removed `Shape.to_polyhedron()` because `Polyhedron` represents a validated closed solid rather than the generic polygonal discretization of a shape. Use `to_polygonal_surface()`, `to_tessellation()`, or convert the result to a mesh.
* Removed the private `compas._os` compatibility module and its obsolete Python 2, IronPython, CAD-host, Conda-bootstrapper, and Windows elevation helpers.
* Removed the deprecated `compas.linalg.close` and `compas.linalg.allclose` helpers in favor of `TOL.is_close` and `TOL.is_allclose`.
* Removed the `compas.rpc` package and the `compas_rpc` command-line entry point.
* Replaced the unused `quadmesh_planarize_none.py` fallback module with a built-in default implementation of `quadmesh_planarize`.
* Removed the redundant `Data.__clstype__` class identifier hook; `Data.__dtype__` remains the canonical serialized dtype identifier.
* Removed unused sequence coercion and concrete-type validation helpers from `compas.data`.
* Removed the obsolete Python 2 `izip_longest` fallback and commented-out random-selection recipes from `compas.itertools`.
* Removed the Python 2 `urllib.urlretrieve` fallback.
* Removed the obsolete pre-Python-3.6 scene descriptor metaclass compatibility layer.

[Full release notes on GitHub](https://github.com/compas-dev/compas/releases/tag/v3.0.0){target="_blank" rel="noopener"}
