---
title: Installation in Rhino
description: Use COMPAS in the Rhino 8 Script Editor.
headline: Overview
---

Rhino 8 ships with its own Python 3 and installs packages for you. You don't need a separate Python. COMPAS 3 doesn't run in IronPython, the Python of Rhino 7 and of `#! python2` scripts.

::steps

### Open the Script Editor

Type `ScriptEditor` at the Rhino command prompt and create a new Python 3 script.

### Declare COMPAS as a requirement

Put these lines at the top of the script. On the first run Rhino installs COMPAS and `compas_rhino`, its Rhino integration, from PyPI.

```python
#! python3
# r: compas, compas_rhino
```

### Verify the installation

Run this script:

```python
#! python3
# r: compas, compas_rhino

import compas

print(compas.__version__)
```

The console prints the installed version, for example :compas-version.

::

::tip
Extensions install the same way. Add them to the requirement line, for example `# r: compas, compas_rhino, compas_cgal`. See [Packages](/packages) for what is available.
::
