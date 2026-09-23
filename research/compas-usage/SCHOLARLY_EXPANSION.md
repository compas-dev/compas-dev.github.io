# Scholarly-index expansion: OpenAlex and Semantic Scholar

Collected 23 September 2026. Added **10 verified usage papers**, bringing the bibliography to **31 records** and the overall publication/project catalogue to **55 references**. Community reports remain separate.

## What was searched

- OpenAlex: attempted eight package/domain keyword searches. The successful `"compas" "robotic fabrication"` search returned all 69 results on one page. Other searches hit anonymous-service rate limits; failures are archived, not treated as empty search results.
- OpenAlex: resolved the core software concept DOI and retrieved forward citations to the returned core record (16), Coupled Rigid-Block Analysis (28), and The new analog (9). Each set fit on one page. Also retrieved the COMPAS Masonry publication record by DOI.
- Semantic Scholar: the core concept DOI lookup returned not found and the broad search was rate-limited. A CRA DOI lookup succeeded and returned 29 citing-paper records.
- Checked selected primary papers from the discovery results and targeted package-name searches, including publisher methods sections and institutional/author PDFs. This is a bounded citation expansion, not a complete systematic review or a traversal of every software-version DOI.

Deduplicated **118 discovery records** and saved **82 citation edges**. Deduplication uses DOI and normalized exact title; unresolved title variants can remain. All candidates retain their originating query/citation batches. Unreviewed candidates are not proof of COMPAS use.

## Verified additions

### Truss from trash: a human–robot framework for adaptive timber assembly on the construction floor

2026 · EPFL / CRCL · [Primary evidence](https://link.springer.com/article/10.1007/s41693-025-00175-9) · [DOI](https://doi.org/10.1007/s41693-025-00175-9)

Section 3.2.5 explicitly uses COMPAS FAB for collision-free motion planning in CAD during adaptive picking, cutting and assembly of irregular timber offcuts. Online December 2025; volume year 2026.

**Visual lead:** Figures of the robot workstation, physical tokens and completed timber trusses.
**Rights:** CC BY 4.0 article; verify each figure credit, attribute authors/source/license and indicate changes.

### Nonplanar 3D Printing of Bifurcating Forms

2022 · ETH Zurich / DBT · [Primary evidence](https://pmc.ncbi.nlm.nih.gov/articles/PMC9586246/) · [DOI](https://doi.org/10.1089/3dp.2021.0023)

Results explicitly place the implementation in compas_slicer, based on COMPAS and libigl, and report fabricated 10–40 cm prototypes. These are scaled experiments, not full-scale architectural components.

**Visual lead:** Results photographs and bifurcating print-path diagrams.
**Rights:** CC BY-NC 4.0; check proposed website use and figure-specific credits.

### Robotic on-site adaptive thin-layer printing: Challenges and workflow for design and fabrication of bespoke cementitious plasterwork at full architectural scale

2023 · ETH Zurich / GKR · [Primary evidence](https://link.springer.com/article/10.1007/s44150-022-00062-9) · [DOI](https://doi.org/10.1007/s44150-022-00062-9)

Software methods use COMPAS FAB to visualize UR10 kinematics and COMPAS modules to acquire target surfaces and adapt spray paths for full-scale plasterwork. Published online September 2022; volume year 2023.

**Visual lead:** Full-scale sprayed surfaces, robot-on-site photographs and adaptation diagrams.
**Rights:** CC BY 4.0 article; verify each figure credit, attribute authors/source/license and indicate changes.

### Reinforcement learning for scaffold-free construction of spanning structures

2023 · EPFL · [Primary evidence](https://infoscience.epfl.ch/bitstreams/4d6c8265-902b-42b5-bc5e-cd171f1e4a55/download) · [DOI](https://doi.org/10.1145/3623263.3623359)

Section 5 explicitly uses COMPAS FAB with OMPL/MoveIt for robot path planning in physical validation using two ABB GoFa arms. Full text verified through browser-readable EPFL PDF; local download returned empty HTTP 202.

**Visual lead:** Figures 1 and 15: multi-robot block assembly and physical validation.
**Rights:** ACM publication-rights notice; obtain figure reuse permission.

### An Integrated Modelling Approach for the Seismic Collapse Assessment of Masonry Towers

2023 · TU Delft, University of Sheffield, ETH Zurich / BRG, University of California, Berkeley · [Primary evidence](https://eprints.whiterose.ac.uk/id/eprint/194492/1/An%20Integrated%20Modelling%20Approach%20for%20the%20Seismic%20Collapse%20Assessment%20of%20Masonry%20Towers.pdf) · [DOI](https://doi.org/10.1080/15583058.2022.2139207)

Methods implement geometry processing and rocking assessment in COMPAS and use compas_fea/OpenSees for modal analysis of three historic masonry towers in northeastern Italy. Online November 2022; issue year 2023.

**Visual lead:** Tower photographs, geometry/model diagrams and modal-analysis results.
**Rights:** CC BY-NC-ND 4.0; do not assume permission for adapted/cropped figures or commercial use.

### The new analog: A protocol for linking design and construction intent with algorithmic planning for robotic assembly of complex structures

2021 · MIT, ETH Zurich / GKR · [Primary evidence](https://scholars.cityu.edu.hk/ws/portalfiles/portal/273423411/268419062.pdf) · [DOI](https://doi.org/10.1145/3485114.3485122)

Implementation extends COMPAS assembly, robot-configuration and geometry classes, with motion planners conforming to the COMPAS FAB API. Timber assembly with distributed clamps overlaps Huang’s existing dissertation record and the community prototype report.

**Visual lead:** Timber assembly, robotic clamp sequences and planning diagrams.
**Rights:** Repository cover identifies CC BY; check article and third-party figure credits.

### Tie a knot: human–robot cooperative workflow for assembling wooden structures using rope joints

2022 · ETH Zurich / GKR, Technical University of Munich · [Primary evidence](https://link.springer.com/article/10.1007/s41693-022-00083-2) · [DOI](https://doi.org/10.1007/s41693-022-00083-2)

The assembly information model extends a COMPAS serializable network; Grasshopper and COMPAS FAB with MoveIt plan robot pick-and-place trajectories. Related to the later CAA and human–robot teams research, rather than a wholly independent research programme.

**Visual lead:** AR interface, rope connections and physical cooperative assembly.
**Rights:** CC BY 4.0 article; verify each figure credit, attribute authors/source/license and indicate changes.

### COMPAS Masonry: A Computational Framework for Practical Assessment of Unreinforced Masonry Structures

2021 · ETH Zurich / BRG · [Primary evidence](https://block.arch.ethz.ch/brg/files/SAHC_2021_Iannuzzo_et_al_pp_1882_1892_1630432401.pdf) · [DOI](https://doi.org/10.23967/sahc.2021.054)

The primary framework paper describes assessment examples using DEM assembly handling with TNA, PRD and RBE solvers. Preserve the historical package names used in this 2021 paper.

**Visual lead:** Structural assessment diagrams and masonry examples in proceedings pages 1882–1892.
**Rights:** Author-hosted PDF; publication/figure license requires verification.

### Automated Generation of Custom Fit PPE Inserts: For Respiratory Masks Using 2D and 3D Anthropometric Data

2021 · University of Calgary / SAPL, Generative Technology Limited · [Primary evidence](https://papers.cumincad.org/data/works/att/acadia21_48.pdf) · [DOI](https://doi.org/10.52842/conf.acadia.2021.048)

Implementation explicitly uses COMPAS for projecting facial landmarks into 3D in a custom mask-insert workflow delivered as a Docker application. This is computational usage evidence, not independent validation of clinical protection.

**Visual lead:** Figures of the application, face-landmark projection, inserts and prototypes.
**Rights:** ACADIA/CUMINCAD paper availability is not a blanket photo reuse license; obtain permission.

### Scaffold-free cooperative robotic disassembly and reuse of a timber structure in the ZeroWaste project

2024 · Princeton University, Georgia Institute of Technology, EPFL · [Primary evidence](https://link.springer.com/article/10.1007/s41693-024-00137-7) · [DOI](https://doi.org/10.1007/s41693-024-00137-7)

Section 3.1 describes a COMPAS computational workflow, FAB/ROS planning and RRC execution for robotic disassembly of a timber shed prototype. Affiliation list includes Princeton, Georgia Tech and EPFL.

**Visual lead:** Robot-supported shed disassembly and timber-reuse sequences.
**Rights:** No CC license found on downloaded publisher page; obtain image permission.

## Index limitations and exclusions

The core concept DOI resolved to a current software-release record titled COMPAS 2.15.1. Its 16 indexed citations are not a total framework-adoption count: software versions, concept records and plain-URL citations fragment the graph. Two returned fairness papers (Faire and RUNNER) concern the unrelated recidivism-software context and were excluded as usage evidence. Other citation neighbors may mention a method or related paper without using COMPAS.

The new analog overlaps the existing Huang dissertation and the robotic-clamp community report. Tie a knot belongs to the same broader research line as CAA and human–robot teams. These are additional publications, not ten independent projects. Publisher issue years can differ from first-online years; both are noted where relevant.

EPFL’s RL paper was readable via the browser index, but its local download was an empty HTTP 202 response. The source manifest records that limitation. The Wiley ribbed-slab-testing paper remains a discovery lead with a blocked download and is not promoted to verified use. No scholarly API account was created or paid access purchased.

## Reusable files

- `scholarly_candidates.json` / `.csv`: discovery metadata, index IDs, DOIs, PDF/landing links and review states.
- `scholarly_citation_edges.json`: provider-specific citing-work → seed links.
- `scholarly_stats.json`: coverage counts.
- `raw/scholarly/`: raw API results, URLs, timestamps, response status and SHA-256 hashes, including failures.
- `references.json`, `REFERENCES.md`, `LITERATURE.md`, `literature.bib`: integrated verified additions.
- `media_links.json` / `.csv`: regenerated image candidates for downloaded new article pages.

Scripts: `search_scholarly.py` performs initial public API discovery (cached responses, including errors); saved `.meta.json` files preserve supplemental requests. `add_scholarly_references.py` contains curated assessments. `build_catalogue.py` regenerates the main catalogue and `build_scholarly.py` regenerates this discovery report. Failed API snapshots must be explicitly removed/renamed before retrying an identical cached request.
