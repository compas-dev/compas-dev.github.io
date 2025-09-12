export const useSocial = () => {
  return useAsyncData("social", () => queryCollection("social").first());
};
