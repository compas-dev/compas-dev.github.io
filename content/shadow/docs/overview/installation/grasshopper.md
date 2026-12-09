---
title: Installation in Grasshopper
description: Use COMPAS in the Grasshopper Python 3 Script component.
headline: Overview
---

Grasshopper in Rhino 8 uses the same Python 3 as the Rhino Script Editor, so packages installed in one are available in the other. COMPAS 3 doesn't run in IronPython, the Python of the GhPython component.

::steps

### Add a Python 3 Script component

In Grasshopper, place a **Python 3 Script** component on the canvas and double-click it to open the editor.

### Declare COMPAS as a requirement

Put these lines at the top of the script. On the first run Rhino installs COMPAS and `compas_ghpython`, its Grasshopper integration, from PyPI. `compas_ghpython` brings `compas_rhino` along.

```python
#! python3
# r: compas, compas_ghpython
```

### Verify the installation

Paste this into the component and connect a **Panel** to its `a` output:

```python
#! python3
# r: compas, compas_ghpython

import compas

a = compas.__version__
```

The panel shows the installed version, for example :compas-version.

::

::tip
Extensions install the same way. Add them to the requirement line, for example `# r: compas, compas_ghpython, compas_cgal`. See [Packages](/packages) for what is available.
::
