<template>
  <div>
    <UPageHero
      title="Framework"
      description="The COMPAS framework is a collection of Python packages that provide the core functionality of the COMPAS ecosystem."
      :links="callsToAction"
      orientation="horizontal"
    >
      <ContentRenderer
        v-if="installFramework"
        :value="installFramework"
      />
    </UPageHero>

    <UPageSection></UPageSection>
  </div>
</template>

<script setup lang="ts">
const callsToAction = [
  { label: "Documentation", icon: "i-heroicons-rocket-launch", to: "/docs/getting-started/introduction" },
  { label: "Examples", icon: "i-heroicons-book-open", to: "/resources/examples", variant: "subtle" as const },
];

const { data: installFramework } = await useAsyncData("install-framework", () => queryCollection("snippets").path("/snippets/install-framework").first());
</script>
