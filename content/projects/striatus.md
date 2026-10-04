---
title: "Striatus"
place: "Venice, Italy"
year: 2021
by: "Block Research Group, ETH Zurich, with ZHA CODE"
summary: "An arched footbridge of 3D-printed concrete blocks, assembled without mortar or reinforcement."
image: "projects/striatus.avif"
alt: "A grey arched concrete footbridge with timber steps in a tree-lined garden, people walking beneath it"
url: "https://brg.ethz.ch/research/prototypes/744"
order: 2
facts:
  - label: "Footprint"
    value: "16 × 12 m"
  - label: "Longest span"
    value: "15.1 m"
  - label: "3D-printed blocks"
    value: "24.5 t"
credits: "Block Research Group, ETH Zurich, and Zaha Hadid Architects Computation and Design Group (ZHACODE), in collaboration with incremental3D, made possible by Holcim."
---
Striatus is an arched, unreinforced masonry footbridge of 3D-printed concrete blocks, assembled without mortar. It was exhibited at the Giardini della Marinaressa during the 2021 Venice Architecture Biennale. The concrete is printed in layers orthogonal to the main structural forces, giving a "striated", compression-only funicular structure that needs no reinforcement.

## How COMPAS was used

The structural design ran through a COMPAS pipeline, using compas_tna for form finding and compas_3dec and compas_assembly for the analysis of the block assembly and its interface forces. The published project description also credits COMPAS with the data exchange and collaboration between the project teams.
