<script setup lang="ts">
// import { useAllRepoData } from "@/composables/useGithub";

// const callsToAction = [
//   { label: "User Guide", icon: "i-heroicons-rocket-launch", to: "/resources/user-guide" },
//   { label: "Examples", icon: "i-heroicons-book-open", to: "/resources/examples" },
// ];

// interface Repo {
//   name: string;
//   description?: string;
//   topics?: string[];
//   private: boolean;
//   archived: boolean;
// }

// const packages = reactive<Repo[]>([]);
// // const packagesLoaded = ref(false);
// // const packagesError = ref();

// const { data, status, error, refresh } = await useAllRepoData("compas-dev");

// const publicPackages = computed(() => {
//   return packages?.filter((repo) => {
//     return repo.private === false && repo.archived === false && repo.name.startsWith("compas_");
//   });
// });

// const packagesLoaded = computed(() => {
//   return status.value === "success" ? true : false;
// });

// onMounted(async () => {
//   // packagesLoaded.value = status.value === "success" ? true : false;
//   // packagesError.value = error.value;
//   // console.log(error);

//   data.value?.forEach((p) => {
//     packages.push(p as Repo);
//   });
// });

// if (import.meta.browser && packages.length === 0) {
//   await refresh();
// }

const description =
  "COMPAS is a modular ecosystem of packages for computational design and research in architecture, engineering, fabrication, and construction. The core framework is extended through a variety of specialized packages that provide additional functionality and integrations with popular design software.";

usePageSeo("Packages", description);

const { data: framework } = await useFrameworkPackages();
const { data: extensions } = await useExtensionPackages();
</script>

<template>
  <UPageHero
    title="COMPAS Packages"
    :description="description"
    headline="Ecosystem"
    :ui="{ description: 'max-w-[65rem] mx-auto' }"
  />

  <UPageSection title="Framework">
    <UContainer>
      <UPageGrid>
        <template
          v-for="pkg in framework"
          :key="pkg.name"
        >
          <CRepoCard
            :name="pkg.name"
            :organization="pkg.org"
            :description="pkg.description"
          />
        </template>
      </UPageGrid>
    </UContainer>
  </UPageSection>

  <USeparator />

  <UPageSection title="Extensions">
    <UContainer>
      <UPageGrid>
        <template
          v-for="pkg in extensions"
          :key="pkg.name"
        >
          <CRepoCard
            :name="pkg.name"
            :organization="pkg.org"
            :description="pkg.description"
          />
        </template>
      </UPageGrid>
    </UContainer>
  </UPageSection>
</template>
