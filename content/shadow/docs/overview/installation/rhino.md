---
title: Installation in Rhino
description: Use COMPAS in the Rhino 8 Script Editor.
headline: Overview
---

Rhino 8 ships with its own Python and installs packages for you. You don't need a separate Python.

::steps

### Open the Script Editor

Type `ScriptEditor` at the Rhino command prompt and create a new Python 3 script.

### Declare COMPAS as a requirement

Put these lines at the top of the script. On the first run Rhino installs COMPAS from PyPI.

```python
#! python3
# r: compas
```

### Verify the installation

Run this script:

```python
#! python3
# r: compas

import compas

print(compas.__version__)
```

The console prints the installed version, for example :compas-version.

::

::tip
Extensions install the same way. Add them to the requirement line, for example `# r: compas, compas_cgal`. See [Packages](/packages) for what is available.
::
