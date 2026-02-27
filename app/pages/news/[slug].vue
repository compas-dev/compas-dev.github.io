<script setup lang="ts">
const route = useRoute();
const slug = computed(() => String(route.params.slug));
const pagePath = computed(() => `/news/${slug.value}`);

const { data: post } = await useAsyncData(
  () => `news-${slug.value}`,
  () => queryCollection("news").path(pagePath.value).first(),
  { watch: [pagePath] },
);

if (!post.value) {
  throw createError({
    statusCode: 404,
    statusMessage: "News post not found",
  });
}

useSeoMeta({
  title: post.value?.title,
  description: post.value?.description,
});

function formatDate(value?: string) {
  if (!value) return "";
  return new Date(value).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}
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
      <NuxtImg
        v-if="post?.image"
        :src="post.image"
        :alt="post.title"
        class="w-full aspect-[32/9] object-cover rounded-md mb-6"
      />

      <div class="mb-3 flex flex-wrap items-center gap-3">
        <UBadge
          v-if="post?.type"
          color="primary"
          variant="soft"
        >
          {{ post.type }}
        </UBadge>
        <span
          v-if="post?.date"
          class="text-sm text-muted"
        >
          {{ formatDate(post.date) }}
        </span>
        <span
          v-if="post?.author"
          class="text-sm text-muted"
        >
          by {{ post.author }}
        </span>
      </div>

      <UPageHeader
        :title="post?.title"
        :description="post?.description"
      />

      <UPageBody>
        <ContentRenderer
          v-if="post"
          :value="post"
        />
      </UPageBody>
    </UPage>
  </UContainer>
</template>
