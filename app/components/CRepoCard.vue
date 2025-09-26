<template>
  <UCard>
    <template #header>
      <h3>{{ name }}</h3>
    </template>
    <p>{{ description }}</p>
  </UCard>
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
