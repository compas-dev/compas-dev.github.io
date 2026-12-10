<script setup lang="ts">
// Wraps a code block in a Browser example: `::run-in-browser` around the ```python fence.
// The code is read from the rendered block, so the page shows exactly what runs.
// Pyodide and the viewer load in an iframe (public/runner/index.html) on the first click only.

type RunnerMessage =
  | { type: "ready" }
  | { type: "status"; text: string }
  | { type: "stdout"; text: string }
  | { type: "error"; text: string }
  | { type: "done" };

const colorMode = useColorMode();
const root = ref<HTMLElement>();
const frame = ref<HTMLIFrameElement>();

const started = ref(false);
const ready = ref(false);
const state = ref<"idle" | "busy" | "done" | "error">("idle");
// The label changes to "Run again" only once a run has finished, not while the first one loads.
const hasRun = ref(false);
const status = ref("");
const output = ref<string[]>([]);
const error = ref("");

const dark = computed(() => colorMode.value === "dark");
// Fixed at first load; later theme changes are posted to the runner.
const src = ref("");

function code() {
  return root.value?.querySelector("pre code")?.textContent ?? "";
}

function send(message: object) {
  frame.value?.contentWindow?.postMessage(message, location.origin);
}

function run() {
  output.value = [];
  error.value = "";
  state.value = "busy";
  if (!started.value) {
    src.value = `/runner/?theme=${dark.value ? "dark" : "light"}`;
    started.value = true;
    status.value = "Starting";
    return; // The runner says "ready" when it can take the code.
  }
  if (ready.value) send({ type: "run", code: code() });
}

function onMessage(event: MessageEvent<RunnerMessage>) {
  if (event.origin !== location.origin || event.source !== frame.value?.contentWindow) return;
  const message = event.data;
  switch (message.type) {
    case "ready":
      ready.value = true;
      send({ type: "run", code: code() });
      break;
    case "status":
      status.value = message.text;
      break;
    case "stdout":
      output.value.push(message.text);
      break;
    case "error":
      error.value = message.text;
      state.value = "error";
      hasRun.value = true;
      break;
    case "done":
      state.value = "done";
      hasRun.value = true;
      break;
  }
}

watch(dark, (value) => send({ type: "theme", dark: value }));

onMounted(() => window.addEventListener("message", onMessage));
onBeforeUnmount(() => window.removeEventListener("message", onMessage));
</script>

<template>
  <div ref="root" class="my-5" data-run-in-browser>
    <slot></slot>

    <div class="flex flex-wrap items-center gap-x-4 gap-y-2 -mt-2">
      <UButton
        :icon="hasRun ? 'i-heroicons-arrow-path' : 'i-heroicons-play'"
        :loading="state === 'busy'"
        :label="hasRun ? 'Run again' : 'Run in your browser'"
        @click="run"
      />
      <p class="text-sm text-muted" aria-live="polite">
        <template v-if="state === 'busy'">{{ status }}…</template>
        <template v-else-if="!started">
          Runs here, with Python in your browser. The first run downloads about 12 MB.
        </template>
      </p>
    </div>

    <div v-if="started" class="mt-4 overflow-hidden rounded-lg border border-default">
      <iframe
        ref="frame"
        :src="src"
        title="Result of the example, drawn in COMPAS ThreeJS"
        class="block h-80 w-full sm:h-96"
      ></iframe>
      <div
        v-if="output.length || error"
        class="border-t border-default bg-muted px-4 py-3 font-mono text-sm"
      >
        <pre v-if="output.length" class="whitespace-pre-wrap text-default">{{ output.join("\n") }}</pre>
        <pre v-if="error" class="whitespace-pre-wrap text-error">{{ error }}</pre>
      </div>
    </div>
  </div>
</template>
