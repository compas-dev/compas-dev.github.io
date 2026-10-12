// Serves /_ipx/** in place of @nuxt/image's own handler, which wraps IPX in a Node
// middleware (ipx 4 beta, via srvx/node). Under `nuxt generate` the prerenderer feeds that
// middleware a mock request whose events never fire, so the first image request never
// settles and the build stops silently with exit code 0 and no images written. Calling
// IPX's fetch handler directly avoids the Node bridge. Registered in nuxt.config.ts; drop
// it once @nuxt/image ships a fixed handler (check `nuxt generate` writes .output/public/_ipx).
import { resolve } from "node:path";
import { createIPX, createIPXFetchHandler, ipxFSStorage, parseIPXURL } from "ipx";
import { defineEventHandler, toWebRequest } from "h3";

const BASE = "/_ipx";

// Same folder as `image.dir` in nuxt.config.ts. Only dev and prerender run this, both from
// the project root; the deployed site is static.
const ipx = createIPX({ storage: ipxFSStorage({ dir: resolve(process.cwd(), "app/assets/images") }) });

const handler = createIPXFetchHandler(ipx, {
  parseURL(url) {
    const { origin, pathname, search } = new URL(url);
    return parseIPXURL(origin + (pathname.slice(BASE.length) || "/") + search);
  },
});

export default defineEventHandler((event) => handler(toWebRequest(event)));
