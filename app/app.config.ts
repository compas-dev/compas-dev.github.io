export default defineAppConfig({
  ui: {
    pageHero: {
      slots: {
        root: "bg-gradient-to-b from-gray-50 to-white dark:from-gray-900 dark:to-gray-950 py-16 sm:py-24",
        title: "text-primary mx-auto sm:w-6xl",
        description: "",
      },
    },
    pageSection: {
      slots: {
        root: "bg-gradient-to-b from-gray-50 to-white dark:from-gray-900 dark:to-gray-950 py-16 sm:py-24",
        title: "text-secondary mx-auto sm:w-6xl",
        description: "",
        features: "",
      },
    },
    pageCTA: {
      slots: {
        root: "bg-gradient-to-b from-gray-50 to-white dark:from-gray-900 dark:to-gray-950 py-16 sm:py-24",
        title: "text-primary",
        description: "",
      },
    },
  },
});
