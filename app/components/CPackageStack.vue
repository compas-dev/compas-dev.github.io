<script setup lang="ts">
// Every listed package, read from the core outwards: each band builds on the ones above
// it, and dev tooling sits in a band of its own. Hovering or focusing a package traces
// what it builds on and what builds on it, and a readout names those links in words.
import type { Package } from "~/composables/usePackages";

const { data } = await usePackages();
const isNew = (p: Package) => isNewRelease(p.release, data.value?.generatedAt);
const all = computed(() => data.value?.packages ?? []);
const byName = computed(() => new Map(all.value.map((p) => [p.name, p])));

// Filters: disciplines, a text search, and archived packages (hidden by default).
const disciplines = computed(() => {
  const present = new Set(all.value.filter((p) => p.tier !== "core" && p.tier !== "tooling").map((p) => p.discipline));
  return ["geometry", "fabrication", "timber", "structures", "fea", "viz", "xr", "ai", "acoustics"].filter((d) => present.has(d));
});
const selected = ref<string[]>([]);
const query = ref("");
const showArchived = ref(false);
const archivedCount = computed(() => all.value.filter((p) => p.archived).length);

function toggle(discipline: string) {
  selected.value = selected.value.includes(discipline) ? selected.value.filter((d) => d !== discipline) : [...selected.value, discipline];
}

const needle = computed(() => query.value.trim().toLowerCase());
function visible(p: Package, withDiscipline = true) {
  if (p.archived && !showArchived.value) return false;
  if (needle.value && !`${p.name} ${p.description}`.toLowerCase().includes(needle.value)) return false;
  // The core stays in view under a discipline filter: everything shown builds on it.
  if (withDiscipline && selected.value.length && p.tier !== "core" && !selected.value.includes(p.discipline)) return false;
  return true;
}

const bands = computed(() =>
  PACKAGE_TIERS.map((t) => ({ ...t, packages: all.value.filter((p) => p.tier === t.id && visible(p)) })).filter((b) => b.packages.length),
);
// Dev tooling has no discipline of its own, so only the search and archived filters apply.
const tooling = computed(() => all.value.filter((p) => p.tier === "tooling" && visible(p, false)));
// Counts cover the stack; dev tooling is listed (and counted) in its own section.
const shown = computed(() => bands.value.reduce((n, b) => n + b.packages.length, 0));
const total = computed(() => all.value.filter((p) => p.tier !== "tooling" && (showArchived.value || !p.archived)).length);

// "compas, compas_robots", or a count once the list gets long.
const nameList = (names: string[], noun: string) =>
  names.length <= 5 ? names.join(", ") : `${names.length} ${noun}`;

// Archived packages a search would match if they were shown, to point at the toggle.
const hiddenArchived = computed(() =>
  showArchived.value ? 0 : all.value.filter((p) => p.archived && needle.value && `${p.name} ${p.description}`.toLowerCase().includes(needle.value)).length,
);

function clearFilters() {
  selected.value = [];
  query.value = "";
}

// Trace: the package under the cursor or keyboard focus, and its direct links.
const traced = ref<string | null>(null);
const tracedPackage = computed(() => (traced.value ? byName.value.get(traced.value) : undefined));
function role(p: Package) {
  const t = tracedPackage.value;
  if (!t) return "idle";
  if (p.name === t.name) return "self";
  if (t.dependsOn.includes(p.name)) return "dependency";
  if (t.usedBy.includes(p.name)) return "dependent";
  return "unrelated";
}

const chipClass: Record<string, string> = {
  idle: "border-default text-highlighted hover:border-accented hover:bg-elevated",
  self: "border-primary bg-primary/10 text-highlighted",
  dependency: "border-primary text-highlighted",
  dependent: "border-secondary text-highlighted",
  unrelated: "border-default text-highlighted opacity-55",
};

const searchId = useId();
</script>

<template>
  <div>
      <UContainer
        as="div"
        class="pb-16"
      >
        <!-- Filters -->
        <div class="flex flex-col gap-4 border-t border-default pt-6 lg:flex-row lg:items-center lg:justify-between">
          <div
            role="group"
            aria-label="Filter by discipline"
            class="-mx-4 flex gap-2 overflow-x-auto px-4 pb-1 sm:-mx-6 sm:px-6 lg:mx-0 lg:flex-wrap lg:overflow-visible lg:px-0 lg:pb-0"
          >
            <button
              v-for="d in disciplines"
              :key="d"
              type="button"
              :aria-pressed="selected.includes(d)"
              class="shrink-0 rounded-md border px-3 py-1 text-sm transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
              :class="selected.includes(d) ? 'border-primary bg-primary/10 font-medium text-primary' : 'border-default text-toned hover:border-accented hover:text-highlighted'"
              @click="toggle(d)"
            >
              {{ disciplineLabel(d) }}
            </button>
          </div>
          <div class="flex flex-wrap items-center gap-x-6 gap-y-3">
            <label
              :for="searchId"
              class="sr-only"
            >Find a package</label>
            <UInput
              :id="searchId"
              v-model="query"
              type="search"
              icon="i-heroicons-magnifying-glass"
              placeholder="Find a package"
              autocomplete="off"
              spellcheck="false"
              class="w-full sm:w-64"
            />
            <UCheckbox
              v-if="archivedCount"
              v-model="showArchived"
              :label="`Show archived (${archivedCount})`"
            />
          </div>
        </div>

        <!-- Readout: what the trace means, in words. Fixed height so the stack does not jump. -->
        <div
          class="z-10 mt-2 flex flex-col justify-center gap-1 py-3 text-sm lg:sticky lg:top-(--ui-header-height) lg:-mx-8 lg:min-h-20 lg:border-b lg:border-default lg:bg-default lg:px-8"
          aria-live="polite"
        >
          <template v-if="tracedPackage">
            <p class="text-base text-highlighted">
              <span class="font-headings font-bold">{{ tracedPackage.name }}</span>
              <span
                v-if="tracedPackage.description"
                class="text-toned"
              > · {{ tracedPackage.description }}</span>
            </p>
            <p class="flex flex-wrap gap-x-6 gap-y-1 text-muted">
              <span class="inline-flex items-center gap-2">
                <span
                  class="inline-block size-3 rounded-xs border border-primary"
                  aria-hidden="true"
                ></span>
                Builds on {{ tracedPackage.dependsOn.length ? nameList(tracedPackage.dependsOn, "packages") : "nothing listed here" }}
              </span>
              <span class="inline-flex items-center gap-2">
                <span
                  class="inline-block size-3 rounded-xs border border-secondary"
                  aria-hidden="true"
                ></span>
                Used by {{ tracedPackage.usedBy.length ? nameList(tracedPackage.usedBy, "packages") : "no listed package" }}
              </span>
            </p>
          </template>
          <p
            v-else
            class="text-muted"
          >
            <span class="tabular-nums">{{ shown }}</span> of <span class="tabular-nums">{{ total }}</span> packages.
            <!-- Only where there is a pointer to point with; a tap opens the package page. -->
            <span class="hidden pointer-fine:inline">Point at one to see what it builds on and what builds on it.</span>
          </p>
        </div>

        <p
          v-if="data && !data.live"
          class="border-t border-default py-12 text-base text-toned"
        >
          The package stack needs Mission Control's data, which could not be loaded. Every package is listed in
          <a
            href="https://compas.dev/mission-control/"
            class="text-highlighted underline decoration-dotted underline-offset-4 transition-colors hover:text-primary"
          >Mission Control</a>.
        </p>

        <!-- The stack -->
        <div
          v-else-if="bands.length"
          class="mt-2"
          @mouseleave="traced = null"
        >
          <section
            v-for="band in bands"
            :key="band.id"
            :aria-labelledby="`tier-${band.id}`"
            class="grid gap-4 border-t border-default py-6 lg:grid-cols-[15rem_minmax(0,1fr)] lg:gap-8"
          >
            <div>
              <h3
                :id="`tier-${band.id}`"
                class="text-base text-accent"
              >
                {{ band.name }}
              </h3>
              <p class="mt-1 text-sm text-muted">
                {{ band.role }}
              </p>
            </div>
            <ul class="flex flex-wrap content-start gap-2">
              <li
                v-for="p in band.packages"
                :key="p.name"
              >
                <NuxtLink
                  :to="`/packages/${p.name}`"
                  class="inline-flex scroll-mt-48 items-baseline gap-2 rounded-md border px-3 py-1.5 font-headings text-sm transition-[color,background-color,border-color,opacity] duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                  :class="[chipClass[role(p)], p.archived && 'border-dashed']"
                  :title="p.description || undefined"
                  @mouseenter="traced = p.name"
                  @focus="traced = p.name"
                  @blur="traced = null"
                >
                  <span :class="p.archived && 'line-through decoration-1'">{{ p.name }}</span>
                  <span
                    v-if="p.archived"
                    class="font-sans text-xs text-muted"
                  >archived</span>
                  <span
                    v-else-if="p.release"
                    class="inline-flex items-center gap-1 font-sans text-xs tabular-nums"
                    :class="isNew(p) ? 'text-accent' : 'text-muted'"
                  ><span
                    v-if="isNew(p)"
                    class="size-1.5 rounded-full bg-accent"
                    aria-hidden="true"
                  ></span>{{ p.release.version }}<span
                    v-if="isNew(p)"
                    class="sr-only"
                  >, released in the last 30 days</span></span>
                </NuxtLink>
              </li>
            </ul>
          </section>
        </div>

        <div
          v-else
          class="flex flex-col items-start gap-3 border-t border-default py-12"
        >
          <p class="text-base text-toned">
            No package matches<template v-if="needle"> “{{ query.trim() }}”</template><template v-if="selected.length"> in {{ selected.map(disciplineLabel).join(", ") }}</template>.
            <template v-if="tooling.length">
              Dev tooling below does.
            </template>
          </p>
          <div class="flex flex-wrap gap-2">
            <UButton
              v-if="hiddenArchived"
              :label="`Show ${hiddenArchived} archived ${hiddenArchived === 1 ? 'match' : 'matches'}`"
              variant="ghost"
              @click="showArchived = true"
            />
            <UButton
              label="Clear filters"
              variant="ghost"
              color="neutral"
              @click="clearFilters"
            />
          </div>
        </div>
      </UContainer>

      <!-- Dev tooling: what package authors use, kept apart from what users install. -->
      <template v-if="tooling.length && data?.live">
        <USeparator />
        <UContainer
          as="div"
          role="region"
          aria-labelledby="dev-tooling"
          class="py-16"
        >
          <div class="grid gap-4 lg:grid-cols-[15rem_minmax(0,1fr)] lg:gap-8">
            <div>
              <h3
                id="dev-tooling"
                class="text-base text-secondary"
              >
                Dev tooling
              </h3>
              <p class="mt-1 text-sm text-muted">
                Templates, build tooling and shared infrastructure for writing COMPAS packages
              </p>
            </div>
            <ul
              class="flex flex-wrap content-start gap-2"
              @mouseleave="traced = null"
            >
              <li
                v-for="p in tooling"
                :key="p.name"
              >
                <NuxtLink
                  :to="`/packages/${p.name}`"
                  class="inline-flex scroll-mt-48 items-baseline gap-2 rounded-md border px-3 py-1.5 font-headings text-sm transition-[color,background-color,border-color,opacity] duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                  :class="chipClass[role(p)]"
                  :title="p.description || undefined"
                  @mouseenter="traced = p.name"
                  @focus="traced = p.name"
                  @blur="traced = null"
                >
                  {{ p.name }}
                  <span
                    v-if="p.release"
                    class="inline-flex items-center gap-1 font-sans text-xs tabular-nums"
                    :class="isNew(p) ? 'text-accent' : 'text-muted'"
                  ><span
                    v-if="isNew(p)"
                    class="size-1.5 rounded-full bg-accent"
                    aria-hidden="true"
                  ></span>{{ p.release.version }}<span
                    v-if="isNew(p)"
                    class="sr-only"
                  >, released in the last 30 days</span></span>
                </NuxtLink>
              </li>
            </ul>
          </div>
          <p
            v-if="selected.length"
            class="mt-6 text-sm text-muted"
          >
            Discipline filters do not apply to dev tooling.
          </p>
        </UContainer>
      </template>
  </div>
</template>
