<script setup lang="ts">
import type { NavigationMenuItem } from "@nuxt/ui";

// Shape of an entry in content/navigation.yml.
interface NavItem {
  label: string;
  to: string;
  icon?: string;
  external?: boolean;
  children?: NavItem[];
}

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

  return root.items.map((item: NavItem): NavigationMenuItem => {
    // An external link (the forum) is never "here". Without this guard, splitting
    // "https://…" and "/" both yield "" at index 1, so the forum lit up on the homepage.
    if (/^https?:\/\//.test(item.to ?? "")) return { ...item, active: false };

    // basic active logic for top-level items
    const isSelfActive = item.to && (route.path === item.to || route.path.startsWith(item.to + "/"));

    const isTreeActive = item.to && route.path.split("/")[1] === item.to.split("/")[1];

    const isChildActive = item.children?.some((child: NavItem) => child.to && (route.path === child.to || route.path.startsWith(child.to + "/"))) ?? false;

    return {
      ...item,
      active: isSelfActive || isChildActive || isTreeActive,
    };
  });
});
</script>

<template>
  <!-- First focusable element on every page, error page included; UMain and UError carry id="main". -->
  <a
    href="#main"
    class="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] rounded-md bg-default px-3 py-2 text-sm font-medium text-highlighted ring-2 ring-primary"
  >
    Skip to content
  </a>
  <!-- UHeader wraps #title in its own home link and names it from `title`;
       nesting another link here produced an <a> inside an <a> named "Nuxt UI". -->
  <UHeader title="COMPAS">
    <template #title>
      <CCompasLogo class="h-9 w-auto text-primary" />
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
          :aria-label="isDark ? 'Switch to light theme' : 'Switch to dark theme'"
          @click="isDark = !isDark"
        />
        <template #fallback>
          <div class="w-8 h-8"></div>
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
