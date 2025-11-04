export default defineAppConfig({
  ui: {
    pageHero: {
      slots: {
        title: "text-primary mx-auto sm:w-6xl",
        description: "",
      },
    },
    pageSection: {
      slots: {
        title: "text-secondary mx-auto sm:w-6xl",
        description: "",
        features: "",
      },
    },
    pageCTA: {
      slots: {
        title: "text-primary",
        description: "",
      },
    },
  },
});
