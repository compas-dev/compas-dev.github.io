export default defineAppConfig({
  ui: {
    pageHero: {
      slots: {
        root: "bg-gradient-to-b from-slate-50 to-white dark:from-slate-900 dark:to-slate-950",
        title: "",
        description: "",
      },
    },
    pageSection: {
      slots: {
        root: "",
        // Graphite: structural ink that inverts to white in dark (Adaptive Ink Rule).
        title: "text-secondary",
        description: "",
        features: "",
      },
    },
    // Title role at 1.125rem, descriptions on the 16px body floor (Nuxt UI ships 15px).
    // Card titles render as <p>, outside the global heading rule, so they take the
    // mono face here. No uppercase: package names are identifiers (compas_blender).
    pageCard: {
      slots: {
        title: "text-lg font-headings font-bold",
        description: "text-base",
      },
    },
    pageFeature: {
      slots: {
        title: "text-lg",
        description: "text-base",
      },
    },
    pageCTA: {
      slots: {
        root: "bg-gradient-to-b from-slate-50 to-white dark:from-slate-900 dark:to-slate-950",
        title: "",
        description: "",
      },
    },
  },
});
