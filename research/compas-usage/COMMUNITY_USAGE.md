# Community traces of COMPAS usage

Collected 23 September 2026. **21 curated leads** supplement the publication/project catalogue. These are public author reports, not independently verified completed projects. Start with the high-priority leads below.

## Coverage and limits

Discovered 362 forum topics, downloaded 31 selected threads, and indexed 767 GitHub issues (pull requests excluded) across core, FAB, FEA, RRC and Timber. Reviewed issue titles and searched bodies for application context, then read selected reports. This is a targeted review, not an exhaustive audit of every thread, comment or ecosystem repository.

Six older core issue-page requests failed; their errors are preserved in `community_stats.json` and `raw/community/*.meta.json`. Issue comments were not systematically fetched. Forum snapshots contain the posts returned by the topic API; very long threads may be partial. Saved post dates distinguish historical workflows from current availability.

The “How are you using COMPAS?” thread (1087) contained only the invitation at collection time. It supplied no additional project testimonials. General CAD/CAM discussions, ROS2 expressions of interest, feature requests and maintainer examples were not counted as completed adoption. Public handles are retained for source attribution; affiliations are recorded only when explicitly stated.

## Strongest follow-up leads

- [Chimera: architectural axonometry research](https://forum.compas-framework.org/t/code-sharing-constructing-axonometries-with-compas-open-to-feedback/761/1): A PhD candidate describes released research code whose core uses COMPAS for axonometric projection.
- [LEKO Labs timber engineering toolchain](https://forum.compas-framework.org/t/job-computational-structural-engineer-leko-labs-luxembourg-timber-lattice-system-grasshopper-karamba-compas/1102/1): A company hiring post explicitly describes COMPAS as part of its computational backbone for structural analysis and verification of timber lattice systems. It does not identify a specific completed building using COMPAS.
- [COMPAS Forge geometry verification extension](https://forum.compas-framework.org/t/compas-forge-a-high-performance-rust-extension-for-geometry-validation-mesh-repair-and-assembly-clearance/1112/1): The author announces an open-source Rust-backed geometry validation, repair and assembly-clearance extension, with a repository and release updates. Performance and integration claims were not independently tested.
- [Timber-engineering geometry engine migration](https://github.com/compas-dev/compas/issues/1522): The reporter describes migrating a timber-engineering geometry engine onto COMPAS and discovering a plane-fitting discrepancy on real input geometry. Company/project identity is not stated in the issue.
- [Integral timber joint prototype with robotic clamps](https://github.com/compas-dev/compas_fab/issues/303): The reporter explicitly states that he and Victor used collision-object detachment in compas_fab_pychoreo for an integral timber joint prototype with clamps and that it worked well.

## Annotated leads

### Chimera: architectural axonometry research

**self_reported_implemented** · priority high · 2023-08-25 · public author `mononym`

A PhD candidate describes released research code whose core uses COMPAS for axonometric projection.

[Original report](https://forum.compas-framework.org/t/code-sharing-constructing-axonometries-with-compas-open-to-feedback/761/1) · Packages: COMPAS

**Website follow-up:** Follow the Codeberg repository and obtain example drawings and author attribution.

- [Media candidate 1](https://us1.discourse-cdn.com/flex015/uploads/compas_framework1/original/1X/a674f671e88171c542876414f602d877167eea87.png)
- [Media candidate 2](https://us1.discourse-cdn.com/flex015/uploads/compas_framework1/original/1X/5a1ba774d782b357046777e892e207b995684197.gif)

### LEKO Labs timber engineering toolchain

**self_reported_implemented** · priority high · 2026-05-06 · public author `Mengxi-Leko`

A company hiring post explicitly describes COMPAS as part of its computational backbone for structural analysis and verification of timber lattice systems. It does not identify a specific completed building using COMPAS.

[Original report](https://forum.compas-framework.org/t/job-computational-structural-engineer-leko-labs-luxembourg-timber-lattice-system-grasshopper-karamba-compas/1102/1) · Packages: COMPAS

**Website follow-up:** Company post includes a production image; seek a named application and image permission.

- [Media candidate 1](https://us1.discourse-cdn.com/flex015/uploads/compas_framework1/original/1X/6934f51156e6ddbeed72515c4af7647bbd74b97e.jpeg)
- [Media candidate 2](https://forum.compas-framework.org/uploads/short-url/f0HASIBzxmzbYl6rLWe9pqU1Dki.jpeg?dl=1)

### COMPAS Forge geometry verification extension

**self_reported_software_release** · priority high · 2026-07-02 · public author `mohammad_amin`

The author announces an open-source Rust-backed geometry validation, repair and assembly-clearance extension, with a repository and release updates. Performance and integration claims were not independently tested.

[Original report](https://forum.compas-framework.org/t/compas-forge-a-high-performance-rust-extension-for-geometry-validation-mesh-repair-and-assembly-clearance/1112/1) · Packages: COMPAS, compas-forge

**Website follow-up:** Repository, banner and benchmark illustration; inspect examples before selecting website imagery.

- [Media candidate 1](https://us1.discourse-cdn.com/flex015/uploads/compas_framework1/original/1X/1bbc9039172fd71c5083696245abe32177e8f56a.jpeg)
- [Media candidate 2](https://forum.compas-framework.org/uploads/short-url/3XmSZ5WyRexR7Uv8FFyZqaoAs7E.jpeg?dl=1)
- [Media candidate 3](https://us1.discourse-cdn.com/flex015/uploads/compas_framework1/optimized/1X/1bbc9039172fd71c5083696245abe32177e8f56a_2_690x460.jpeg)

### Vibration analysis of lightweight modular buildings

**self_reported_partial_success** · priority medium · 2021-05-11 · public author `railgnam`

The author reports that modal analysis works and asks about substructure support while migrating an Abaqus workflow for lightweight modular buildings. Substructure support is not demonstrated.

[Original report](https://forum.compas-framework.org/t/substructure-modelling-with-compas-fea/475/1) · Packages: compas_fea

**Website follow-up:** Obtain project name, analysis illustrations and a published outcome.

- [Media candidate 1](https://emoji.discourse-cdn.com/twitter/smiley.png?v=9)

### Rhino–ROS mobile robot simulation exploration

**self_reported_partial_success** · priority medium · 2022-09-15 · public author `ccyen`

The author reports working fixed-base robot planning via Rhino, Grasshopper and ROS; extending this to an AGV is a proposed simulation, without physical equipment.

[Original report](https://forum.compas-framework.org/t/simulating-agv-robot-with-ros-backend/623/1) · Packages: compas_fab

**Website follow-up:** Existing planning workflow is reported; mobile robot completion remains unverified.

### TU Munich discrete assembly thesis workflow

**attempted_workflow** · priority medium · 2024-07-24 · public author `korbireischl`

A master’s student explicitly identifies TUM and a thesis comparing discrete assembly analysis methods. Some assembly examples work, but importing their own geometry is blocked. No completed thesis was found through this thread.

[Original report](https://forum.compas-framework.org/t/export-of-rhino-geometry-to-json-for-cra-analysis/877/1) · Packages: compas_assembly, compas_cra, compas_view2

**Website follow-up:** Find final thesis and figures before treating as a research showcase.

### Robot trajectory monitoring and MoveIt planning

**self_reported_implemented** · priority medium · 2025-04-30 · public author `L2CH`

The author reports using FAB/MoveIt to build collision scenes and generate paths, and RRC to command motion; asks for concurrent state readback and RobotStudio planning. Those requested capabilities are not proven.

[Original report](https://forum.compas-framework.org/t/concurrent-joint-state-reading-during-motion-and-motion-planning-via-robotstudio/1026/1) · Packages: compas_rrc, compas_fab

**Website follow-up:** Request application context and a robot-cell demonstration.

### IFC space geometry in COMPAS Viewer

**attempted_workflow** · priority low · 2025-04-16 · public author `Daiva`

An IFC model is loaded and displayed with misplaced elements; source includes versions, code and a screenshot. This establishes attempted BIM integration, not a successful project.

[Original report](https://forum.compas-framework.org/t/issue-with-ifc-model-placement/1022/1) · Packages: compas_ifc, compas_viewer, compas_occ

**Website follow-up:** Screenshot is diagnostic evidence, not a showcase image.

- [Media candidate 1](https://us1.discourse-cdn.com/flex015/uploads/compas_framework1/original/1X/0b9847dae9c1306509d19ced5ae8583c75cd4a5b.jpeg)
- [Media candidate 2](https://forum.compas-framework.org/uploads/short-url/1EzvKguTYAy3KOUJGKTpfaCkhhV.jpeg?dl=1)
- [Media candidate 3](https://us1.discourse-cdn.com/flex015/uploads/compas_framework1/optimized/1X/0b9847dae9c1306509d19ced5ae8583c75cd4a5b_2_690x400.jpeg)

### IFC exploration in Google Colab

**attempted_workflow** · priority low · 2025-02-18 · public author `lifeisapeachfest`

A user attempts to load and view an IFC model in Colab but reports a session crash.

[Original report](https://forum.compas-framework.org/t/compas-ifc-on-google-collab/981/1) · Packages: compas_ifc

**Website follow-up:** Screenshot only; completion unverified.

- [Media candidate 1](https://us1.discourse-cdn.com/flex015/uploads/compas_framework1/original/1X/38fbe1ce2655781b5b186b85746d2aa6d14f2c8b.png)
- [Media candidate 2](https://forum.compas-framework.org/uploads/short-url/886onhdr73h9AzqmpDmQccU5EW7.png?dl=1)
- [Media candidate 3](https://us1.discourse-cdn.com/flex015/uploads/compas_framework1/optimized/1X/38fbe1ce2655781b5b186b85746d2aa6d14f2c8b_2_601x500.png)

### Traditional three-beam timber joinery

**attempted_workflow** · priority low · 2026-03-22 · public author `supcha`

A Rhino 8 user seeks rules for a three-beam half-lap and mortise/tenon connection. No fabricated output is reported.

[Original report](https://forum.compas-framework.org/t/create-a-classic-edge-with-three-beams/1089/1) · Packages: compas_timber

**Website follow-up:** Useful user-demand trace; seek a later model or build.

### C24 timber material extension

**attempted_workflow** · priority low · 2019-04-10 · public author `rviviane`

A user supplies an orthotropic SolidwoodC24 material implementation and a beam example while seeking help.

[Original report](https://forum.compas-framework.org/t/implementing-new-material/164/1) · Packages: compas_fea

**Website follow-up:** Code demonstrates experimentation; validation and project identity unknown.

- [Media candidate 1](https://us1.discourse-cdn.com/flex015/uploads/compas_framework1/original/1X/cc7de13e7becd45258b7a8ff7c035447fea9dd9a.png)
- [Media candidate 2](https://us1.discourse-cdn.com/flex015/uploads/compas_framework1/original/1X/69ea159764ad6bf899105fe10e4e121f6c7c1c65.png)

### Shared office deployment through remote RPC

**prospective_workflow** · priority low · 2021-02-18 · public author `ney-llo`

An office user asks about remote RPC to avoid local environment setup for colleagues using Grasshopper. The thread does not establish successful deployment or identify an organization explicitly.

[Original report](https://forum.compas-framework.org/t/using-compas-rpc-on-remote-server/437/1) · Packages: COMPAS

**Website follow-up:** Do not infer employer from the username.

### Stoll knitting workflow inquiry

**prospective_workflow** · priority low · 2024-11-11 · public author `hugh`

A user wants to turn 3D meshes into Stoll knitting patterns after seeing KnitCandela; a maintainer says the package was not publicly available at the time. This is interest, not another implemented knitting project.

[Original report](https://forum.compas-framework.org/t/compas-knit-for-generating-stoll-knitting-patterns/952/1) · Packages: compas_knit

**Website follow-up:** Attached paper screenshot is a secondary lead; use the original publication and its figure credits.

- [Media candidate 1](https://us1.discourse-cdn.com/flex015/uploads/compas_framework1/original/1X/96ab033378d1f62e9cfdaa2636a90847bba89ed5.jpeg)
- [Media candidate 2](https://forum.compas-framework.org/uploads/short-url/luS0OCezcsz9jPWDurj4jSi2jD7.jpeg?dl=1)
- [Media candidate 3](https://us1.discourse-cdn.com/flex015/uploads/compas_framework1/optimized/1X/96ab033378d1f62e9cfdaa2636a90847bba89ed5_2_356x375.jpeg)

### Grasshopper slicer installation attempt

**attempted_workflow** · priority low · 2025-12-19 · public author `Metal_Man`

A user wants the open-source slicer but reports installation and component-access problems. No slicing result or fabricated project is established.

[Original report](https://forum.compas-framework.org/t/compas-slicer-in-rhino-8-grasshopper/1083/1) · Packages: compas_slicer

**Website follow-up:** Installation screenshot; unsuitable as a showcase.

- [Media candidate 1](https://us1.discourse-cdn.com/flex015/uploads/compas_framework1/original/1X/21a7ad9c1a613e63f72a0cdd96d97d61acf35b1e.png)
- [Media candidate 2](https://forum.compas-framework.org/uploads/short-url/4NJ0kuUD0PLfFEBN4l8vfCaRYIe.png?dl=1)

### Timber-engineering geometry engine migration

**self_reported_implemented** · priority high · 2026-07-06 · public author `mengxihex`

The reporter describes migrating a timber-engineering geometry engine onto COMPAS and discovering a plane-fitting discrepancy on real input geometry. Company/project identity is not stated in the issue.

[Original report](https://github.com/compas-dev/compas/issues/1522) · Packages: COMPAS

**Website follow-up:** Seek a named project and drawings; do not merge identity with the LEKO forum author based only on similar names.

### COMPAS embedded in a Grasshopper Yak plugin

**self_reported_implemented** · priority medium · 2026-07-06 · public author `mengxihex`

The reporter describes bundling core COMPAS as a vendored dependency inside a Rhino 8 Yak package and a working build-time workaround for unwanted Grasshopper components.

[Original report](https://github.com/compas-dev/compas/issues/1523) · Packages: COMPAS

**Website follow-up:** Same reporter as issue 1522; may be the same workflow, not a separate adoption count.

### Speckle mesh processing

**self_reported_implemented** · priority medium · 2025-03-27 · public author `2twenity`

A bug report describes receiving vertices and faces from Speckle and processing the resulting mesh in COMPAS, with a duplicate-vertex problem.

[Original report](https://github.com/compas-dev/compas/issues/1453) · Packages: COMPAS

**Website follow-up:** Interoperability trace; named project and successful resolution not established.

### Integral timber joint prototype with robotic clamps

**self_reported_implemented** · priority high · 2021-05-19 · public author `yijiangh`

The reporter explicitly states that he and Victor used collision-object detachment in compas_fab_pychoreo for an integral timber joint prototype with clamps and that it worked well.

[Original report](https://github.com/compas-dev/compas_fab/issues/303) · Packages: compas_fab, compas_fab_pychoreo

**Website follow-up:** Linked implementation is concrete supporting evidence; seek prototype photographs and a related publication. Possible overlap with existing timber research.

### Master’s thesis extending COMPAS FEA

**self_reported_partial_success** · priority medium · 2022-01-12 · public author `Beberger`

The author describes implementing FEA features for a master’s thesis and shows a two-wall-and-deck verification model with a connectivity/displacement problem. University and thesis title are not stated.

[Original report](https://github.com/compas-dev/compas_fea/issues/124) · Packages: compas_fea

**Website follow-up:** Two model/result images; issue 120 by the same reporter is duplicate supporting evidence, not a second thesis.

- [Media candidate 1](https://user-images.githubusercontent.com/92813196/149121862-4cf07a13-02a0-4984-aa3c-0b2dcf8619b6.png)
- [Media candidate 2](https://user-images.githubusercontent.com/92813196/149122788-1af04fa8-73d0-4809-b3e4-b25dd2871b44.png)

### ABB motion execution and deviation monitoring

**self_reported_partial_success** · priority medium · 2021-04-01 · public author `yck011522`

The reporter describes sending trajectory motion commands and experimenting with position readback while using ABB soft move. Interleaved reads cause stop-start motion.

[Original report](https://github.com/compas-rrc/compas_rrc/issues/12) · Packages: compas_rrc

**Website follow-up:** Evidence of execution experimentation; continuous monitoring is a requested improvement.

### MAS ETH DFAB teaching in Rhino 8

**self_reported_implemented** · priority medium · 2025-02-05 · public author `kangoananya`

The reporter explicitly describes using COMPAS with MAS ETH DFAB students in Rhino 8 and a working legacy IronPython workflow affected by installer changes.

[Original report](https://github.com/compas-dev/compas/issues/1436) · Packages: COMPAS

**Website follow-up:** Supports existing ETH teaching coverage; not an independent built project.

## Files and reproduction

`community_usage.json` / `.csv` contain the assessments, source dates, links and media. `community_media_links.json` / `.csv` contain extracted image leads. `forum_topic_inventory.json` and `issue_inventory.json` retain the discovery corpus. `raw/community/` stores API responses and fetch metadata including hashes. Run `python3 __temp/_crawled_content/scripts/build_community.py` to rebuild this curated output from snapshots. `collect_community.py` is the initial inventory crawler; extra pages and selected topics are recorded in the saved request metadata.

Images in troubleshooting posts are often screenshots of errors rather than website-ready imagery. The strongest visual follow-ups are Chimera drawings, LEKO production imagery and timber prototype photographs. No contributor was contacted and no media rights were granted.
