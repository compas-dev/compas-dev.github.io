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

// Name and descriptor are authored in content/branding.yml.
const { data: branding } = await useBranding();
const name = computed(() => branding.value?.title ?? "COMPAS");
const descriptor = computed(() => branding.value?.description ?? "");

useHead({
  // "COMPAS: Packages" on inner pages, "COMPAS: <descriptor>" on the homepage.
  titleTemplate: (title) => [name.value, title || descriptor.value].filter(Boolean).join(": "),
});

// Site-wide defaults. Pages override the description; news posts override the share image.
useSeoMeta({
  description: descriptor,
  ogSiteName: name,
  // Social scrapers don't read AVIF, so the share card takes a PNG variant of the hero.
  ogImage: new URL(img("compas_hero.avif", { width: 1200, format: "png" }), siteUrl).href,
  twitterCard: "summary_large_image",
});
</script>
