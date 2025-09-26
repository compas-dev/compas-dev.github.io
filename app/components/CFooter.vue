<template>
  <UFooter>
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
</template>

<script setup lang="ts">
const { data: navigation } = useNavigation();
const { data: social } = useSocial();
const { data: branding } = useBranding();

const footerColumns = computed(() => {
  return navigation.value?.items?.filter((item) => item.label !== "Get Started") ?? [];
});
</script>
