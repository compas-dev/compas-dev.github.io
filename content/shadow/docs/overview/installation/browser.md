---
title: Installation in the browser
description: Run COMPAS in a web page with Pyodide, and draw the results with COMPAS ThreeJS.
headline: Overview
---

[Pyodide](https://pyodide.org) is Python compiled to WebAssembly: it runs inside the web page, with nothing to install on the computer. COMPAS installs into it from PyPI on page load. The geometry is serialized with [compas_pb](https://github.com/gramaziokohler/compas_pb) and drawn by [COMPAS ThreeJS](https://github.com/compas-dev/compas_threejs_ts).

::steps

### Requirements

A recent browser, and Python on your computer to serve the page. Browsers don't run modules from files opened directly, so the page needs a local web server.

### Create the page

Make a folder with two files. `index.html` loads Python, installs COMPAS and draws whatever `main.py` returns:

```html [index.html]
<!doctype html>
<meta charset="utf-8">
<title>COMPAS in the browser</title>
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/@compas-dev/compas-threejs-ts@1.5.0/dist-lib/style.css">
<div id="viewer" style="position: fixed; inset: 0"></div>
<script type="module">
  import { createViewer } from "https://cdn.jsdelivr.net/npm/@compas-dev/compas-threejs-ts@1.5.0/+esm";
  import { loadPyodide } from "https://cdn.jsdelivr.net/pyodide/v314.0.7/full/pyodide.mjs";

  const viewer = createViewer(document.querySelector("#viewer"), { defaultLighting: true });

  const pyodide = await loadPyodide();
  await pyodide.loadPackage(["micropip", "numpy", "typing-extensions", "protobuf"]);
  await pyodide.runPythonAsync(`
import micropip
await micropip.install(["compas", "compas_pb"], deps=False)
`);

  const script = await (await fetch("main.py")).text();
  const result = await pyodide.runPythonAsync(script);
  viewer.dispatch(result.toJs());
</script>
```

`main.py` holds your COMPAS code. Its last line is the geometry to draw:

```python [main.py]
import compas
from compas.geometry import Box
from compas_pb import pb_dump_bts

print(compas.__version__)

pb_dump_bts(Box(1, 2, 3).to_polygonal_surface().to_mesh())
```

### Open the page

From the folder, start a web server and open [http://localhost:8000](http://localhost:8000):

```bash
python -m http.server
```

### Verify the installation

A box appears, and the browser's developer console prints the COMPAS version, for example :compas-version.

::

::tip
`deps=False` keeps the download lean. COMPAS geometry and meshes need only numpy and typing-extensions, and compas_pb needs protobuf; all three come from Pyodide. Letting micropip resolve everything also pulls in scipy, shapely and networkx, which brings matplotlib, and they're large. COMPAS imports them only when a function needs them: add them with `pyodide.loadPackage` if your code does, for example for graphs or best-fit geometry.
::

Each page load installs the newest COMPAS release. To keep a version fixed, write it in the install line, for example `"compas==3.0.0"`.
