# COMPAS DEV Exchange: speaker shortlist

Suggested speakers for an online COMPAS DEV Exchange. The core BRG and Gramazio Kohler teams are left out on purpose: the aim is to bring in outside voices.

Project and paper links come from [compas-usage/REFERENCES.md](compas-usage/REFERENCES.md). People and affiliation links were checked by web search on 5 October 2026. Confirm each person's current affiliation before you invite them.

## Notes before inviting

- Andrew Liew has a University of Sheffield affiliation on his NCCR profile, but LinkedIn lists an R&D role at Unipart Construction Technologies. Check which is current.
- Yijiang Huang is at ETH Zurich (Computational Robotics Lab) until he joins NUS in January 2027.
- The industry co-author of the PPE paper is named Li Chen (Generative Technology). This may be the Li Chen who maintains compas_ifc, but that is not confirmed.
- No named contact was found at cadwork. Ask Gramazio Kohler Research who they work with there.

## Built work that used COMPAS outside the core groups

| Who | Affiliation | Talk angle | Links |
| --- | --- | --- | --- |
| [Klaas De Rycke](https://zakworldoffacades.com/speaker/klaas-de-rycke/) | Bollinger+Grohmann (Paris/Brussels); ENSA Versailles; Bartlett | The Cloud Cities Barcelona cable-net workflow (Grasshopper + Kangaroo + COMPAS). This is the strongest industry case. | [Project](https://www.bollinger-grohmann.com/en.projects.cloud-cities-barcelona.html) · [TensiNet 2023 paper, p. 186](https://www.tensinet.com/files/Tensinet_Symposia/2023.06.16%20PROCEEDING%20DEF.pdf) |
| [Petras Vestartas](https://github.com/petrasvestartas) | ex-EPFL IBOIS | compas_wood for Tour Sportive Bruxelles, and building independent C++/Python bindings on COMPAS (compas_occt, compas_nest, compas_manifold) | [compas_wood](https://github.com/petrasvestartas/compas_wood) · [Docs](https://petrasvestartas.github.io/compas_wood/) · [Tour Sportive Bruxelles](https://www.epfl.ch/labs/ibois/techtransfers/ongoing-projects/tour-sportive-bruxelles/) |
| [Julien Gamerro](https://www.juliengamerro.com/) (or Yves Weinand) | EPFL IBOIS; élément 6 | MANIS timber-plate design and fabrication workflow; teaching the timber workflow | [EPFL profile](https://people.epfl.ch/julien.gamerro?lang=en) · [MANIS](https://actu.epfl.ch/news/introducing-manis-4) · [MANIS solver](https://github.com/ibois-epfl/Manis-timber-plate-joinery-solver) · [CAADRIA 2022 workshop](https://actu.epfl.ch/news/participation-in-caadria-2022-post-carbon/) |
| LEKO Labs (forum user `Mengxi-Leko`) | LEKO Labs, Luxembourg | COMPAS inside a production timber-lattice engineering toolchain, including vendoring COMPAS in a Yak plugin | [Forum job post](https://forum.compas-framework.org/t/job-computational-structural-engineer-leko-labs-luxembourg-timber-lattice-system-grasshopper-karamba-compas/1102) · [Company background](https://www.siliconluxembourg.lu/leko-labs-30-million-raised-timber-construction-europe/) · Probably related: [#1522](https://github.com/compas-dev/compas/issues/1522), [#1523](https://github.com/compas-dev/compas/issues/1523) |

## Robotics and human–robot construction

| Who | Affiliation | Talk angle | Links |
| --- | --- | --- | --- |
| [Stefana Parascho](https://www.crclcrclcrcl.org/) | EPFL, Lab for Creative Computation (CRCL) | Human–robot collaborative construction and robotic disassembly and reuse | [ZeroWaste](https://link.springer.com/article/10.1007/s41693-024-00137-7) · [Truss from Trash](https://link.springer.com/article/10.1007/s41693-025-00175-9) · [RL for spanning structures](https://infoscience.epfl.ch/bitstreams/4d6c8265-902b-42b5-bc5e-cd171f1e4a55/download) |
| [Kathrin Dörfler](https://www.professoren.tum.de/en/doerfler-kathrin) | TUM, Professorship of Digital Fabrication | AR plus robots in cooperative assembly, using COMPAS FAB and XR | [CAA](https://link.springer.com/article/10.1007/s41693-024-00138-6) · [Human–robot teams](https://link.springer.com/article/10.1007/s41693-025-00158-w) · [Tie a knot](https://link.springer.com/article/10.1007/s41693-022-00083-2) |
| [Yijiang Huang](https://yijiangh.github.io/publications/) | ETH Zurich CRL; NUS from 2027 | Automated assembly planning (Choreo, pychoreo) on top of compas_fab | [GitHub](https://github.com/yijiangh) · [Dissertation](https://web.mit.edu/yijiangh/www/papers/huang_2022_dissertation.pdf) · [compas_fab #303](https://github.com/compas-dev/compas_fab/issues/303) |
| [Anton Tetov](https://github.com/tetov) | Lund University (founding member) | compas_fab and ROS from a long-time contributor; clay and robotics; a Nordic perspective | [OSArch profile](https://wiki.osarch.org/index.php?title=User:Tetov) |
| Liya Sunny Anthraper & Wei-Ting Chen | ETH Architecture and Human Augmentation (AHA) | Sandskript: COMPAS RRC driving an ABB GoFa in an Ars Electronica piece | [Sandskript repo](https://github.com/AHA-ArchitectureAndHumanAugmentation/sandskript_compas_rrc) · [AHA COMPAS XR](https://aha.ethz.ch/work/compasxr.html) |

## Structures, form finding and analysis

| Who | Affiliation | Talk angle | Links |
| --- | --- | --- | --- |
| [Rafael Pastrana](https://pastrana.xyz) | Princeton | Differentiable form finding and autodiff on COMPAS data structures | [GitHub](https://github.com/arpastrana) · [JAX FDM](https://github.com/arpastrana/jax_fdm) · [COMPAS CEM](https://github.com/arpastrana/compas_cem) |
| [Mariana Popescu](https://maadpope.com/about-me/) | TU Delft | Knitted formwork and tailored textiles with nonlinear FDM | [Tailored knitted textiles](https://link.springer.com/article/10.1007/s44223-025-00111-5) |
| [Andrew Liew](https://dfab.ch/people/dr-andrew-liew) | University of Sheffield or Unipart (see notes) | Original compas_fea author; seismic assessment of masonry towers | [Masonry towers paper](https://www.tandfonline.com/doi/full/10.1080/15583058.2022.2139207) |
| [Francesco Ranaudo](https://github.com/franaudo) | ETH Zurich; VAULTED AG | compas_fea2, a natural pairing with Liew for "FEA then and now" | [compas_fea2](https://github.com/compas-dev/compas_fea2) |
| [Tomás Méndez Echenagucia](https://tmsmendez.github.io/) | University of Washington | compas_fea co-author; teaching with COMPAS in the US | [UW profile](https://arch.be.uw.edu/people/tomas-echenagucia-mendez/) · [Cable-net and fabric formwork shells](https://block.arch.ethz.ch/brg/files/MENDEZ_2018_STRUCTURES_A-cable-net-and-fabric-formwork-system-for-the-construction-of-concrete-shells_1569585123.pdf) |
| S. Wilcock, J. H. Boyle, M. R. Dogar & O. Iuorio | University of Leeds | An independent group using compas_cra on physical shell prototypes | [Stability during robotic assembly](https://eprints.whiterose.ac.uk/id/eprint/202037/) · [compas_cra](https://github.com/BlockResearchGroup/compas_cra) |

## Interop and the wider open-source AEC stack

| Who | Affiliation | Talk angle | Links |
| --- | --- | --- | --- |
| [Dion Moult](https://thinkmoult.com/) (or Thomas Krijnen) | IfcOpenShell / Bonsai | Open BIM; the library compas_ifc builds on | [IfcOpenShell](https://github.com/IfcOpenShell/IfcOpenShell) · [compas_ifc](https://github.com/compas-dev/compas_ifc) |
| Dimitrie Stefanescu | Speckle (founder & CEO) | Open data exchange in AEC; people already move Speckle meshes into COMPAS | [Speckle and open source](https://bricks-bytes.com/technology/how-speckle-used-open-source-to-crack-aec/) · [compas #1453](https://github.com/compas-dev/compas/issues/1453) |
| Ehsan Iran-Nejad | McNeel (lead developer, Rhino 8 Script Editor) | Rhino 8 CPython and Yak packaging, the biggest current pain point in the issues and forum | [Podcast episode](https://wghfeed.com/2024/04/16/episode-01-05-ehsan-iran-nejad-the-editor/) · [Script plugin docs](https://developer.rhino3d.com/en/guides/scripting/projects-create/) |
| cadwork (contact to be found) | cadwork | Industry vendor view on COMPAS inside cadwork 3d | [compas_cadwork](https://github.com/gramaziokohler/compas_cadwork) · [Docs](https://gramaziokohler.github.io/compas_cadwork/latest/) · [GKR project](https://gramaziokohler.arch.ethz.ch/web/e/forschung/472.html) |

## Newer and independent contributors (lightning talks)

| Who | Affiliation | Talk angle | Links |
| --- | --- | --- | --- |
| `mohammad_amin` | Independent | COMPAS Forge: a Rust-backed extension for geometry validation, mesh repair and assembly clearance | [Forum announcement](https://forum.compas-framework.org/t/compas-forge-a-high-performance-rust-extension-for-geometry-validation-mesh-repair-and-assembly-clearance/1112/1) |
| Chimera author (`mononym`) | PhD candidate, ULB/AlICe | Constructing architectural axonometries with COMPAS | [Forum thread](https://forum.compas-framework.org/t/code-sharing-constructing-axonometries-with-compas-open-to-feedback/761/1) |
| Alicia Nahmad Vazquez & Li Chen | University of Calgary SAPL; Generative Technology | Custom-fit PPE mask inserts, a use of COMPAS outside construction | [ACADIA 2021 paper](https://papers.cumincad.org/data/works/att/acadia21_48.pdf) |
| [Luis Salamanca](https://datascience.ch/people/luis-salamanca) | Swiss Data Science Center | AIXD and ARA: AI-assisted inverse design | [AIXD](https://www.datascience.ch/articles/aixd-a-toolbox-for-generative-ai-for-architects-and-engineers) · [ARA paper](https://link.springer.com/chapter/10.1007/978-3-031-68275-9_19) |

## Suggested session pairings

1. **COMPAS in production:** De Rycke, LEKO Labs, cadwork
2. **Robots on site:** Parascho, Dörfler
3. **Differentiable and data-driven design:** Pastrana, Salamanca
4. **Open AEC interop:** IfcOpenShell, Speckle, McNeel
5. **Lightning round:** COMPAS Forge, Chimera, PPE inserts, Sandskript
