<template>
  <div>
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
          :items="navigation?.items"
          content-orientation="vertical"
        />
        <UTooltip text="Join the community">
          <UButton
            to="/community/join"
            label="Join"
          />
        </UTooltip>
      </template>
    </UHeader>

    <UMain class="text-secondary">
      <UContainer>
        <section class="text-center py-24">
          <h1 class="text-primary text-6xl/18 font-bold">The Progressive Python Framework<br />for the AEC Industry</h1>
          <p class="mx-auto my-8 text-2xl opacity-80">Create, connect and share computational solutions for Architecture, Engineering and Construction.</p>
          <div class="flex items-center justify-center gap-3">
            <UButton
              size="lg"
              icon="i-heroicons-rocket-launch"
              :to="primaryCta.href"
            >
              {{ primaryCta.label }}
            </UButton>
            <UButton
              size="lg"
              color="neutral"
              variant="ghost"
              icon="i-heroicons-book-open"
              :to="secondaryCta.href"
            >
              {{ secondaryCta.label }}
            </UButton>
          </div>
        </section>
        <section class="grid grid-cols-3 gap-6">
          <UCard>
            <template #header>
              <h2 class="text-2xl font-bold">Create</h2>
            </template>
            <p>Build complex computational solutions with minimal effort.</p>
          </UCard>
          <UCard>
            <template #header>
              <h2 class="text-2xl font-bold">Connect</h2>
            </template>
            <p>Seamlessly integrate with existing tools and workflows.</p>
          </UCard>
          <UCard>
            <template #header>
              <h2 class="text-2xl font-bold">Share</h2>
            </template>
            <p>Collaborate and share your work with others.</p>
          </UCard>
        </section>
      </UContainer>

      <section class="bg-primary mt-24">
        <UContainer class="py-24" />
      </section>

      <section class="bg-secondary">
        <UContainer class="py-24" />
      </section>

      <USeparator />

      <UFooter class="bg-gray-100">
        <template #top>
          <UContainer>
            <UFooterColumns :columns="footerColumns" />
          </UContainer>
        </template>

        <template #bottom>
          <UContainer>
            <USeparator class="py-8" />
            <div class="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
              <p class="text-xs opacity-70">© {{ new Date().getFullYear() }} {{ branding?.title }}. All rights reserved.</p>
              <div class="flex items-center gap-3">
                <UButton
                  v-for="item in social?.items"
                  :key="item.label"
                  variant="ghost"
                  color="neutral"
                  :icon="item.icon"
                  :to="item.to"
                  :aria-label="item.label"
                  target="_blank"
                />
              </div>
            </div>
          </UContainer>
        </template>
      </UFooter>
    </UMain>
  </div>
</template>

<script setup lang="ts">
const { data: navigation } = useNavigation();
const { data: social } = useSocial();
const { data: branding } = useBranding();

const primaryCta = { label: "Get Started", href: "/getting-started" };
const secondaryCta = { label: "Read Docs", href: "/docs" };

const footerColumns = computed(() => {
  return navigation.value?.items?.filter((item) => item.label !== "Get Started") ?? [];
});
</script>

<style scoped></style>
