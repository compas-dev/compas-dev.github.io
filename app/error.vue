<script setup lang="ts">
import type { NuxtError } from "#app";

const props = defineProps<{ error: NuxtError }>();

// Visitors get plain copy: a 404's default statusMessage embeds the raw path, and other
// messages can carry internals.
const content = computed(() =>
  props.error.statusCode === 404
    ? { statusCode: 404, statusMessage: "Page not found", message: "Nothing lives at this address. It may have moved while the site was rebuilt." }
    : { statusCode: props.error.statusCode, statusMessage: "Something went wrong", message: "This page failed to load. Reload it, or start over from the homepage." },
);

useHead({ title: () => `${content.value.statusMessage} · COMPAS` });
</script>

<template>
  <UApp>
    <CNavBar />
    <!-- The button is the page's one signal; the status code stays muted (Two Signal Rule). -->
    <UError
      id="main"
      :error="content"
      :ui="{ statusCode: 'text-muted tabular-nums' }"
    />
    <USeparator />
    <CFooter />
  </UApp>
</template>
