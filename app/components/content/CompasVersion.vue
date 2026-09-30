<script setup lang="ts">
// The newest release post is kept current by the sync-releases workflow, so its title is the latest version.
// Not awaited: shadow pages mount this after hydration, outside a pending <Suspense>, where an async setup renders nothing.
const { data: version } = useAsyncData(
  "compas-version",
  () => queryCollection("news").where("type", "=", "Release").order("date", "DESC").select("title").first(),
  { transform: (post) => post?.title.replace("COMPAS ", "") },
);
</script>

<template>
  <ProseCode>{{ version }}</ProseCode>
</template>
