<script setup lang="ts">
// Start from a goal: each pathway names the packages to combine for it, what each one
// contributes, and built projects that combined them. The full stack follows, for
// readers who want to see how every package fits together.
const description =
  "COMPAS is a core library and packages for specific kinds of work. Start from what you want to do: each pathway names the packages to combine, what each one contributes, and work that was built that way.";

usePageSeo("Packages", description);

const [{ data: pathways }, { data: packages }] = await Promise.all([usePathways(), usePackages()]);
const byName = computed(() => new Map((packages.value?.packages ?? []).map((p) => [p.name, p])));

// Install lines for a pathway: its own when given, otherwise one pip line for the
// steps published on PyPI, in order.
function installLines(p: { install?: string[]; steps: { package: string }[] }) {
  if (p.install?.length) return p.install;
  const names = p.steps.map((s) => byName.value.get(s.package)?.install).filter((i) => i?.registry === "pypi").map((i) => i!.command.replace("pip install ", ""));
  return names.length ? [`pip install ${names.join(" ")}`] : [];
}
</script>

<template>
  <div>
    <UContainer class="pt-10 pb-12 sm:pt-24 sm:pb-16">
      <h1 class="text-5xl leading-none tracking-tight text-highlighted sm:text-7xl">
        Packages
      </h1>
      <p class="mt-4 max-w-[65ch] text-base leading-7 font-light text-toned sm:mt-6 sm:text-xl sm:leading-8">
        {{ description }}
      </p>

      <nav
        v-if="pathways?.length"
        aria-label="Pathways"
        class="mt-10 sm:mt-14"
      >
        <ul class="grid border-b border-default sm:grid-cols-2 sm:gap-x-8 lg:grid-cols-3">
          <li
            v-for="p in pathways"
            :key="p.id"
            class="border-t border-default"
          >
            <a
              :href="`#${p.id}`"
              class="group flex items-center justify-between gap-4 py-4 text-base text-highlighted transition-colors hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            >
              {{ p.goal }}
              <UIcon
                name="i-heroicons-arrow-down"
                class="size-4 shrink-0 text-muted transition-colors group-hover:text-primary"
              />
            </a>
          </li>
          <li class="border-t border-default">
            <a
              href="#all-packages"
              class="group flex items-center justify-between gap-4 py-4 text-base text-toned transition-colors hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            >
              Or browse all packages
              <UIcon
                name="i-heroicons-arrow-down"
                class="size-4 shrink-0 text-muted transition-colors group-hover:text-primary"
              />
            </a>
          </li>
        </ul>
      </nav>
    </UContainer>

    <section
      v-for="p in pathways"
      :id="p.id"
      :key="p.id"
      :aria-labelledby="`${p.id}-goal`"
      class="scroll-mt-(--ui-header-height) border-t border-default"
    >
      <UContainer class="grid grid-cols-1 gap-10 py-14 sm:py-20 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
        <div class="min-w-0">
          <h2
            :id="`${p.id}-goal`"
            class="text-subhead text-balance text-secondary"
          >
            {{ p.goal }}
          </h2>
          <p class="mt-4 max-w-prose text-lg leading-8 font-light text-toned">
            {{ p.summary }}
          </p>

          <!-- The packages in the order they come into play, on one line of work. -->
          <ol class="mt-8 flex flex-col">
            <li
              v-for="(step, i) in p.steps"
              :key="step.package"
              class="relative grid grid-cols-[1.25rem_minmax(0,1fr)] gap-x-4 pb-6 last:pb-0"
            >
              <span
                v-if="i < p.steps.length - 1"
                class="absolute top-4 bottom-0 left-[0.5625rem] w-px bg-(--ui-border-accented)"
                aria-hidden="true"
              ></span>
              <span
                class="relative mt-2 size-2.5 justify-self-center rounded-xs border border-secondary bg-default"
                aria-hidden="true"
              ></span>
              <div>
                <NuxtLink
                  v-if="byName.get(step.package)"
                  :to="`/packages/${step.package}`"
                  class="inline-flex items-baseline gap-2 rounded-md border border-default px-3 py-1 font-headings text-sm text-highlighted transition-colors hover:border-accented hover:bg-elevated focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                >
                  {{ step.package }}
                  <span
                    v-if="byName.get(step.package)?.release"
                    class="font-sans text-xs text-muted tabular-nums"
                  >{{ byName.get(step.package)?.release?.version }}</span>
                </NuxtLink>
                <span
                  v-else
                  class="font-headings text-sm text-highlighted"
                >{{ step.package }}</span>
                <p class="mt-2 text-base text-toned">
                  {{ step.role }}
                </p>
              </div>
            </li>
          </ol>

          <div
            v-if="installLines(p).length"
            class="mt-8 flex flex-col items-start gap-2"
          >
            <div
              v-for="line in installLines(p)"
              :key="line"
              class="flex h-11 w-full max-w-full items-center gap-2 rounded-md border border-default bg-muted pr-1 pl-3 font-mono text-sm text-toned sm:inline-flex sm:w-auto"
            >
              <UIcon
                name="i-heroicons-command-line"
                class="size-5 shrink-0 text-muted"
              />
              <code class="min-w-0 flex-1 truncate">{{ line }}</code>
              <CCopyButton
                :text="line"
                :aria-label="`Copy: ${line}`"
              />
            </div>
          </div>
        </div>

        <figure
          v-if="!p.projects.length && p.figure"
          class="min-w-0 max-w-2xl"
        >
          <NuxtPicture
            :src="p.figure.src"
            width="1600"
            height="1036"
            sizes="100vw lg:55vw"
            :img-attrs="{ alt: p.figure.alt, loading: 'lazy', class: 'w-full h-auto' }"
          />
          <figcaption class="mt-2 text-sm text-muted">
            {{ p.figure.caption }}
          </figcaption>
        </figure>

        <div
          v-if="p.projects.length"
          class="min-w-0"
        >
          <p class="text-sm text-muted">
            Built this way
          </p>
          <ul
            class="mt-3 grid gap-x-4 gap-y-6 sm:gap-x-6"
            :class="p.projects.length === 1 ? 'max-w-2xl' : p.projects.length === 2 ? 'grid-cols-2' : 'grid-cols-2 xl:grid-cols-3'"
          >
            <li
              v-for="project in p.projects"
              :key="project.path"
              class="group relative"
            >
              <div
                class="overflow-hidden rounded-lg bg-elevated"
                :class="p.projects.length === 1 ? 'aspect-[16/9]' : 'aspect-[4/3]'"
              >
                <NuxtPicture
                  :src="project.image"
                  width="800"
                  height="600"
                  :sizes="p.projects.length === 1 ? '100vw lg:55vw' : '100vw sm:50vw lg:20vw'"
                  :img-attrs="{
                    alt: project.alt,
                    loading: 'lazy',
                    class: 'size-full object-cover transition-transform duration-300 group-hover:scale-105 motion-reduce:group-hover:scale-100',
                  }"
                />
              </div>
              <NuxtLink
                :to="project.path"
                class="mt-3 block text-sm font-medium sm:text-base text-highlighted transition-colors after:absolute after:inset-0 group-hover:text-primary focus-visible:outline-none"
              >
                {{ project.title }}
              </NuxtLink>
              <p class="text-sm text-accent">
                {{ project.place }} · <span class="tabular-nums">{{ project.year }}</span>
              </p>
            </li>
          </ul>
        </div>
      </UContainer>
    </section>

    <section
      id="all-packages"
      aria-labelledby="all-packages-title"
      class="scroll-mt-(--ui-header-height) border-t border-default"
    >
      <UContainer class="pt-14 pb-8 sm:pt-20">
        <h2
          id="all-packages-title"
          class="text-subhead text-secondary"
        >
          All packages
        </h2>
        <p class="mt-4 max-w-[65ch] text-lg leading-8 font-light text-toned">
          How the pieces fit together, from the core library down: every package builds on the core, and on the tiers above it.
        </p>
        <p class="mt-3 max-w-[65ch] text-sm text-muted">
          Release, CI and roadmap data for every repository lives in
          <a
            href="https://compas.dev/mission-control/"
            class="text-highlighted underline decoration-dotted underline-offset-4 transition-colors hover:text-primary"
          >Mission Control</a><template v-if="packages?.generatedAt">, updated {{ formatPackageDate(packages.generatedAt) }}</template>.
        </p>
      </UContainer>
      <CPackageStack />
    </section>
  </div>
</template>
