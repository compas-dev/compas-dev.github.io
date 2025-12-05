<template>
  <footer class="border-t border-gray-200 dark:border-gray-800 bg-gray-100 dark:bg-gray-950">
    <UContainer>
      <div class="py-12 grid grid-cols-1 lg:grid-cols-3 gap-8">
        <!-- Left Column: Impressum & Social -->
        <div class="lg:col-span-1 flex flex-col gap-6">
           <div class="flex items-center gap-2">
              <NuxtImg src="compas_logo_blue.png" class="h-8 w-auto" />
           </div>
           
           <div class="text-sm text-gray-500 dark:text-gray-400">
             <p class="font-semibold text-gray-900 dark:text-white mb-1">COMPAS Association</p>
             <p>P/O Zurich 8000</p>
             <p>Switzerland</p>
           </div>

           <div class="flex flex-col gap-2">
             <p class="font-semibold text-gray-900 dark:text-white text-sm">Subscribe to our newsletter</p>
             <form class="flex gap-2" @submit.prevent>
               <UInput placeholder="Enter your email" icon="i-heroicons-envelope" class="w-full" />
               <UButton type="submit" label="Subscribe" color="neutral" variant="solid" size="sm" />
             </form>
           </div>
        </div>

        <!-- Right Columns: Links -->
        <div class="lg:col-span-2 flex flex-row justify-end gap-16">
           <!-- Column 1 -->
           <div class="flex flex-col gap-6">
              <div v-if="navigation?.items?.[1]"> <!-- Ecosystem -->
                 <h3 class="font-semibold text-gray-900 dark:text-white mb-3">{{ navigation.items[1].label }}</h3>
                 <ul class="space-y-1.5">
                   <li v-for="child in navigation.items[1].children" :key="child.label">
                     <NuxtLink :to="child.to" class="text-sm text-gray-500 dark:text-gray-400 hover:text-primary dark:hover:text-primary transition-colors">
                       {{ child.label }}
                     </NuxtLink>
                   </li>
                 </ul>
              </div>
              <div v-if="navigation?.items?.[2]"> <!-- Resources -->
                 <h3 class="font-semibold text-gray-900 dark:text-white mb-3">{{ navigation.items[2].label }}</h3>
                 <ul class="space-y-1.5">
                   <li v-for="child in navigation.items[2].children" :key="child.label">
                     <NuxtLink :to="child.to" class="text-sm text-gray-500 dark:text-gray-400 hover:text-primary dark:hover:text-primary transition-colors">
                       {{ child.label }}
                     </NuxtLink>
                   </li>
                 </ul>
              </div>
           </div>

           <!-- Column 2 -->
           <div class="flex flex-col gap-6">
              <div v-if="navigation?.items?.[3]"> <!-- Community -->
                 <h3 class="font-semibold text-gray-900 dark:text-white mb-3">{{ navigation.items[3].label }}</h3>
                 <ul class="space-y-1.5">
                   <li v-for="child in navigation.items[3].children" :key="child.label">
                     <NuxtLink :to="child.to" class="text-sm text-gray-500 dark:text-gray-400 hover:text-primary dark:hover:text-primary transition-colors">
                       {{ child.label }}
                     </NuxtLink>
                   </li>
                 </ul>
              </div>
              <div> <!-- Documentation & More -->
                 <h3 class="font-semibold text-gray-900 dark:text-white mb-3">Documentation</h3>
                 <ul class="space-y-1.5">
                   <li>
                     <NuxtLink to="/docs/getting-started" class="text-sm text-gray-500 dark:text-gray-400 hover:text-primary dark:hover:text-primary transition-colors">
                       Getting Started
                     </NuxtLink>
                   </li>
                   <li>
                     <NuxtLink to="/docs/api" class="text-sm text-gray-500 dark:text-gray-400 hover:text-primary dark:hover:text-primary transition-colors">
                       API Reference
                     </NuxtLink>
                   </li>
                 </ul>
              </div>
           </div>
        </div>
      </div>
      
      <USeparator />

      <div class="py-6 flex flex-col sm:flex-row justify-between items-center gap-4 text-sm text-gray-500 dark:text-gray-400">
        <p>
          © {{ new Date().getFullYear() }} COMPAS Association, 
          <a href="https://github.com/compas-dev/compas/blob/main/LICENSE" target="_blank" class="hover:text-gray-900 dark:hover:text-white underline decoration-dotted underline-offset-2">MIT License</a>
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
