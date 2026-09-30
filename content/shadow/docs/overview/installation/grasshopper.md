---
title: Installation in Grasshopper
description: Use COMPAS in the Grasshopper Python 3 Script component.
headline: Overview
---

Grasshopper in Rhino 8 uses the same Python as the Rhino Script Editor, so packages installed in one are available in the other.

::steps

### Add a Python 3 Script component

In Grasshopper, place a **Python 3 Script** component on the canvas and double-click it to open the editor.

### Declare COMPAS as a requirement

Put these lines at the top of the script. On the first run Rhino installs COMPAS from PyPI.

```python
#! python3
# r: compas
```

### Verify the installation

Paste this into the component and connect a **Panel** to its `a` output:

```python
#! python3
# r: compas

import compas

a = compas.__version__
```

The panel shows the installed version, for example :compas-version.

::

::tip
Extensions install the same way. Add them to the requirement line, for example `# r: compas, compas_cgal`. See [Packages](/packages) for what is available.
::
