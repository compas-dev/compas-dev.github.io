// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: "2025-07-15",
  devtools: { enabled: true },

  modules: ["@nuxt/content", "@nuxt/eslint", "@nuxt/fonts", "@nuxt/icon", "@nuxt/image", "@nuxt/scripts", "@nuxtjs/google-fonts", "@nuxt/ui-pro"],

  css: ["@/assets/css/main.css"],

  image: {
    dir: "assets/images",
  },

  mdc: {
    components: {
      prose: true,
    },
  },

  googleFonts: {
    families: {
      Roboto: [100, 300, 400, 500, 700, 900],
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
    // public: {
    //   cmsHost: "https://api.vaulted-floors.com",
    //   mediaUrl: "https://media.vaulted-floors.com",
    // },
  },
});
