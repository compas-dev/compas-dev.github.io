<script setup lang="ts">
const route = useRoute();
const { data } = await usePackages();
const live = computed(() => Boolean(data.value?.live));

const pkg = computed(() => data.value?.packages.find((p) => p.name === route.params.name));
if (!pkg.value) {
  throw createError({ statusCode: 404, statusMessage: "Package not found", fatal: true });
}

usePageSeo(
  () => pkg.value?.name,
  () => pkg.value?.description,
);

const tierName = computed(() =>
  pkg.value?.tier === "tooling" ? "Dev tooling" : PACKAGE_TIERS.find((t) => t.id === pkg.value?.tier)?.name,
);
const registryName = computed(() => (pkg.value?.install?.registry === "npm" ? "npm" : "PyPI"));

// compas is used by nearly everything: long lists start short and expand on request.
const PREVIEW = 12;
const expanded = ref<Record<string, boolean>>({});
const groups = computed(() =>
  [
    { id: "builds-on", title: "Builds on", names: pkg.value?.dependsOn ?? [] },
    { id: "used-by", title: "Used by", names: pkg.value?.usedBy ?? [] },
  ].filter((g) => g.names.length),
);
</script>

<template>
  <UContainer
    v-if="pkg"
    class="py-8"
  >
    <UButton
      to="/packages"
      label="All packages"
      icon="i-heroicons-arrow-left"
      variant="ghost"
      color="neutral"
      class="mb-10"
    />

    <!-- Three blocks: on phones the facts come straight after the install and links,
         before the long relation lists; on desktop they sit in the right column. -->
    <div class="grid gap-12 lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)] lg:gap-x-16">
      <div class="lg:col-start-1 lg:row-start-1">
        <!-- Package names are identifiers: no uppercase (`!` beats the global heading rule). -->
        <h1 class="text-4xl break-words text-secondary normal-case! sm:text-5xl">
          {{ pkg.name }}
        </h1>
        <p
          v-if="live"
          class="mt-3 text-base text-muted"
        >
          <span class="text-accent">{{ tierName }}</span><template v-if="pkg.tier !== 'core' && pkg.tier !== 'tooling'"> · {{ disciplineLabel(pkg.discipline) }}</template>
        </p>
        <p
          v-if="pkg.description"
          class="mt-6 max-w-prose text-lg leading-8 font-light text-highlighted sm:text-xl"
        >
          {{ pkg.description }}
        </p>

        <UAlert
          v-if="pkg.archived"
          class="mt-8 max-w-prose"
          color="neutral"
          variant="subtle"
          icon="i-heroicons-archive-box"
          title="Archived"
          description="This package is no longer maintained. Its repository is read-only and kept for reference."
        />

        <div
          v-if="pkg.install && !pkg.archived"
          class="mt-8 flex h-11 max-w-full items-center gap-2 self-start rounded-md border border-default bg-muted pr-1 pl-3 font-mono text-sm text-toned sm:inline-flex"
        >
          <UIcon
            name="i-heroicons-command-line"
            class="size-5 shrink-0 text-muted"
          />
          <code class="min-w-0 flex-1 truncate">{{ pkg.install.command }}</code>
          <CCopyButton
            :text="pkg.install.command"
            :aria-label="`Copy the install command for ${pkg.name}`"
          />
        </div>

        <div class="mt-8 flex flex-wrap items-center gap-3">
          <UButton
            v-if="pkg.docs"
            :to="pkg.docs"
            target="_blank"
            label="Documentation"
            icon="i-heroicons-book-open"
            size="lg"
          />
          <UButton
            :to="pkg.repoUrl"
            target="_blank"
            :label="`${pkg.org}/${pkg.name}`"
            icon="i-simple-icons-github"
            color="neutral"
            variant="outline"
            size="lg"
          />
        </div>

      </div>

      <aside class="flex flex-col gap-8 lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:pt-3">
        <dl class="flex flex-col">
          <div
            v-if="pkg.release"
            class="border-t border-default py-3 last:border-b"
          >
            <dt class="text-sm text-muted">
              Latest release
            </dt>
            <dd class="mt-0.5 text-base text-highlighted">
              <span class="font-headings tabular-nums">{{ pkg.release.version }}</span>
              <span
                v-if="pkg.release.date"
                class="text-toned"
              > · {{ formatPackageDate(pkg.release.date) }}</span>
              <UBadge
                v-if="isNewRelease(pkg.release, data?.generatedAt)"
                color="accent"
                variant="subtle"
                size="sm"
                class="ml-2 align-text-bottom"
              >
                New
              </UBadge>
            </dd>
          </div>
          <div
            v-if="pkg.python.length"
            class="border-t border-default py-3 last:border-b"
          >
            <dt class="text-sm text-muted">
              Python
            </dt>
            <dd class="mt-0.5 text-base text-highlighted tabular-nums">
              {{ formatPythonVersions(pkg.python) }}
            </dd>
          </div>
          <div
            v-if="pkg.integrations.length"
            class="border-t border-default py-3 last:border-b"
          >
            <dt class="text-sm text-muted">
              Works in
            </dt>
            <dd class="mt-0.5 text-base text-highlighted">
              {{ pkg.integrations.join(", ") }}
            </dd>
          </div>
          <div
            v-if="pkg.install"
            class="border-t border-default py-3 last:border-b"
          >
            <dt class="text-sm text-muted">
              Published on
            </dt>
            <dd class="mt-0.5 text-base">
              <a
                :href="pkg.install.url"
                class="text-highlighted underline decoration-dotted underline-offset-4 transition-colors hover:text-primary"
              >{{ registryName }}</a>
            </dd>
          </div>
          <div class="border-t border-default py-3 last:border-b">
            <dt class="text-sm text-muted">
              Maintained by
            </dt>
            <dd class="mt-0.5 text-base">
              <a
                :href="`https://github.com/${pkg.org}`"
                class="text-highlighted underline decoration-dotted underline-offset-4 transition-colors hover:text-primary"
              >{{ pkg.org }}</a>
            </dd>
          </div>
        </dl>

        <p class="text-sm leading-6 text-muted">
          Release, CI and roadmap details are in
          <a
            :href="pkg.missionControlUrl"
            class="text-highlighted underline decoration-dotted underline-offset-4 transition-colors hover:text-primary"
          >Mission Control</a>.
        </p>
      </aside>

      <div class="lg:col-start-1 lg:row-start-2">
        <section
          v-if="pkg.includes.length"
          aria-labelledby="includes"
          class="mb-12"
        >
          <h2
            id="includes"
            class="text-sm text-secondary"
          >
            Ships with
          </h2>
          <dl class="mt-3 max-w-prose">
            <div
              v-for="m in pkg.includes"
              :key="m.name"
              class="grid gap-x-6 gap-y-0.5 border-t border-default py-3 last:border-b sm:grid-cols-[12rem_minmax(0,1fr)]"
            >
              <dt class="font-headings text-sm text-highlighted">
                {{ m.name }}
              </dt>
              <dd class="text-base text-toned">
                {{ m.description }}
              </dd>
            </div>
          </dl>
        </section>

        <section
          v-for="group in groups"
          :key="group.id"
          :aria-labelledby="group.id"
          class="mb-12 last:mb-0"
        >
          <h2
            :id="group.id"
            class="text-sm text-secondary"
          >
            {{ group.title }} <span class="font-sans font-normal text-muted tabular-nums">{{ group.names.length }}</span>
          </h2>
          <ul class="mt-3 flex flex-wrap gap-2">
            <li
              v-for="name in expanded[group.id] ? group.names : group.names.slice(0, PREVIEW)"
              :key="name"
            >
              <NuxtLink
                :to="`/packages/${name}`"
                class="inline-flex rounded-md border border-default px-3 py-1.5 font-headings text-sm text-highlighted transition-colors hover:border-accented hover:bg-elevated focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
              >
                {{ name }}
              </NuxtLink>
            </li>
            <li v-if="group.names.length > PREVIEW && !expanded[group.id]">
              <UButton
                :label="`Show all ${group.names.length}`"
                variant="ghost"
                @click="expanded[group.id] = true"
              />
            </li>
          </ul>
        </section>
      </div>

    </div>
  </UContainer>
</template>
