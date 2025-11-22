<template>
  <UHeader>
    <template #title>
      <NuxtLink
        to="/"
        class="flex items-center text-secondary"
      >
        <NuxtImg
          src="/compas_default.png"
          alt="COMPAS Logo"
          height="36"
        />
      </NuxtLink>
    </template>
    <template #right>
      <UNavigationMenu
        class="hidden sm:flex"
        :items="items"
        content-orientation="vertical"
      />
    </template>
    <template #body>
      <UNavigationMenu
        :items="items"
        orientation="vertical"
        class="-mx-2.5"
      />
    </template>
  </UHeader>
</template>

<script setup lang="ts">
import type { NavigationMenuItem } from '@nuxt/ui'

const route = useRoute();
const { data: navigation } = useNavigation();

const items = computed<NavigationMenuItem[]>(() => {
  const root = navigation.value
  if (!root) return []

  return root.items.map((item: any): NavigationMenuItem => {
    // basic active logic for top-level items
    const isSelfActive =
      item.to &&
      (route.path === item.to || route.path.startsWith(item.to + '/'))

    const isChildActive =
      item.children?.some(
        (child: any) =>
          child.to &&
          (route.path === child.to || route.path.startsWith(child.to + '/'))
      ) ?? false

    return {
      ...item,
      active: isSelfActive || isChildActive
    }
  })
})
</script>
