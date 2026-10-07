<template>
  <footer class="border-t border-default bg-slate-100 dark:bg-slate-950">
    <UContainer>
      <div class="py-12 grid grid-cols-1 lg:grid-cols-3 gap-8">
        <!-- Left Column: Impressum & Social -->
        <div class="lg:col-span-1 flex flex-col gap-6">
           <div class="flex items-center gap-2">
              <CCompasMark class="size-8 text-primary" />
           </div>
           
           <div class="text-sm text-toned">
             <p class="font-semibold text-secondary mb-1">COMPAS Association</p>
             <p>P/O Zürich 8000</p>
             <p>Switzerland</p>
           </div>

           <CNewsletterSignup />
        </div>

        <!-- Link columns. Built from navigation.yml, which has no child items, so the
             old per-section columns rendered headings over empty lists. -->
        <nav
          aria-label="Footer"
          class="lg:col-span-2 flex flex-row gap-16 lg:justify-end"
        >
          <div>
            <h2 class="mb-3 text-sm font-semibold text-secondary">
              Explore
            </h2>
            <ul class="space-y-1.5">
              <li
                v-for="item in navigation?.items"
                :key="item.label"
              >
                <NuxtLink
                  :to="item.to"
                  class="text-sm text-toned transition-colors hover:text-primary"
                >
                  {{ item.label }}
                </NuxtLink>
              </li>
            </ul>
          </div>
          <div>
            <h2 class="mb-3 text-sm font-semibold text-secondary">
              Documentation
            </h2>
            <ul class="space-y-1.5">
              <li>
                <NuxtLink
                  to="/docs/overview/introduction"
                  class="text-sm text-toned transition-colors hover:text-primary"
                >
                  Introduction
                </NuxtLink>
              </li>
              <li>
                <NuxtLink
                  to="/docs/overview/installation"
                  class="text-sm text-toned transition-colors hover:text-primary"
                >
                  Installation
                </NuxtLink>
              </li>
            </ul>
          </div>
        </nav>
      </div>

      <USeparator />

      <div class="py-6 flex flex-col sm:flex-row justify-between items-center gap-4 text-sm text-toned">
        <p>
          © {{ new Date().getFullYear() }} COMPAS Association, 
          <a href="https://github.com/compas-dev/compas/blob/main/LICENSE" target="_blank" rel="noopener" class="hover:text-highlighted underline decoration-dotted underline-offset-2">MIT License</a>
        </p>
        <div class="flex gap-2">
          <UButton 
            v-for="item in social?.items" 
            :key="item.label"
            :icon="item.icon" 
            color="neutral" 
            variant="ghost" 
            :to="item.to" 
            target="_blank"
            :aria-label="item.label"
          />
        </div>
      </div>
    </UContainer>
  </footer>
</template>

<script setup lang="ts">
const { data: navigation } = useNavigation();
const { data: social } = useSocial();
</script>
