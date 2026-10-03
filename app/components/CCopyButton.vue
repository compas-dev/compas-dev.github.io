<script setup lang="ts">
// Ghost copy control: swaps to a check for 2000ms on success (DESIGN.md, Install Pill).
const props = defineProps<{ text: string; label: string; ariaLabel?: string }>();

const state = ref<"idle" | "copied" | "failed">("idle");
let timer: ReturnType<typeof setTimeout> | undefined;

async function copy() {
  try {
    await navigator.clipboard.writeText(props.text);
    state.value = "copied";
  } catch {
    // Insecure context or denied permission: say so instead of pretending.
    state.value = "failed";
  }
  clearTimeout(timer);
  timer = setTimeout(() => (state.value = "idle"), 2000);
}

onBeforeUnmount(() => clearTimeout(timer));
</script>

<template>
  <UButton
    color="neutral"
    variant="ghost"
    size="sm"
    :icon="state === 'copied' ? 'i-heroicons-check' : state === 'failed' ? 'i-heroicons-exclamation-triangle' : 'i-heroicons-clipboard'"
    :label="state === 'copied' ? 'Copied' : state === 'failed' ? 'Copy failed' : label"
    :aria-label="ariaLabel"
    @click="copy"
  />
  <span
    class="sr-only"
    aria-live="polite"
  >{{ state === "copied" ? "Copied to clipboard" : state === "failed" ? "Could not copy" : "" }}</span>
</template>
