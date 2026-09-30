<template>
  <UApp>
    <CNavBar />
    <UMain
      id="main"
      class="pb-16"
    >
      <NuxtLayout>
        <NuxtPage />
      </NuxtLayout>
    </UMain>
    <USeparator />
    <CFooter />
  </UApp>
</template>

<script setup lang="ts">
const img = useImage();
const { siteUrl } = useRuntimeConfig().public;

useHead({
  titleTemplate: (title) => (title ? `${title} · COMPAS` : "COMPAS · The Progressive Python Framework for AEC"),
});

// Site-wide defaults. Pages override the description; news posts override the share image.
useSeoMeta({
  description: "The Progressive Python Framework for AEC",
  ogSiteName: "COMPAS",
  // Social scrapers don't read AVIF, so the share card takes a PNG variant of the hero.
  ogImage: new URL(img("compas_hero.avif", { width: 1200, format: "png" }), siteUrl).href,
  twitterCard: "summary_large_image",
});
</script>
