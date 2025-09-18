export const useBranding = () => {
  return useAsyncData("branding", () => queryCollection("branding").first());
};
