<script setup lang="ts">
const { data: home } = await useAsyncData("home", () => queryCollection("home").first());
// Newest first; projects from the same year in alphabetical order.
const { data: projects } = await useAsyncData("projects-all", () => queryCollection("projects").all(), {
  transform: (all) => [...all].sort((a, b) => b.year - a.year || a.title.localeCompare(b.title)),
});

const title = computed(() => home.value?.projects.title ?? "Made with COMPAS");
usePageSeo(title, () => home.value?.projects.description);

const submitProjectUrl = "https://github.com/compas-dev/compas-dev.github.io/issues/new?template=made-with-compas.yml";
</script>

<template>
  <UContainer class="py-8">
    <UPageHeader
      :title="title"
      :description="home?.projects.description"
      :ui="{ description: 'max-w-prose font-light' }"
    >
      <div class="mt-6">
        <UButton
          :to="submitProjectUrl"
          label="Submit your project"
          trailing-icon="i-heroicons-arrow-up-right"
          color="neutral"
          variant="outline"
        />
      </div>
    </UPageHeader>

    <ul
      v-if="projects?.length"
      class="mt-12 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-4"
    >
      <li
        v-for="project in projects"
        :key="project.path"
      >
        <CProjectCard
          :project="project"
          heading-level="h2"
        />
      </li>
    </ul>
  </UContainer>
</template>
