<template>
  <UContainer>
    <section class="text-center py-8 sm:py-16">
      <h1 class="text-primary dark:text-white text-4xl sm:text-6xl font-bold">{{ title }}</h1>
      <p class="mx-auto my-8 text-xl sm:text-2xl sm:w-xl">{{ description }}</p>
      <div class="flex items-center justify-center gap-3">
        <UButton
          v-for="(action, index) in callsToAction"
          :key="index"
          size="lg"
          :icon="action.icon"
          :to="action.to"
          :color="index === 0 ? 'primary' : 'neutral'"
          :variant="index === 0 ? 'solid' : 'outline'"
        >
          {{ action.label }}
        </UButton>
      </div>
    </section>
  </UContainer>
</template>

<script setup lang="ts">
defineProps({
  title: { type: String, required: true },
  description: { type: String, required: true },
  callsToAction: {
    type: Array as () => Array<{ label: string; icon: string; to: string }>,
    required: false,
    default: () => [],
  },
});
</script>
