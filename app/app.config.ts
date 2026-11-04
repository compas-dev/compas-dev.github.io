export default defineAppConfig({
  ui: {
    // COMPAS Magenta (main.css). Primary is set directly through --ui-primary.
    colors: {
      accent: "magenta",
    },
    pageHero: {
      slots: {
        root: "bg-gradient-to-b from-slate-50 to-white dark:from-slate-900 dark:to-void",
        // Nuxt UI's default bottom padding left a dead band before the logo wall.
        container: "pt-24 pb-12 sm:pt-32 sm:pb-16 lg:pt-40 lg:pb-20",
        title: "",
        // Light Lede Rule: a large paragraph at 300 so it does not compete with the heading.
        description: "font-light",
      },
    },
    pageSection: {
      slots: {
        root: "",
        // Graphite: structural ink that inverts to white in dark (Adaptive Ink Rule).
        title: "text-secondary",
        description: "font-light text-pretty",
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
        // Title role: mono 700, not uppercased (same as pageCard).
        title: "text-lg font-headings font-bold",
        description: "text-base",
      },
    },
    pageCTA: {
      slots: {
        root: "bg-gradient-to-b from-slate-50 to-white dark:from-slate-900 dark:to-void",
        title: "",
        description: "",
      },
    },
  },
});
