<script setup lang="ts">
// "Show it on your project": a badge generator and how to cite COMPAS.
//
// The badge follows Mission Control's own format: it links to the repository's
// entry at compas.dev/mission-control/#<repo name>. Mission Control only resolves
// names it tracks, so we check its public data.json (CORS-open) and say whether
// the repository is listed; an unlisted one still gets a working badge that lands
// on the Mission Control overview.
const props = defineProps<{
  citation: { doi: string; apa: string; bibtex: string };
  submitUrl: string;
}>();

const BADGES = {
  standard: { label: "Standard", src: "https://compas.dev/badge.svg", width: 141, height: 20 },
  flat: { label: "Flat", src: "https://compas.dev/badge-flat.svg", width: 191, height: 28 },
} as const;
const FORMATS = { markdown: "Markdown", rst: "reStructuredText", html: "HTML" } as const;
const MISSION_CONTROL = "https://compas.dev/mission-control/";

const repoInput = ref("");
const style = ref<keyof typeof BADGES>("standard");
const format = ref<keyof typeof FORMATS>("markdown");

// Accepts "owner/repo", a GitHub URL, or a bare repository name.
const repo = computed(() => {
  const value = repoInput.value.trim();
  if (!value) return null;
  const full = value.match(/(?:github\.com[/:])?([\w.-]+)\/([\w.-]+?)(?:\.git)?(?:[/#?].*)?$/i);
  if (full) return { owner: full[1], name: full[2] };
  if (/^[\w.-]+$/.test(value)) return { owner: null, name: value };
  return undefined; // not something we can read
});

const link = computed(() => (repo.value ? `${MISSION_CONTROL}#${repo.value.name}` : MISSION_CONTROL));
const badge = computed(() => BADGES[style.value]);
const snippet = computed(() => {
  const src = badge.value.src;
  if (format.value === "rst") return `.. image:: ${src}\n   :target: ${link.value}\n   :alt: Made with COMPAS`;
  if (format.value === "html") return `<a href="${link.value}"><img src="${src}" alt="Made with COMPAS"></a>`;
  return `[![Made with COMPAS](${src})](${link.value})`;
});

// Mission Control lookup, once per page view.
type Listing = "idle" | "checking" | "listed" | "unlisted" | "unknown";
const listing = ref<Listing>("idle");
const listedAs = ref("");
let repos: Promise<{ name: string; owner: string }[]> | null = null;

function missionControlRepos() {
  repos ??= fetch(`${MISSION_CONTROL}data.json`, { cache: "no-cache" })
    .then((r) => (r.ok ? r.json() : Promise.reject(new Error(String(r.status)))))
    .then((d) => (Array.isArray(d.repos) ? d.repos : []));
  return repos;
}

let timer: ReturnType<typeof setTimeout> | undefined;
watch(repo, (value) => {
  clearTimeout(timer);
  if (!value) {
    listing.value = "idle";
    return;
  }
  listing.value = "checking";
  timer = setTimeout(async () => {
    try {
      const all = await missionControlRepos();
      const hit = all.find(
        (r) => r.name.toLowerCase() === value.name.toLowerCase() && (!value.owner || r.owner.toLowerCase() === value.owner.toLowerCase()),
      );
      if (repo.value !== value) return; // the input moved on
      listing.value = hit ? "listed" : "unlisted";
      listedAs.value = hit ? `${hit.owner}/${hit.name}` : "";
    } catch {
      repos = null;
      listing.value = "unknown";
    }
  }, 300);
});
onBeforeUnmount(() => clearTimeout(timer));

const citeFormat = ref<"apa" | "bibtex">("apa");
const citationText = computed(() => (citeFormat.value === "apa" ? props.citation.apa : props.citation.bibtex.trim()));

const repoId = useId();
const statusId = useId();
</script>

<template>
  <div class="grid grid-cols-1 gap-16 lg:grid-cols-2 lg:gap-0 lg:divide-x lg:divide-default">
    <!-- Badge generator -->
    <div class="flex min-w-0 flex-col gap-6 lg:pr-12">
      <div>
        <h3 class="text-lg text-highlighted">
          Add the badge
        </h3>
        <p class="mt-2 max-w-prose text-base text-toned">
          Paste your repository. The badge links to its page in Mission Control, the COMPAS ecosystem dashboard.
        </p>
      </div>

      <div class="flex flex-col gap-2">
        <label
          :for="repoId"
          class="text-sm font-medium text-highlighted"
        >GitHub repository</label>
        <UInput
          :id="repoId"
          v-model="repoInput"
          placeholder="owner/repository"
          icon="i-simple-icons-github"
          autocomplete="off"
          spellcheck="false"
          size="lg"
          :aria-describedby="statusId"
          :aria-invalid="repo === undefined || undefined"
        />
        <p
          :id="statusId"
          role="status"
          class="min-h-6 text-sm"
          :class="repo === undefined ? 'text-error' : 'text-muted'"
        >
          <template v-if="repo === undefined">
            Use owner/repository, a GitHub link, or the repository name.
          </template>
          <template v-else-if="listing === 'checking'">
            Checking Mission Control…
          </template>
          <template v-else-if="listing === 'listed'">
            <UIcon
              name="i-heroicons-check-circle"
              class="mr-1 size-4 align-[-3px] text-success"
            />Listed in Mission Control as {{ listedAs }}.
          </template>
          <template v-else-if="listing === 'unlisted'">
            Not in Mission Control yet, so the badge opens the overview for now.
            <a
              :href="submitUrl"
              class="text-highlighted underline decoration-dotted underline-offset-4 hover:text-primary"
            >Submit your project</a>
          </template>
          <template v-else-if="listing === 'unknown'">
            Couldn't reach Mission Control. The badge still works.
          </template>
          <template v-else>
            Without a repository, the badge links to the Mission Control overview.
          </template>
        </p>
      </div>

      <div class="flex flex-wrap items-center gap-x-6 gap-y-3">
        <div
          role="radiogroup"
          aria-label="Badge style"
          class="inline-flex rounded-md border border-default p-0.5"
        >
          <button
            v-for="(b, key) in BADGES"
            :key="key"
            type="button"
            role="radio"
            :aria-checked="style === key"
            class="rounded-sm px-3 py-1 text-sm transition-colors focus-visible:outline-2 focus-visible:outline-primary"
            :class="style === key ? 'bg-elevated font-medium text-highlighted' : 'text-muted hover:text-highlighted'"
            @click="style = key"
          >
            {{ b.label }}
          </button>
        </div>
        <div
          role="radiogroup"
          aria-label="Snippet format"
          class="inline-flex rounded-md border border-default p-0.5"
        >
          <button
            v-for="(label, key) in FORMATS"
            :key="key"
            type="button"
            role="radio"
            :aria-checked="format === key"
            class="rounded-sm px-3 py-1 text-sm transition-colors focus-visible:outline-2 focus-visible:outline-primary"
            :class="format === key ? 'bg-elevated font-medium text-highlighted' : 'text-muted hover:text-highlighted'"
            @click="format = key"
          >
            {{ label }}
          </button>
        </div>
      </div>

      <div class="flex flex-col gap-3">
        <div class="flex h-8 items-center">
          <img
            :src="badge.src"
            :width="badge.width"
            :height="badge.height"
            alt="Made with COMPAS badge preview"
          />
        </div>
        <div class="flex items-start gap-2 rounded-md border border-default bg-muted p-3">
          <pre class="min-w-0 flex-1 whitespace-pre-wrap break-all font-mono text-sm leading-6 text-toned"><code>{{ snippet }}</code></pre>
          <CCopyButton
            :text="snippet"
            label="Copy"
            aria-label="Copy the badge snippet"
          />
        </div>
      </div>
    </div>

    <!-- Citation -->
    <div class="flex min-w-0 flex-col gap-6 lg:pl-12">
      <div>
        <h3 class="text-lg text-highlighted">
          Cite COMPAS
        </h3>
        <p class="mt-2 max-w-prose text-base text-toned">
          Writing a paper? Cite the software through its DOI, which always points to the latest release.
        </p>
      </div>

      <p class="text-base">
        <span class="text-muted">DOI</span>
        <a
          :href="`https://doi.org/${citation.doi}`"
          class="ml-2 font-mono text-highlighted underline decoration-dotted underline-offset-4 hover:text-primary"
        >{{ citation.doi }}</a>
      </p>

      <div
        role="radiogroup"
        aria-label="Citation format"
        class="inline-flex self-start rounded-md border border-default p-0.5"
      >
        <button
          v-for="(label, key) in { apa: 'APA', bibtex: 'BibTeX' }"
          :key="key"
          type="button"
          role="radio"
          :aria-checked="citeFormat === key"
          class="rounded-sm px-3 py-1 text-sm transition-colors focus-visible:outline-2 focus-visible:outline-primary"
          :class="citeFormat === key ? 'bg-elevated font-medium text-highlighted' : 'text-muted hover:text-highlighted'"
          @click="citeFormat = key"
        >
          {{ label }}
        </button>
      </div>

      <div class="flex items-start gap-2 rounded-md border border-default bg-muted p-3">
        <pre
          class="min-w-0 flex-1 font-mono text-sm leading-6 text-toned"
          :class="citeFormat === 'apa' ? 'whitespace-pre-wrap' : 'overflow-x-auto'"
        ><code>{{ citationText }}</code></pre>
        <CCopyButton
          :text="citationText"
          label="Copy"
          :aria-label="`Copy the ${citeFormat === 'apa' ? 'APA' : 'BibTeX'} citation`"
        />
      </div>
    </div>
  </div>
</template>
