export const useNewsList = () => {
  return useAsyncData("news-list", () =>
    queryCollection("news")
      .order("date", "DESC")
      // Card fields only: post bodies stay out of the /news payload.
      .select("path", "title", "description", "date", "type", "image", "author", "featured", "draft")
      .all(),
  );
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
    // Frontmatter dates are calendar days; formatting them in local time shifts them west of UTC.
    timeZone: "UTC",
  });
};
