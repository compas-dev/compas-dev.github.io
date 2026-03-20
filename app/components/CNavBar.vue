<script setup lang="ts">
import type { NavigationMenuItem } from "@nuxt/ui";

const route = useRoute();
const { data: navigation } = useNavigation();
const colorMode = useColorMode();

const isDark = computed({
  get() {
    return colorMode.value === "dark";
  },
  set() {
    colorMode.preference = colorMode.value === "dark" ? "light" : "dark";
  },
});

const items = computed<NavigationMenuItem[]>(() => {
  const root = navigation.value;
  if (!root) return [];

  return root.items.map((item: any): NavigationMenuItem => {
    // basic active logic for top-level items
    const isSelfActive = item.to && (route.path === item.to || route.path.startsWith(item.to + "/"));

    const isTreeActive = item.to && route.path.split("/")[1] === item.to.split("/")[1];

    const isChildActive = item.children?.some((child: any) => child.to && (route.path === child.to || route.path.startsWith(child.to + "/"))) ?? false;

    return {
      ...item,
      active: isSelfActive || isChildActive || isTreeActive,
    };
  });
});
</script>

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
      <ClientOnly>
        <UButton
          :icon="isDark ? 'i-heroicons-moon' : 'i-heroicons-sun'"
          color="neutral"
          variant="ghost"
          aria-label="Theme"
          @click="isDark = !isDark"
        />
        <template #fallback>
          <div class="w-8 h-8" />
        </template>
      </ClientOnly>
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
