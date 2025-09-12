export const useNavigation = () => {
  return useAsyncData("navigation", () => queryCollection("navigation").first());
};
