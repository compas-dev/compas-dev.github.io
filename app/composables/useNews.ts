export const useNewsList = () => {
  return useAsyncData("news-list", () => queryCollection("news").order("date", "DESC").all());
};

export const useNewsPost = (pagePath: Ref<string>) => {
  return useAsyncData(
    () => `news-${pagePath.value}`,
    () => queryCollection("news").path(pagePath.value).first(),
    {
      watch: [pagePath],
    },
  );
};

export const formatNewsDate = (value?: string) => {
  if (!value) return "";
  return new Date(value).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
};
