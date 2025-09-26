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
        :items="navigation?.items"
        content-orientation="vertical"
      />
      <!-- <UTooltip text="Join the community">
        <UButton
          to="/community/join"
          label="Join"
        />
      </UTooltip> -->
    </template>
    <template #body>
      <UNavigationMenu
        :items="navigation?.items"
        orientation="vertical"
        class="-mx-2.5"
      />
    </template>
  </UHeader>
</template>

<script setup lang="ts">
const { data: navigation } = useNavigation();
</script>
