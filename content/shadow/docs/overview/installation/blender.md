---
title: Installation in Blender
description: Install COMPAS as a Blender extension.
headline: Overview
---

COMPAS is a Blender extension with all its dependencies included. You need Blender 4.2 or newer.

::steps

### Install the extension

In Blender, open **Edit › Preferences › Get Extensions**, search for **COMPAS** and click **Install**.

### Verify the installation

Open the **Scripting** workspace and run this in the Python Console:

```python
import compas
print(compas.__version__)
```

The console prints the installed version, for example :compas-version.
