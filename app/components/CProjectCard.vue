<script setup lang="ts">
// One "Made with COMPAS" project: photo, title linking to its page on this site,
// place · year, summary and lab. Captions are real text under the photo, never a
// hover overlay, so they reach keyboard, touch and screen-reader users. The title
// link stretches over the whole card.
defineProps<{
  project: {
    path: string;
    title: string;
    place: string;
    year: number;
    by: string;
    summary: string;
    image: string;
    alt: string;
    credit?: string;
  };
  headingLevel?: "h2" | "h3";
}>();
</script>

<template>
  <article class="group relative flex flex-col rounded-lg outline-offset-8 has-[a:focus-visible]:outline-2 has-[a:focus-visible]:outline-primary">
    <div class="aspect-[4/3] overflow-hidden rounded-lg bg-elevated">
      <NuxtPicture
        :src="project.image"
        width="800"
        height="600"
        sizes="100vw sm:50vw lg:25vw"
        :img-attrs="{
          alt: project.alt,
          loading: 'lazy',
          class: 'size-full object-cover transition-transform duration-300 group-hover:scale-105 motion-reduce:group-hover:scale-100',
        }"
      />
    </div>
    <component
      :is="headingLevel ?? 'h3'"
      class="mt-4 text-lg text-highlighted"
    >
      <NuxtLink
        :to="project.path"
        class="transition-colors after:absolute after:inset-0 group-hover:text-primary focus-visible:outline-none"
      >
        {{ project.title }}
      </NuxtLink>
    </component>
    <p class="text-sm text-accent">
      {{ project.place }} · <span class="tabular-nums">{{ project.year }}</span>
    </p>
    <p class="mt-2 text-base text-toned">
      {{ project.summary }}
    </p>
    <p class="mt-auto pt-3 text-sm text-muted">
      {{ project.by }}<template v-if="project.credit">
        · Photo: {{ project.credit }}
      </template>
    </p>
  </article>
</template>
