<template>
  <UPageCard :description="description">
    <!-- A real heading so the grid is navigable by heading. `!` beats the unlayered
         uppercase heading rule: package names are identifiers (compas_blender). -->
    <template #title>
      <h3 class="normal-case!">{{ name }}</h3>
    </template>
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
