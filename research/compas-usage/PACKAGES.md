# Mission Control package analysis

Source: [Mission Control](https://compas.dev/mission-control/), [fleet JSON](https://compas.dev/mission-control/data.json), generated **2026-09-23T07:38:24Z**. Full unmodified snapshot is in `raw/mission-control/data.json`.

**73 tracked repositories**, not 73 installable end-user packages. Status: {'active': 71, 'archived': 2}. Staleness: {'fresh': 27, 'dormant': 21, 'aging': 15, 'stale': 10}. COMPAS 2 detector: {'n/a': 16, 'adopted': 40, 'unknown': 16, 'not-adopted': 1}.

The detector reports declared metadata/patterns, not runtime validation. `unknown` is not incompatibility; `active` means not archived, not necessarily maintained. Staleness alone is not a software-quality judgment. Core and non-Python tools can legitimately be `n/a`.

| Category | Repositories |
| --- | --- |
| acoustics | 1 |
| ai | 1 |
| core | 2 |
| fabrication | 9 |
| fea | 2 |
| geometry | 13 |
| structures | 20 |
| template | 2 |
| timber | 5 |
| tooling | 11 |
| viz | 6 |
| xr | 1 |


## Website implications

- Lead with workflows: structural form finding, timber joinery, robot planning/control, printed formwork, and XR-assisted assembly. Link each to a real case below.
- Core geometry integrations (CGAL, OCC, libigl, Gmsh, IFC) are enabling infrastructure; avoid presenting wrapper availability as a built-project testimonial.
- The strongest bridges from packages to evidence here are COMPAS Timber → Caschlatsch/CadavreExquis; Slicer/RRC → Eggshell; TNA → HiLo; CRA → physical shell/stability studies; FAB/XR → human–robot cooperation.
- `compas_fea` and `compas_view2` are archived in this snapshot. Preserve their historical citations; direct new-user evaluation to `compas_fea2` and `compas_viewer` after checking suitability.
- `compas_wood` is a significant external omission from this Mission Control fleet: EPFL documents use in Tour Sportive Bruxelles. Historical `compas_fofin` and project-specific `compas_3dec` names also occur in literature; do not silently rename them to modern packages.
- Tooling/templates belong in developer resources, rather than the main application showcase. Several records lack descriptions; provide an editorial description before exposing them on the website.

## Complete inventory

| Package | Category | Status / staleness | COMPAS 2 | Release | Evidence IDs | Website treatment |
| --- | --- | --- | --- | --- | --- | --- |
| [compas-dev/compas](https://github.com/compas-dev/compas) | core | active / fresh | n/a | 2.15.1 | hilo-roof, hilo-floors, striatus, striatus-analysis, cra, lca, brick-design, manis, epfl-workflow, epfl-automation, caa, human-robot-teams, tum-thesis, learn, princeton-unplanned, robotic-lacing, jax-fdm, woodwind-citation, tailored-knit, mit-planning, bartlett-tensinet, cloud-cities, hilo-built, nonplanar-bifurcating, adaptive-plaster, seismic-towers, new-analog, tie-knot, ppe-inserts, zerowaste-paper | Feature with linked usage evidence |
| [compas-dev/compas_framework](https://github.com/compas-dev/compas_framework) | core | active / dormant | adopted | 0.1.3 | — | Package catalogue; obtain project-specific evidence before showcase |
| [gramaziokohler/antikythera](https://github.com/gramaziokohler/antikythera) | fabrication | active / fresh | adopted | 0.5.1 | — | Package catalogue; obtain project-specific evidence before showcase |
| [BRG-research/compas_cnc](https://github.com/BRG-research/compas_cnc) | fabrication | active / aging | adopted | 0.1.1 | — | Package catalogue; obtain project-specific evidence before showcase |
| [compas-dev/compas_eve](https://github.com/compas-dev/compas_eve) | fabrication | active / fresh | adopted | 2.4.0 | — | Package catalogue; obtain project-specific evidence before showcase |
| [compas-dev/compas_fab](https://github.com/compas-dev/compas_fab) | fabrication | active / fresh | adopted | 2.0.1 | impact-printing, human-robot-teams, tum-thesis, learn, remote-robotic, princeton-unplanned, robotic-lacing, woodwind-citation, mit-planning, bartlett-fabricate, truss-trash, adaptive-plaster, rl-spanning, new-analog, tie-knot, zerowaste-paper | Feature with linked usage evidence |
| [petrasvestartas/compas_nest](https://github.com/petrasvestartas/compas_nest) | fabrication | active / fresh | adopted | 0.1.1.post5 | — | Package catalogue; obtain project-specific evidence before showcase |
| [compas-dev/compas_robots](https://github.com/compas-dev/compas_robots) | fabrication | active / aging | adopted | 1.0.1 | — | Package catalogue; obtain project-specific evidence before showcase |
| [compas-rrc/compas_rrc](https://github.com/compas-rrc/compas_rrc) | fabrication | active / fresh | n/a | 2.0.0 | sandskript, imprinting-concrete, hollow-core, eggshell-pavilion, ribbed-slabs, remote-robotic, zerowaste-paper | Feature with linked usage evidence |
| [compas-dev/compas_slicer](https://github.com/compas-dev/compas_slicer) | fabrication | active / stale | adopted | 0.7.0 | composite-facades, eggshell-pavilion, ribbed-slabs, nonplanar-bifurcating | Feature with linked usage evidence |
| [USI-FMAA/digital_casting_system](https://github.com/USI-FMAA/digital_casting_system) | fabrication | active / dormant | unknown | 0.1.5 | — | Package catalogue; obtain project-specific evidence before showcase; compatibility needs confirmation |
| [gramaziokohler/compas_cadwork](https://github.com/gramaziokohler/compas_cadwork) | timber | active / fresh | adopted | 1.0.0 | — | Package catalogue; obtain project-specific evidence before showcase |
| [gramaziokohler/compas_timber](https://github.com/gramaziokohler/compas_timber) | timber | active / fresh | adopted | 2.2.0 | caschlatsch, cadavre-exquis, ukraine-timber, timber-connections | Feature with linked usage evidence |
| [gramaziokohler/compas_timber_pb](https://github.com/gramaziokohler/compas_timber_pb) | timber | active / dormant | n/a | 0.2.0 | — | Package catalogue; obtain project-specific evidence before showcase |
| [MAS-dfab/easyhops](https://github.com/MAS-dfab/easyhops) | timber | active / aging | adopted | — | — | Package catalogue; obtain project-specific evidence before showcase |
| [gramaziokohler/timber_design](https://github.com/gramaziokohler/timber_design) | timber | active / fresh | n/a | 0.3.1 | — | Package catalogue; obtain project-specific evidence before showcase |
| [gramaziokohler/compas_brep](https://github.com/gramaziokohler/compas_brep) | geometry | active / fresh | adopted | 0.4.0 | — | Package catalogue; obtain project-specific evidence before showcase |
| [compas-dev/compas_cgal](https://github.com/compas-dev/compas_cgal) | geometry | active / aging | unknown | 0.10.0 | — | Package catalogue; obtain project-specific evidence before showcase; compatibility needs confirmation |
| [compas-dev/compas_gmsh](https://github.com/compas-dev/compas_gmsh) | geometry | active / stale | unknown | 0.4.6 | — | Package catalogue; obtain project-specific evidence before showcase; compatibility needs confirmation |
| [compas-dev/compas_ifc](https://github.com/compas-dev/compas_ifc) | geometry | active / aging | adopted | 2.1.0 | — | Package catalogue; obtain project-specific evidence before showcase |
| [compas-dev/compas_libigl](https://github.com/compas-dev/compas_libigl) | geometry | active / aging | adopted | 0.7.6 | — | Package catalogue; obtain project-specific evidence before showcase |
| [petrasvestartas/compas_manifold](https://github.com/petrasvestartas/compas_manifold) | geometry | active / fresh | adopted | 0.1.0 | — | Package catalogue; obtain project-specific evidence before showcase |
| [compas-dev/compas_nurbs](https://github.com/compas-dev/compas_nurbs) | geometry | active / stale | adopted | 0.2.0 | — | Package catalogue; obtain project-specific evidence before showcase |
| [compas-dev/compas_occ](https://github.com/compas-dev/compas_occ) | geometry | active / fresh | unknown | 1.5.0 | — | Package catalogue; obtain project-specific evidence before showcase; compatibility needs confirmation |
| [petrasvestartas/compas_occt](https://github.com/petrasvestartas/compas_occt) | geometry | active / fresh | adopted | 0.1.20 | — | Package catalogue; obtain project-specific evidence before showcase |
| [compas-dev/compas_shapeop](https://github.com/compas-dev/compas_shapeop) | geometry | active / dormant | adopted | 0.1.2 | — | Package catalogue; obtain project-specific evidence before showcase |
| [blockresearchgroup/compas_skeleton](https://github.com/BlockResearchGroup/compas_skeleton) | geometry | active / dormant | adopted | 2.0.1 | — | Package catalogue; obtain project-specific evidence before showcase |
| [compas-dev/compas_triangle](https://github.com/compas-dev/compas_triangle) | geometry | active / dormant | adopted | 1.2.1 | — | Package catalogue; obtain project-specific evidence before showcase |
| [compas-dev/compas_usd](https://github.com/compas-dev/compas_usd) | geometry | active / stale | adopted | — | — | Package catalogue; obtain project-specific evidence before showcase |
| [blockresearchgroup/compas-FoFin](https://github.com/BlockResearchGroup/compas-FoFin) | structures | active / dormant | adopted | 0.15.3 | — | Package catalogue; obtain project-specific evidence before showcase |
| [blockresearchgroup/compas-IGS](https://github.com/BlockResearchGroup/compas-IGS) | structures | active / dormant | adopted | 0.2.1 | — | Package catalogue; obtain project-specific evidence before showcase |
| [blockresearchgroup/compas-Masonry](https://github.com/BlockResearchGroup/compas-Masonry) | structures | active / fresh | adopted | 0.4.2 | — | Package catalogue; obtain project-specific evidence before showcase |
| [blockresearchgroup/compas-RV](https://github.com/BlockResearchGroup/compas-RV) | structures | active / fresh | adopted | 0.11.0 | — | Package catalogue; obtain project-specific evidence before showcase |
| [blockresearchgroup/compas_3gs](https://github.com/BlockResearchGroup/compas_3gs) | structures | active / dormant | unknown | 0.6.0 | — | Package catalogue; obtain project-specific evidence before showcase; compatibility needs confirmation |
| [blockresearchgroup/compas_ags](https://github.com/BlockResearchGroup/compas_ags) | structures | active / dormant | unknown | 1.3.3 | — | Package catalogue; obtain project-specific evidence before showcase; compatibility needs confirmation |
| [blockresearchgroup/compas_assembly](https://github.com/BlockResearchGroup/compas_assembly) | structures | active / dormant | adopted | 0.7.1 | striatus-analysis, human-robot-teams | Feature with linked usage evidence |
| [blockresearchgroup/compas_bender](https://github.com/BlockResearchGroup/compas_bender) | structures | active / dormant | adopted | 0.1.1 | — | Package catalogue; obtain project-specific evidence before showcase |
| [arpastrana/compas_cem](https://github.com/arpastrana/compas_cem) | structures | active / aging | adopted | 0.8.6 | cem | Feature with linked usage evidence |
| [blockresearchgroup/compas_cra](https://github.com/BlockResearchGroup/compas_cra) | structures | active / fresh | unknown | 0.8.0 | cra, leeds-shells | Feature with linked usage evidence; compatibility needs confirmation |
| [blockresearchgroup/compas_dem](https://github.com/BlockResearchGroup/compas_dem) | structures | active / fresh | adopted | 0.6.0 | compas-masonry-paper | Feature with linked usage evidence |
| [blockresearchgroup/compas_dr](https://github.com/BlockResearchGroup/compas_dr) | structures | active / dormant | adopted | 0.3.1 | — | Package catalogue; obtain project-specific evidence before showcase |
| [blockresearchgroup/compas_fd](https://github.com/BlockResearchGroup/compas_fd) | structures | active / dormant | unknown | 0.5.4 | — | Package catalogue; obtain project-specific evidence before showcase; compatibility needs confirmation |
| [blockresearchgroup/compas_lca](https://github.com/BlockResearchGroup/compas_lca) | structures | active / aging | adopted | 1.0.2 | — | Package catalogue; obtain project-specific evidence before showcase |
| [blockresearchgroup/compas_lmgc90](https://github.com/BlockResearchGroup/compas_lmgc90) | structures | active / fresh | adopted | 0.1.11 | — | Package catalogue; obtain project-specific evidence before showcase |
| [blockresearchgroup/compas_model](https://github.com/BlockResearchGroup/compas_model) | structures | active / stale | unknown | 0.9.3 | — | Package catalogue; obtain project-specific evidence before showcase; compatibility needs confirmation |
| [blockresearchgroup/compas_rbe](https://github.com/BlockResearchGroup/compas_rbe) | structures | active / dormant | unknown | 0.1.2rc0 | compas-masonry-paper | Feature with linked usage evidence; compatibility needs confirmation |
| [blockresearchgroup/compas_tna](https://github.com/BlockResearchGroup/compas_tna) | structures | active / fresh | unknown | 0.9.0 | hilo-floors, striatus-analysis, compas-masonry-paper | Feature with linked usage evidence; compatibility needs confirmation |
| [blockresearchgroup/compas_tno](https://github.com/BlockResearchGroup/compas_tno) | structures | active / fresh | unknown | 0.4.0 | — | Package catalogue; obtain project-specific evidence before showcase; compatibility needs confirmation |
| [arpastrana/jax_fdm](https://github.com/arpastrana/jax_fdm) | structures | active / fresh | adopted | 0.14.1 | jax-fdm | Feature with linked usage evidence |
| [compas-dev/compas_fea](https://github.com/compas-dev/compas_fea) | fea | archived / dormant | not-adopted | 0.3.3 | manis, manis-vault, epfl-workflow, epfl-caadria, seismic-towers | Historical reference; do not recommend as current entry point |
| [compas-dev/compas_fea2](https://github.com/compas-dev/compas_fea2) | fea | active / stale | adopted | 0.2.1 | — | Package catalogue; obtain project-specific evidence before showcase |
| [compas-dev/compas_notebook](https://github.com/compas-dev/compas_notebook) | viz | active / stale | unknown | 0.11.0 | — | Package catalogue; obtain project-specific evidence before showcase; compatibility needs confirmation |
| [compas-dev/compas_plotter](https://github.com/compas-dev/compas_plotter) | viz | active / aging | adopted | 1.0.1 | — | Package catalogue; obtain project-specific evidence before showcase |
| [compas-dev/compas_threejs](https://github.com/compas-dev/compas_threejs) | viz | active / fresh | unknown | 1.1.1 | — | Package catalogue; obtain project-specific evidence before showcase; compatibility needs confirmation |
| [compas-dev/compas_threejs_ts](https://github.com/compas-dev/compas_threejs_ts) | viz | active / fresh | n/a | 1.3.0 | — | Package catalogue; obtain project-specific evidence before showcase |
| [compas-dev/compas_view2](https://github.com/compas-dev/compas_view2) | viz | archived / dormant | n/a | 0.11.0 | — | Historical reference; do not recommend as current entry point |
| [compas-dev/compas_viewer](https://github.com/compas-dev/compas_viewer) | viz | active / stale | adopted | 2.0.2 | — | Package catalogue; obtain project-specific evidence before showcase |
| [compas-dev/compas_xr](https://github.com/compas-dev/compas_xr) | xr | active / fresh | adopted | 1.0.0 | caschlatsch, aha-xr, gkr-xr, human-robot-teams, xr-preprint, xr-net-zero | Feature with linked usage evidence |
| [gramaziokohler/aixd_ara](https://github.com/gramaziokohler/aixd_ara) | ai | active / stale | adopted | 0.10.6 | — | Package catalogue; obtain project-specific evidence before showcase |
| [compas-dev/compas-actions](https://github.com/compas-dev/compas-actions) | tooling | active / fresh | n/a | 1.2.1 | — | Developer infrastructure; secondary catalogue |
| [gramaziokohler/compas-make2d](https://github.com/gramaziokohler/compas-make2d) | tooling | active / stale | adopted | — | — | Developer infrastructure; secondary catalogue |
| [compas-dev/compas_invocations2](https://github.com/compas-dev/compas_invocations2) | tooling | active / aging | n/a | 1.3.0 | — | Developer infrastructure; secondary catalogue |
| [compas-dev/compas_pb](https://github.com/compas-dev/compas_pb) | tooling | active / aging | adopted | 1.2.0 | — | Developer infrastructure; secondary catalogue |
| [gramaziokohler/compas_pb_ts](https://github.com/gramaziokohler/compas_pb_ts) | tooling | active / aging | n/a | 3.0.0 | — | Developer infrastructure; secondary catalogue |
| [blockresearchgroup/compas_rui](https://github.com/BlockResearchGroup/compas_rui) | tooling | active / dormant | n/a | 0.6.0 | — | Developer infrastructure; secondary catalogue |
| [blockresearchgroup/compas_session](https://github.com/BlockResearchGroup/compas_session) | tooling | active / dormant | unknown | 0.7.0 | — | Developer infrastructure; secondary catalogue; compatibility needs confirmation |
| [compas-dev/ghpython_componentizer](https://github.com/compas-dev/ghpython_componentizer) | tooling | active / aging | n/a | 0.1.1 | — | Developer infrastructure; secondary catalogue |
| [gramaziokohler/lamcp](https://github.com/gramaziokohler/lamcp) | tooling | active / fresh | n/a | 0.8.0 | — | Developer infrastructure; secondary catalogue |
| [compas-dev/sphinx_compas2_theme](https://github.com/compas-dev/sphinx_compas2_theme) | tooling | active / dormant | unknown | 0.1.10 | — | Developer infrastructure; secondary catalogue; compatibility needs confirmation |
| [compas-dev/vscode-compas-threejs](https://github.com/compas-dev/vscode-compas-threejs) | tooling | active / aging | n/a | 1.1.0 | — | Developer infrastructure; secondary catalogue |
| [compas-dev/compas_nanobind_package_template](https://github.com/compas-dev/compas_nanobind_package_template) | template | active / dormant | n/a | — | — | Developer infrastructure; secondary catalogue |
| [compas-dev/compas_package_template](https://github.com/compas-dev/compas_package_template) | template | active / aging | n/a | — | — | Developer infrastructure; secondary catalogue |
| [gramaziokohler/compas_soundscape](https://github.com/gramaziokohler/compas_soundscape) | acoustics | active / fresh | n/a | — | — | Package catalogue; obtain project-specific evidence before showcase |


## Materials catalogue

Saved **70** entries, generated 2026-09-20T08:03:05Z. These are workshops, courses and project repositories; they are separate from fleet metrics and are not automatically proof of a finished build.
