import type { MaybeRefOrGetter } from "vue";

type Text = MaybeRefOrGetter<string | undefined>;

// Tab title (prefixed with "COMPAS: " by the titleTemplate in app.vue), search snippet and share-card text in one call.
export const usePageSeo = (title: Text, description: Text) =>
  useSeoMeta({ title, description, ogTitle: title, ogDescription: description });
