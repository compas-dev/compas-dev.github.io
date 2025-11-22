<template>
  <UApp>
    <CNavBar />
    <UMain>
      <NuxtLayout>
        <NuxtPage />
      </NuxtLayout>
    </UMain>
    <USeparator />
    <CFooter />
  </UApp>
</template>

<script setup lang="ts">
useHead({
  title: "COMPAS",
  meta: [{ name: "description", content: "The Progressive Python Framework for AEC" }],
});
</script>
