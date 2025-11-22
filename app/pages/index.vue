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
          <NuxtImg src="https://placehold.co/150x50?text=Vaulted" alt="Vaulted" class="h-8 w-auto" />
          <NuxtImg src="https://placehold.co/150x50?text=Layered" alt="Layered" class="h-8 w-auto" />
        </div>
      </div>
    </UContainer>

    <USeparator />

    <UPageSection
      title="What’s in COMPAS?"
      description="A unified ecosystem of geometry, data, and tools for building computational workflows in architecture, engineering, and construction. From core data structures to cross-platform integrations, COMPAS provides the solid foundations you need to create, connect, and share advanced design and fabrication processes."
      icon=""
      :features="[
        { icon: 'i-heroicons-cube', title: 'Robust Geometry Kernel', description: 'Reliable, consistent primitives and operations for points, vectors, frames, curves, surfaces, meshes, volumetric meshes, breps, etc, optimized for different platforms.', orientation: 'vertical' },
        { icon: 'i-heroicons-table-cells', title: 'Flexible Data Models', description: 'A lightweight, composable system for defining custom data classes with JSON serialization and interoperability across environments.', orientation: 'vertical' },
        { icon: 'i-heroicons-arrows-right-left', title: 'Interoperability Across Tools', description: 'Exchange geometry and data between Rhino, Grasshopper, Blender, Jupyter Notebooks, Unity, ROS/MoveIt, Revit/IFC, cadwork 3D, and more, via consistent APIs.', orientation: 'vertical' },
        { icon: 'i-heroicons-arrows-pointing-out', title: 'Cross Platform', description: 'Write your logic once and run it in Python, Rhino/Grasshopper, Blender, servers, cloud pipelines, or XR applications without changing your data structures.', orientation: 'vertical' },
        { icon: 'i-heroicons-puzzle-piece', title: 'Modular Extension Ecosystem', description: 'Official and community libraries expand COMPAS into robotics, timber, fabrication, numerics, workflows, and interoperability. Plug in only what you need!', orientation: 'vertical' },
        { icon: 'i-heroicons-command-line', title: 'Developer-Friendly Foundation', description: 'Clear APIs, open-source code, strict naming conventions, testing utilities, and documentation designed for both research prototypes and production tools.', orientation: 'vertical' },
      ]"
    />

    <UPageSection
      title="Use Anywhere"
      orientation="horizontal"
      icon="i-heroicons-arrows-pointing-out"
      :links="[
        { label: 'Learn to use it in your workflow', to: '/docs/getting-started/installation', trailingIcon: 'i-heroicons-arrow-right' }
      ]"
    >
      <template #description>
        <p class="pb-4 font-light">
          COMPAS is fully platform-agnostic. Write your code once and run it in your preferred environment: your CAD tool, the cloud, or the web.
        </p>
        <p class="pb-4 font-light">
          With a unified API across Rhino, Grasshopper, Blender, and Python, you stay focused on your logic, not on adapting to each tool.
        </p>
      </template>
      <img src="https://placehold.co/600x400?text=COMPAS+Anywhere" alt="COMPAS Anywhere" class="w-full rounded-lg shadow-lg" />
    </UPageSection>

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
