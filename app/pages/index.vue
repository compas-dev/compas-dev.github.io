<template>
  <div>
    <UPageHero orientation="horizontal" align="left">
      <template #title>
        <span class="text-black dark:text-white">Computation in AEC</span> <span class="text-primary">made simple</span>
      </template>
      <template #description>
        <span class="font-light">The Python Framework to <span class="underline decoration-primary decoration-2 underline-offset-2">create, connect and share</span> interoperable computational tools for Architecture, Engineering and Construction.</span>
      </template>
      <template #links>
        <UButton label="Get Started" icon="i-heroicons-rocket-launch" to="/docs/getting-started/installation" size="xl" />
        <div class="hidden sm:flex items-center gap-2 px-4 py-2 border border-gray-200 dark:border-gray-800 rounded-md bg-gray-50 dark:bg-gray-900 text-sm font-mono text-gray-700 dark:text-gray-300">
            <UIcon name="i-heroicons-command-line" class="w-5 h-5" />
            <span>pip install compas</span>
            <UButton
              color="neutral"
              variant="ghost"
              size="xs"
              :icon="copied ? 'i-heroicons-check' : 'i-heroicons-clipboard'"
              aria-label="Copy to clipboard"
              @click="copy('pip install compas')"
            />
        </div>
      </template>
      <NuxtImg src="compas_hero.png" alt="Hero Image" />
    </UPageHero>

    <UContainer>
      <div class="pb-12 w-full text-left">
        <p class="text-sm font-light text-gray-600 dark:text-gray-400 mb-6">
          Supporting teams across industry and academia worldwide:
        </p>
        <div class="flex flex-wrap items-center gap-8 opacity-60 grayscale w-full">
          <NuxtImg src="https://placehold.co/150x50?text=ETH+Zurich" alt="ETH Zurich" class="h-8 w-auto" />
          <NuxtImg src="https://placehold.co/150x50?text=EPFL" alt="EPFL" class="h-8 w-auto" />
          <NuxtImg src="https://placehold.co/150x50?text=NCCR+DFAB" alt="NCCR DFAB" class="h-8 w-auto" />
          <NuxtImg src="https://placehold.co/150x50?text=TUM" alt="TUM" class="h-8 w-auto" />
          <NuxtImg src="https://placehold.co/150x50?text=HSLU" alt="HSLU" class="h-8 w-auto" />
          <NuxtImg src="https://placehold.co/150x50?text=Vyzn" alt="Vyzn" class="h-8 w-auto" />
        </div>
      </div>
    </UContainer>

    <USeparator />

    <UPageSection
      title="Computation in AEC made simple"
      description="Independent of specific software, cross-platform, extensible, open-source, and easy to use. Combining a lean core infrastructure with existing libraries in an integrated ecosystem that allows you to focus on your work."
      icon=""
      :features="[
        { icon: 'i-heroicons-command-line', title: 'Core libraries', description: 'Essential building blocks for your AEC applications.', orientation: 'vertical' },
        {
          icon: 'i-heroicons-computer-desktop',
          title: 'UI and Visualization',
          description: 'Tools for creating intuitive user interfaces and visualizations.',
          orientation: 'vertical',
        },
        { icon: 'i-heroicons-link', title: 'CAD Integrations', description: 'Packages for seamless integration with popular CAD software.', orientation: 'vertical' },
        { icon: 'i-heroicons-puzzle-piece', title: 'Extensions', description: 'Extend the functionality of your applications with ease.', orientation: 'vertical' },
        { icon: 'i-heroicons-wrench-screwdriver', title: 'DevTools', description: 'Powerful tools for debugging and optimizing your applications.', orientation: 'vertical' },
      ]"
    />

    <UPageSection title="Own Your Pipeline" />

    <UPageSection title="Research-driven, Industry-ready" />

    <UPageCTA
      title="Get Involved"
      description="Be part of a vibrant community of AEC professionals and researchers."
      class="rounded-none"
      :links="[
        { label: 'Join the Discussion', icon: 'i-simple-icons-discourse', to: 'https://discord.com/invite/compas' },
        { label: 'Follow us on GitHub', icon: 'i-simple-icons-github', to: 'https://github.com/compas-dev/compas' },
        { label: 'Subscribe to our Newsletter', icon: 'i-simple-icons-mailchimp', to: 'https://compas.dev/newsletter' },
      ]"
    />
  </div>
</template>

<script setup lang="ts">
const copied = ref(false);

function copy(text: string) {
  navigator.clipboard.writeText(text);
  copied.value = true;
  setTimeout(() => {
    copied.value = false;
  }, 2000);
}
</script>
