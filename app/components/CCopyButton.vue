<script setup lang="ts">
// Ghost copy control: swaps to a check for 2000ms on success (DESIGN.md, Install Pill).
// Without `label` it renders icon-only, and `ariaLabel` becomes its accessible name.
const props = withDefaults(defineProps<{ text: string; label?: string; ariaLabel?: string; size?: "xs" | "sm" | "md" }>(), {
  label: undefined,
  ariaLabel: undefined,
  size: "sm",
});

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
    :size="size"
    :icon="state === 'copied' ? 'i-heroicons-check' : state === 'failed' ? 'i-heroicons-exclamation-triangle' : 'i-heroicons-clipboard'"
    :label="label ? (state === 'copied' ? 'Copied' : state === 'failed' ? 'Copy failed' : label) : undefined"
    :aria-label="ariaLabel"
    class="focus-visible:ring-2 focus-visible:ring-primary"
    @click="copy"
  />
  <span
    class="sr-only"
    aria-live="polite"
  >{{ state === "copied" ? "Copied to clipboard" : state === "failed" ? "Could not copy" : "" }}</span>
</template>
