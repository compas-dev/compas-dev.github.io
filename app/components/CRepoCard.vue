<template>
  <UPageCard
    :title="name"
    :description="description"
  >
  </UPageCard>
</template>

<script setup lang="ts">
defineProps({
  name: { type: String, required: true },
  organization: { type: String, default: "" },
  description: { type: String, default: "" },
  topics: { type: Array<string>, default: () => [] },
  image: { type: String, default: "" },
});
</script>

<style></style>
