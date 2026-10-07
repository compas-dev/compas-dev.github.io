<script setup lang="ts">
const route = useRoute();

const { data: project } = await useAsyncData(`project-${route.path}`, () => queryCollection("projects").path(route.path).first());

if (!project.value) {
  throw createError({ statusCode: 404, statusMessage: "Project not found", fatal: true });
}

// A few other projects to keep exploring: the newest, sorted as on /projects.
const { data: more } = await useAsyncData(
  `project-more-${route.path}`,
  () => queryCollection("projects").where("path", "<>", route.path).all(),
  { transform: (all) => [...all].sort((a, b) => b.year - a.year || a.title.localeCompare(b.title)).slice(0, 4) },
);

const img = useImage();
const { siteUrl } = useRuntimeConfig().public;
const ogImage = computed(() =>
  project.value ? new URL(img(project.value.image, { width: 1200, format: "jpg" }), siteUrl).href : undefined,
);

usePageSeo(
  () => project.value?.title,
  () => project.value?.summary,
);
useSeoMeta({ ogImage, twitterCard: "summary_large_image" });

const host = computed(() => {
  try {
    return project.value ? new URL(project.value.url).hostname.replace(/^www\./, "") : "";
  } catch {
    return "";
  }
});
</script>

<template>
  <UContainer
    v-if="project"
    class="py-8"
  >
    <UButton
      to="/projects"
      label="All projects"
      icon="i-heroicons-arrow-left"
      variant="ghost"
      color="neutral"
      class="mb-6"
    />

    <figure>
      <NuxtPicture
        :src="project.image"
        width="1600"
        height="900"
        sizes="100vw 2xl:1536px"
        preload
        :img-attrs="{ alt: project.alt, fetchpriority: 'high', class: 'w-full aspect-[16/9] object-cover rounded-lg' }"
      />
      <figcaption
        v-if="project.credit"
        class="mt-2 text-sm text-muted"
      >
        Photo: {{ project.credit }}
      </figcaption>
    </figure>

    <div class="mt-12 grid gap-12 lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)] lg:gap-16">
      <article>
        <h1 class="text-4xl text-balance text-secondary sm:text-5xl">
          {{ project.title }}
        </h1>
        <p class="mt-3 text-base text-muted">
          {{ project.place }} · <span class="tabular-nums">{{ project.year }}</span> · {{ project.by }}
        </p>
        <p class="mt-6 max-w-prose text-lg font-light leading-8 text-highlighted sm:text-xl">
          {{ project.summary }}
        </p>
        <div class="mt-8 max-w-prose">
          <ContentRenderer :value="project" />
        </div>
      </article>

      <aside class="flex flex-col gap-8 lg:pt-3">
        <dl
          v-if="project.facts?.length"
          class="flex flex-col"
        >
          <div
            v-for="fact in project.facts"
            :key="fact.label"
            class="border-t border-default py-3 last:border-b"
          >
            <dt class="text-sm text-muted">
              {{ fact.label }}
            </dt>
            <dd class="mt-0.5 text-base text-highlighted">
              {{ fact.value }}
            </dd>
          </div>
        </dl>

        <div v-if="project.credits">
          <h2 class="text-sm text-secondary">
            Credits
          </h2>
          <p class="mt-2 text-sm leading-6 text-toned">
            {{ project.credits }}
          </p>
        </div>

        <UButton
          :to="project.url"
          target="_blank"
          :label="host ? `Project page on ${host}` : 'Project page'"
          trailing-icon="i-heroicons-arrow-up-right"
          color="neutral"
          variant="outline"
          size="lg"
          class="self-start"
        />
        <UButton
          v-if="project.repo"
          :to="`https://github.com/${project.repo}`"
          target="_blank"
          :label="project.repo"
          icon="i-simple-icons-github"
          color="neutral"
          variant="ghost"
          class="-mt-4 self-start"
        />
      </aside>
    </div>

    <section
      v-if="more?.length"
      aria-labelledby="more-projects"
      class="mt-24 border-t border-default pt-12"
    >
      <h2
        id="more-projects"
        class="text-subhead text-secondary"
      >
        More made with COMPAS
      </h2>
      <ul class="mt-8 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
        <li
          v-for="p in more"
          :key="p.path"
        >
          <CProjectCard :project="p" />
        </li>
      </ul>
    </section>
  </UContainer>
</template>
