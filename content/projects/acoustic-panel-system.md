---
title: "Acoustic Panel System"
place: "Immersive Design Lab, ETH Zurich, Switzerland"
year: 2021
by: "Gramazio Kohler Research, ETH Zurich"
summary: "29 bespoke 3D-printed diffuser panels whose undulating surfaces were generated and tuned for how they scatter sound."
image: "projects/acoustic-panel-system.avif"
alt: "A tall grey room lined with undulating printed wall panels, with white loudspeaker columns and a person walking past"
url: "https://gramaziokohler.arch.ethz.ch/web/e/projekte/429.html"
facts:
  - label: "Panels"
    value: "29, each one different"
  - label: "Fabrication"
    value: "Robotic 3D contour printing"
  - label: "Testing"
    value: "Six designs printed at 1:10 and measured"
credits: "Gramazio Kohler Research, ETH Zurich, with Rocket Science AG and Strauss Elektroakustik GmbH. Fabrication: Aectual. In cooperation with ETH Real Estate Management."
---
The Immersive Design Lab at ETH Zurich, a laboratory for extended reality in design, architecture and engineering, needed a room with very even acoustics. Gramazio Kohler Research developed a computational design system that generates doubly curved, undulating panel surfaces, optimised to diffuse sound and to be printable. Six candidate designs were sand printed at 1:10 scale and measured with the robotic acoustic setup of the DDAD research project; the best one became 29 bespoke panels, printed and finished by Aectual, which went on to offer the panels as a mass-customisable product.

## How COMPAS was used

The geometry generation was written in Python on COMPAS and COMPAS NURBS, so that it could be reproduced without proprietary software. It runs from Grasshopper through COMPAS RPC, alongside a quick FFT-based acoustic assessment and a fabricability analysis for the 3D contour printer.
