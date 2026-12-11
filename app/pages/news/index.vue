<script setup lang="ts">
const description = "Stay updated with the latest news and announcements from the COMPAS community and the COMPAS Association.";

usePageSeo("News", description);

const { data: news } = await useNewsList();

const publishedNews = computed(() => (news.value ?? []).filter((post) => !post.draft));

const featuredEntry = computed(() => {
  const explicitFeatured = publishedNews.value.find((post) => post.featured);
  return explicitFeatured ?? publishedNews.value[0] ?? null;
});

const otherEntries = computed(() => {
  if (!featuredEntry.value) return [];
  return publishedNews.value.filter((post) => post.path !== featuredEntry.value?.path);
});

// Metadata every card shares tells the reader nothing; show a field once its values differ.
const varies = (key: "type" | "author") => new Set(publishedNews.value.map((post) => post[key])).size > 1;
const showType = computed(() => varies("type"));
const showAuthor = computed(() => varies("author"));

const PAGE_SIZE = 6;
const visibleCount = ref(PAGE_SIZE);

// ponytail: scroll-reveal over one card-field query — caps image requests, but the
// prerendered payload still carries every post's card fields. On static hosting a
// client-side .limit()/.skip() would download the full news dump (bodies included), so
// only move to real pagination once the site has a server runtime.
//
// Every card is rendered and the unrevealed ones are hidden with v-show, not left out
// with v-if: `nuxt generate` only builds the post pages and image variants it finds in
// the prerendered HTML, so cards missing from it ended up as 404 pages and broken images.
// Lazy images inside hidden cards are not fetched until their card is shown.
const hasMore = computed(() => otherEntries.value.length > visibleCount.value);

const loadMore = () => {
  visibleCount.value += PAGE_SIZE;
};

const more = useTemplateRef<HTMLElement>("more");
let observer: IntersectionObserver | undefined;

// Observers fire only on intersection changes; re-observing after each batch re-checks a row still in range.
const onIntersect = async ([entry]: IntersectionObserverEntry[]) => {
  if (!entry?.isIntersecting) return;
  loadMore();
  observer!.unobserve(entry.target);
  await nextTick();
  if (more.value) observer!.observe(more.value);
};

onMounted(() => {
  observer = new IntersectionObserver(onIntersect, { rootMargin: "100px" });
  if (more.value) observer.observe(more.value);
});
onBeforeUnmount(() => observer?.disconnect());
</script>

<template>
  <UPageHero
    title="The Latest on COMPAS"
    :description="description"
    headline="News"
  />

  <USeparator />

  <UContainer class="py-10">
    <div
      v-if="featuredEntry || otherEntries.length"
      class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
    >
      <NuxtLink
        v-if="featuredEntry"
        :to="featuredEntry.path"
        class="block md:col-span-2 lg:col-span-3 group"
      >
        <article class="border border-default rounded-md overflow-hidden bg-default">
          <div class="grid md:grid-cols-2">
            <NuxtPicture
              v-if="featuredEntry.image"
              :src="featuredEntry.image"
              sizes="100vw md:50vw"
              :img-attrs="{ alt: '', class: 'w-full aspect-video object-cover' }"
            />
            <div class="p-6">
              <h2 class="text-2xl text-balance group-hover:text-primary transition-colors">
                {{ featuredEntry.title }}
              </h2>
              <div class="flex flex-wrap items-center gap-3 mt-2">
                <UBadge
                  v-if="showType"
                  color="accent"
                  variant="subtle"
                >
                  {{ featuredEntry.type }}
                </UBadge>
                <time
                  v-if="featuredEntry.date"
                  :datetime="featuredEntry.date"
                  class="text-sm text-muted tabular-nums"
                >
                  {{ formatNewsDate(featuredEntry.date) }}
                </time>
                <span
                  v-if="showAuthor && featuredEntry.author"
                  class="text-sm text-muted"
                >
                  by {{ featuredEntry.author }}
                </span>
              </div>

              <p
                v-if="featuredEntry.description"
                class="mt-3 text-muted"
              >
                {{ featuredEntry.description }}
              </p>
            </div>
          </div>
        </article>
      </NuxtLink>

      <NuxtLink
        v-for="(post, i) in otherEntries"
        v-show="i < visibleCount"
        :key="post.path"
        :to="post.path"
        class="block group"
        :class="i >= PAGE_SIZE && 'transition-opacity duration-700 starting:opacity-0 motion-reduce:transition-none'"
        :style="i >= PAGE_SIZE ? { transitionDelay: `${(i % PAGE_SIZE) * 80}ms` } : undefined"
      >
        <article class="border border-default rounded-md overflow-hidden bg-default h-full">
          <NuxtPicture
            v-if="post.image"
            :src="post.image"
            sizes="100vw md:50vw lg:33vw"
            loading="lazy"
            :img-attrs="{ alt: '', class: 'w-full aspect-video object-cover' }"
          />
          <div class="p-5">
            <h3 class="text-lg text-balance group-hover:text-primary transition-colors">
              {{ post.title }}
            </h3>
            <div class="flex flex-wrap items-center gap-3 mt-2">
              <UBadge
                v-if="showType"
                color="accent"
                variant="subtle"
              >
                {{ post.type }}
              </UBadge>
              <time
                v-if="post.date"
                :datetime="post.date"
                class="text-sm text-muted tabular-nums"
              >
                {{ formatNewsDate(post.date) }}
              </time>
              <span
                v-if="showAuthor && post.author"
                class="text-sm text-muted"
              >
                by {{ post.author }}
              </span>
            </div>

            <p
              v-if="post.description"
              class="mt-3 text-muted"
            >
              {{ post.description }}
            </p>
          </div>
        </article>
      </NuxtLink>

      <div
        v-if="hasMore"
        ref="more"
        class="md:col-span-2 lg:col-span-3 flex justify-center"
      >
        <UButton
          label="Load more"
          icon="i-heroicons-arrow-down"
          variant="subtle"
          @click="loadMore"
        />
      </div>
    </div>

    <UAlert
      v-else
      title="No news yet"
      description="Releases, events and Association announcements will appear here. Until then, release notes are on GitHub."
      :actions="[{ label: 'See releases on GitHub', to: 'https://github.com/compas-dev/compas/releases', target: '_blank', rel: 'noopener' }]"
      color="neutral"
      variant="subtle"
    />
  </UContainer>
</template>
