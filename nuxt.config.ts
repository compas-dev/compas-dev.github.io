// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: "2025-07-15",
  devtools: { enabled: true },

  modules: ["@nuxt/ui", "@nuxt/content", "@nuxt/eslint", "@nuxt/fonts", "@nuxt/icon", "@nuxt/image", "@nuxt/scripts"],

  css: ["@/assets/css/main.css"],

  // Nuxt UI only generates component variants for colours listed here. `accent` is
  // COMPAS Magenta, the highlight colour (DESIGN.md); the rest are Nuxt UI's defaults.
  ui: {
    theme: {
      colors: ["primary", "secondary", "accent", "success", "info", "warning", "error", "neutral"],
    },
  },

  image: {
    dir: "assets/images",
    // Negotiate down the chain: AVIF where supported, WebP next, source format last.
    // Sources are pre-optimized by `npm run optimize:media`; this governs delivery variants.
    format: ["avif", "webp"],
    quality: 80,
    // Match the breakpoints in DESIGN.md. `2xl` is sized for the 95rem (1520px) container.
    screens: {
      xs: 320,
      sm: 640,
      md: 768,
      lg: 1024,
      xl: 1280,
      "2xl": 1536,
    },
  },

  // Replaces @nuxt/image's /_ipx handler, which hangs `nuxt generate`. See server/ipx.ts.
  serverHandlers: [{ route: "/_ipx/**", handler: "~~/server/ipx.ts" }],

  mdc: {
    // components: {
    //   prose: true,
    // },
  },

  // @nuxt/fonts self-hosts these at build time. Weights match font-light/normal/medium/semibold/bold in use.
  fonts: {
    defaults: { weights: [300, 400, 500, 600, 700] },
    families: [{ name: "Roboto Mono", weights: [400, 700] }],
  },

  app: {
    head: {
      htmlAttrs: {
        lang: "en",
      },
      // GitHub Pages cannot send headers, so the CSP ships as a meta tag. Only directives
      // that cannot break Nuxt, MailerLite or dev mode; a script-src allow-list needs a
      // test against the live signup form first (see item 14 in https://github.com/compas-dev/compas.dev/issues/14).
      meta: [
        {
          "http-equiv": "Content-Security-Policy",
          content: "object-src 'none'; base-uri 'self'; upgrade-insecure-requests",
        },
      ],
      link: [{ rel: "icon", type: "image/x-icon", href: "/favicon.ico" }],
      script: [],
    },
  },

  runtimeConfig: {
    public: {
      siteUrl: "https://compas.dev",
    },
  },

  content: {
    build: {
      markdown: {
        // One theme per colour mode: a dark-only theme leaves pale tokens on the light code ground.
        // `langs` replaces Nuxt Content's default list, so it repeats those and adds python,
        // which the docs use most and which otherwise renders unhighlighted.
        highlight: {
          // All three keys: Nuxt UI merges its own material themes into any key left out.
          theme: { default: "github-light", light: "github-light", dark: "github-dark" },
          langs: ["bash", "css", "html", "js", "json", "md", "mdc", "python", "ts", "vue", "yaml"],
        },
      },
    },
  },
});
