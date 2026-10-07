---
title: "Fluid Forms"
place: "ETH Zurich, Switzerland"
year: 2022
by: "Digital Building Technologies, ETH Zurich"
summary: "A two-metre shell of translucent, blue-streaked plastic, robotically 3D printed along curved, non-planar paths that follow its principal curvatures."
image: "projects/fluid-forms.avif"
alt: "A two-metre printed shell with flaring, saddle-shaped tiers and blue and silver print lines, standing outdoors as a person walks past"
url: "https://dbt.arch.ethz.ch/project/fluid-forms/"
facts:
  - label: "Size"
    value: "2.0 m high, 1.4 m wide, 120 kg"
  - label: "Parts"
    value: "40, screwed together for disassembly"
  - label: "Printing"
    value: "About 140 hours of robot time"
credits: "Design and fabrication: Ioanna Mitropoulou. Advisors: Prof. Benjamin Dillenburger, Prof. Olga Diamanti and Prof. Amir Vaxman. Technical support: Tobias Hartmann, Philippe Fleischmann and Matthias Leschok. Documentation: Dominik Vogel and Andrei Jipa."
---
Fluid Forms is a lightweight shell, two metres tall, inspired by the Costa minimal surface. Instead of stacking flat layers, a robot printed it along non-planar paths aligned with the surface's principal curvature directions, steered by a vector-field optimisation tuned to the constraints of the process. Printing this way needs less sacrificial support and gives better precision and surface quality where the shell curves sharply, while undulations across the print direction stiffen it. The 40 parts, in translucent PETG mixed with blue and silver, are screwed together so the shell can be taken apart and recycled.

## How COMPAS was used

The non-planar print paths were generated with COMPAS Slicer. Fluid Forms was one of the projects that led Ioanna Mitropoulou and Joris Burger to develop COMPAS Slicer, the COMPAS package for slicing geometry into print paths for robotic 3D printing.
