<template>
  <UContainer>
    <UPage>
      <template #left>
        <UPageAside>
          <UContentNavigation :navigation="navigation" type="multiple" :collapsible="false" />
        </UPageAside>
      </template>

      <UPageHeader :title="page?.title" :description="page?.description" :headline="page?.headline" />

      <UPageBody>
        <!-- <UBreadcrumb :items="breadcrumb" /> -->
        <ContentRenderer v-if="page" :value="page" />
      </UPageBody>

      <USeparator class="mb-12" />

      <UContentSurround :surround="surround" />

      <template #right>
        <UContentToc :links="page?.body?.toc?.links" />
      </template>
    </UPage>
  </UContainer>
</template>

<script setup lang="ts">
import { mapContentNavigation } from '@nuxt/ui/utils/content'
import { findPageBreadcrumb } from '@nuxt/content/utils'

const route = useRoute();

const { data: page } = await useAsyncData(route.path, () => queryCollection('docs').path(route.path).first());

const { data: surround } = await useAsyncData(`${route.path}-surround`, () => {
  return queryCollectionItemSurroundings('docs', route.path)
});

const { data: navigationRoot } = await useAsyncData('docs-navigation', () => {
  return queryCollectionNavigation('docs')
});

const navigation = computed(() => {
  // navigationRoot.value is typically an array with ONE root item
  const root = navigationRoot.value?.[0]
  return root?.children || []     // we only return its children
})

const breadcrumb = computed(() =>
  mapContentNavigation(
    findPageBreadcrumb(navigationRoot.value, route.path, { current: true, indexAsChild: true })
  ).map(({ icon, ...link }) => link)
)

useSeoMeta({
  title: page.value?.title,
  description: page.value?.description
})

</script>
