export default defineAppConfig({
  ui: {
    pageHero: {
      slots: {
        root: "bg-gradient-to-b from-gray-50 to-white dark:from-gray-900 dark:to-gray-950",
        title: "",
        description: "",
      },
    },
    pageSection: {
      slots: {
        root: "",
        title: "",
        description: "",
        features: "",
      },
    },
    pageCTA: {
      slots: {
        root: "bg-gradient-to-b from-gray-50 to-white dark:from-gray-900 dark:to-gray-950",
        title: "",
        description: "",
      },
    },
  },
});
