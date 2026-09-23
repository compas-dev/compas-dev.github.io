<script setup lang="ts">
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

const PAGE_SIZE = 12;
const visibleCount = ref(PAGE_SIZE);

// ponytail: client-side slice — the prerendered page payload still contains every post.
// Ceiling: that payload grows linearly with post count; this only caps DOM nodes and
// image requests. Past a few hundred posts, move to .limit()/.skip() + .count() in
// useNewsList and drop this.
const visibleEntries = computed(() => otherEntries.value.slice(0, visibleCount.value));
const hasMore = computed(() => otherEntries.value.length > visibleCount.value);
</script>

<template>
  <UPageHero
    title="The Latest on COMPAS"
    description="Stay updated with the latest news and announcements from the COMPAS community and the COMPAS Association."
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
            <NuxtImg
              v-if="featuredEntry.image"
              :src="featuredEntry.image"
              :alt="featuredEntry.title"
              class="w-full aspect-video object-cover"
            />
            <div class="p-6">
              <div class="flex flex-wrap items-center gap-3 mb-3">
                <UBadge
                  v-if="featuredEntry.type"
                  color="primary"
                  variant="soft"
                >
                  {{ featuredEntry.type }}
                </UBadge>
                <span
                  v-if="featuredEntry.date"
                  class="text-sm text-muted"
                >
                  {{ formatNewsDate(featuredEntry.date) }}
                </span>
                <span
                  v-if="featuredEntry.author"
                  class="text-sm text-muted"
                >
                  by {{ featuredEntry.author }}
                </span>
              </div>

              <h2 class="text-2xl font-semibold group-hover:text-primary transition-colors">
                {{ featuredEntry.title }}
              </h2>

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
        v-for="post in visibleEntries"
        :key="post.path"
        :to="post.path"
        class="block group"
      >
        <article class="border border-default rounded-md overflow-hidden bg-default h-full">
          <NuxtImg
            v-if="post.image"
            :src="post.image"
            :alt="post.title"
            class="w-full aspect-video object-cover"
          />
          <div class="p-5">
            <div class="flex flex-wrap items-center gap-3 mb-2">
              <UBadge
                v-if="post.type"
                color="primary"
                variant="soft"
              >
                {{ post.type }}
              </UBadge>
              <span
                v-if="post.date"
                class="text-sm text-muted"
              >
                {{ formatNewsDate(post.date) }}
              </span>
              <span
                v-if="post.author"
                class="text-sm text-muted"
              >
                by {{ post.author }}
              </span>
            </div>

            <h3 class="text-lg font-semibold group-hover:text-primary transition-colors">
              {{ post.title }}
            </h3>

            <p
              v-if="post.description"
              class="mt-2 text-sm text-muted"
            >
              {{ post.description }}
            </p>
          </div>
        </article>
      </NuxtLink>

      <div
        v-if="hasMore"
        class="md:col-span-2 lg:col-span-3 flex justify-center"
      >
        <UButton
          label="Load more"
          icon="i-heroicons-arrow-down"
          variant="subtle"
          @click="visibleCount += PAGE_SIZE"
        />
      </div>
    </div>

    <UAlert
      v-else
      title="No news published yet."
      description="Add markdown files in content/news to populate this page."
      color="neutral"
      variant="subtle"
    />
  </UContainer>
</template>
