<script setup lang="ts">
const route = useRoute();

const { data: post } = await useNewsPost(computed(() => route.path));

if (!post.value) {
  throw createError({
    statusCode: 404,
    statusMessage: "News post not found",
    fatal: true,
  });
}

const img = useImage();
const { siteUrl } = useRuntimeConfig().public;

// og:image must be absolute; useImage resolves the content path to the built asset URL.
const ogImage = computed(() => (post.value?.image ? new URL(img(post.value.image), siteUrl).href : undefined));

useSeoMeta({
  title: post.value?.title,
  description: post.value?.description,
  ogTitle: post.value?.title,
  ogDescription: post.value?.description,
  ogType: "article",
  ogImage,
  twitterCard: "summary_large_image",
  twitterImage: ogImage,
});
</script>

<template>
  <UContainer class="py-8">
    <UButton
      to="/news"
      label="Back to news"
      icon="i-heroicons-arrow-left"
      variant="ghost"
      class="mb-4"
    />

    <UPage>
      <NuxtPicture
        v-if="post?.image"
        :src="post.image"
        sizes="100vw 2xl:1536px"
        preload
        :img-attrs="{ alt: '', fetchpriority: 'high', class: 'w-full aspect-[32/9] object-cover rounded-md mb-6' }"
      />


      <UPageHeader
        :title="post?.title"
        :description="post?.description"
        :ui="{ title: 'text-balance', description: 'max-w-prose font-light' }"
      >
        <div class="mt-4 flex flex-wrap items-center gap-3">
          <UBadge
            v-if="post?.type"
            color="primary"
            variant="subtle"
          >
            {{ post.type }}
          </UBadge>
          <time
            v-if="post?.date"
            :datetime="post.date"
            class="text-sm text-muted tabular-nums"
          >
            {{ formatNewsDate(post.date) }}
          </time>
          <span
            v-if="post?.author"
            class="text-sm text-muted"
          >
            by {{ post.author }}
          </span>
        </div>
      </UPageHeader>

      <UPageBody class="max-w-prose wrap-anywhere">
        <ContentRenderer
          v-if="post"
          :value="post"
        />
      </UPageBody>
    </UPage>
  </UContainer>
</template>
