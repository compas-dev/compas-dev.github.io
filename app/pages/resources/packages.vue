<template>
  <div>
    <CIndexHeader
      title="COMPAS Packages"
      description=""
      :calls-to-action="callsToAction"
    />
    <UContainer
      v-if="!packagesLoaded"
      class="pb-16 text-center"
    >
      <UAlert
        v-if="error"
        title="Error"
        :description="error.message"
        color="error"
        variant="soft"
        class="w-xl mx-auto"
      />
      <UAlert
        v-else
        title="Loading"
        description="Loading packages..."
        color="secondary"
        variant="soft"
        class="w-xl mx-auto"
      />
    </UContainer>
    <UContainer v-else-if="publicPackages?.length">
      <UPageGrid>
        <template
          v-for="repo in publicPackages"
          :key="repo.name"
        >
          <CRepoCard
            :name="repo.name"
            organization="compas-dev"
            :description="repo.description ? repo.description : ''"
            :topics="repo.topics"
          />
        </template>
      </UPageGrid>
    </UContainer>
  </div>
</template>

<script setup lang="ts">
import { useAllRepoData } from "@/composables/useGithub";

const callsToAction = [
  { label: "User Guide", icon: "i-heroicons-rocket-launch", to: "/resources/user-guide" },
  { label: "Examples", icon: "i-heroicons-book-open", to: "/resources/examples" },
];

interface Repo {
  name: string;
  description?: string;
  topics?: string[];
  private: boolean;
  archived: boolean;
}

const packages = reactive<Repo[]>([]);
// const packagesLoaded = ref(false);
// const packagesError = ref();

const { data, status, error, refresh } = await useAllRepoData("compas-dev");

const publicPackages = computed(() => {
  return packages?.filter((repo) => {
    return repo.private === false && repo.archived === false && repo.name.startsWith("compas_");
  });
});

const packagesLoaded = computed(() => {
  return status.value === "success" ? true : false;
});

onMounted(async () => {
  // packagesLoaded.value = status.value === "success" ? true : false;
  // packagesError.value = error.value;
  // console.log(error);

  data.value?.forEach((p) => {
    packages.push(p as Repo);
  });
});

if (import.meta.browser && packages.length === 0) {
  await refresh();
}
</script>
