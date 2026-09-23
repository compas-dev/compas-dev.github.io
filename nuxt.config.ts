// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: "2025-07-15",
  devtools: { enabled: true },

  modules: ["@nuxt/ui", "@nuxt/content", "@nuxt/eslint", "@nuxt/fonts", "@nuxt/icon", "@nuxt/image", "@nuxt/scripts", "@nuxtjs/google-fonts"],

  css: ["@/assets/css/main.css"],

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

  mdc: {
    // components: {
    //   prose: true,
    // },
  },

  googleFonts: {
    families: {
      'Roboto': [100, 300, 400, 500, 700, 900],
      'Roboto Mono': [100, 300, 400, 500, 700],
    },
    display: "swap",
  },

  app: {
    baseURL: "/thmd9hufg8eg28v94dknpxbuy8a6z/",
    head: {
      title: "COMPAS",
      htmlAttrs: {
        lang: "en",
      },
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
        highlight: {
          theme: "github-dark", // or any built-in Shiki theme
        },
      },
    },
  },
});
