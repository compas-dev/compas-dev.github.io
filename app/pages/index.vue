<script setup lang="ts">
const copied = ref(false);

function copy(text: string) {
  navigator.clipboard.writeText(text);
  copied.value = true;
  setTimeout(() => {
    copied.value = false;
  }, 2000);
}

const quicknav = [
  { label: "Get Started", to: "/docs/overview/installation", icon: "i-heroicons-rocket-launch" },
  { label: "Documentation", to: "/docs/overview/introduction", icon: "i-heroicons-book-open", variant: "subtle" },
];

const features = [
  {
    icon: "i-heroicons-cube",
    title: "Robust Geometry Kernel",
    description:
      "Reliable, consistent primitives and operations for points, vectors, frames, curves, surfaces, meshes, volumetric meshes, breps, etc, optimized for different platforms.",
    orientation: "vertical",
  },
  {
    icon: "i-heroicons-table-cells",
    title: "Flexible Data Models",
    description: "A lightweight, composable system for defining custom data classes with JSON serialization and interoperability across environments.",
    orientation: "vertical",
  },
  {
    icon: "i-heroicons-arrows-right-left",
    title: "Interoperability Across Tools",
    description: "Exchange geometry and data between Rhino, Grasshopper, Blender, Jupyter Notebooks, Unity, ROS/MoveIt, Revit/IFC, cadwork 3D, and more, via consistent APIs.",
    orientation: "vertical",
  },
  {
    icon: "i-heroicons-arrows-pointing-out",
    title: "Cross Platform",
    description: "Write your logic once and run it in Python, Rhino/Grasshopper, Blender, servers, cloud pipelines, or XR applications without changing your data structures.",
    orientation: "vertical",
  },
  {
    icon: "i-heroicons-puzzle-piece",
    title: "Modular Extension Ecosystem",
    description: "Official and community libraries expand COMPAS into robotics, timber, fabrication, numerics, workflows, and interoperability. Plug in only what you need!",
    orientation: "vertical",
  },
  {
    icon: "i-heroicons-command-line",
    title: "Developer-Friendly Foundation",
    description: "Clear APIs, open-source code, strict naming conventions, testing utilities, and documentation designed for both research prototypes and production tools.",
    orientation: "vertical",
  },
];

const projects = [
  { title: "madewithcompas 1", image: "https://placehold.co/600x400?text=madewithcompas+1" },
  { title: "madewithcompas 2", image: "https://placehold.co/600x400?text=madewithcompas+2" },
  { title: "madewithcompas 3", image: "https://placehold.co/600x400?text=madewithcompas+3" },
  { title: "madewithcompas 4", image: "https://placehold.co/600x400?text=madewithcompas+4" },
  { title: "madewithcompas 5", image: "https://placehold.co/600x400?text=madewithcompas+5" },
];
</script>

<template>
  <UPage>
    <UPageHero
      title="Computation in AEC Made Simple"
      description="The Python Framework to create, connect and share interoperable computational tools for Architecture, Engineering and Construction."
      orientation="horizontal"
      :links="quicknav"
    >
      <!-- <template #title> <span class="text-black dark:text-white">Computation in AEC</span><br /><span class="text-primary">made simple</span> </template>
    <template #description>
      <span class="font-light"
        >The Python Framework to <span class="underline decoration-primary decoration-2 underline-offset-2">create, connect and share</span> interoperable computational tools for
        Architecture, Engineering and Construction.</span
      >
    </template>
    <template #links>
      <UButton
        label="Get Started"
        icon="i-heroicons-rocket-launch"
        to="/docs/getting-started/installation"
        size="xl"
      />
      <div
        class="hidden sm:flex items-center gap-2 px-4 py-2 border border-default rounded-md bg-muted text-sm font-mono text-toned"
      >
        <UIcon
          name="i-heroicons-command-line"
          class="w-5 h-5"
        />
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
    </template> -->
      <NuxtPicture
        src="compas_hero.avif"
        width="1090"
        height="614"
        sizes="100vw lg:50vw"
        preload
        :img-attrs="{ alt: 'Rendered model of a segmented shell vault standing on a ground grid', fetchpriority: 'high', class: 'w-full h-auto' }"
      />
    </UPageHero>

    <!-- <UContainer>
    <div class="pb-12 w-full text-left">
      <p class="text-sm font-light text-muted mb-6">Supporting teams across industry and academia worldwide:</p>
      <div class="flex flex-wrap items-center gap-8 opacity-60 grayscale w-full">
        <NuxtImg
          src="https://placehold.co/150x50?text=ETH+Zurich"
          alt="ETH Zurich"
          class="h-8 w-auto rounded-md"
        />
        <NuxtImg
          src="https://placehold.co/150x50?text=EPFL"
          alt="EPFL"
          class="h-8 w-auto"
        />
        <NuxtImg
          src="https://placehold.co/150x50?text=NCCR+DFAB"
          alt="NCCR DFAB"
          class="h-8 w-auto"
        />
        <NuxtImg
          src="https://placehold.co/150x50?text=TUM"
          alt="TUM"
          class="h-8 w-auto"
        />
        <NuxtImg
          src="https://placehold.co/150x50?text=HSLU"
          alt="HSLU"
          class="h-8 w-auto"
        />
        <NuxtImg
          src="https://placehold.co/150x50?text=Vyzn"
          alt="Vyzn"
          class="h-8 w-auto"
        />
        <NuxtImg
          src="https://placehold.co/150x50?text=Vaulted"
          alt="Vaulted"
          class="h-8 w-auto"
        />
        <NuxtImg
          src="https://placehold.co/150x50?text=Layered"
          alt="Layered"
          class="h-8 w-auto"
        />
      </div>
    </div>
  </UContainer> -->

    <USeparator />

    <UPageSection
      headline="Features"
      title="What's in COMPAS?"
      description="A unified ecosystem of geometry, data, and tools for building computational workflows in architecture, engineering, and construction. From core data structures to cross-platform integrations, COMPAS provides the solid foundations you need to create, connect, and share advanced design and fabrication processes."
      :features="features"
    />

    <USeparator />

    <UPageSection
      title="Use Anywhere"
      orientation="horizontal"
      icon="i-heroicons-arrows-pointing-out"
      :links="[{ label: 'Learn to use it in your workflow', to: '/docs/getting-started/installation', trailingIcon: 'i-heroicons-arrow-right' }]"
    >
      <template #description>
        <p class="pb-4 font-light">COMPAS is fully platform-agnostic. Write your code once and run it in your preferred environment: your CAD tool, the cloud, or the web.</p>
        <p class="pb-4 font-light">With a unified API across Rhino, Grasshopper, Blender, and Python, you stay focused on your logic, not on adapting to each tool.</p>
      </template>
      <img
        src="https://placehold.co/600x400?text=COMPAS+Anywhere"
        alt="COMPAS Anywhere"
        class="w-full rounded-lg shadow-lg"
      />
    </UPageSection>

    <USeparator />

    <UPageSection>
      <template #title>
        <div class="flex items-center justify-center gap-4">
          <NuxtImg
            src="compas_logo_blue.png"
            alt="COMPAS Logo"
            class="h-12 w-auto"
          />
          <span>Made with COMPAS</span>
        </div>
      </template>
      <template #description>
        <div class="flex flex-col gap-4 font-light">
          <p>
            From complex geometries to robotic fabrication, see how researchers and professionals are pushing the boundaries of AEC. Want to showcase your work? Add the badge to
            your repository:
            <img
              src="https://img.shields.io/badge/made%20with-COMPAS-0092D2"
              alt="Made with COMPAS badge"
              class="inline-block align-middle"
            />
          </p>
        </div>
      </template>
      <div class="relative">
        <UCarousel
          v-slot="{ item }"
          :items="projects"
          :ui="{ item: 'basis-full md:basis-1/2 lg:basis-1/3' }"
          class="rounded-lg overflow-hidden pb-12"
          arrows
        >
          <div class="p-2">
            <div class="relative group overflow-hidden rounded-lg">
              <img
                :src="item.image"
                :alt="item.title"
                class="w-full h-64 object-cover transition-transform duration-300 group-hover:scale-105"
              />
              <div class="absolute inset-0 bg-slate-950/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
                <h3 class="text-white font-semibold">{{ item.title }}</h3>
              </div>
            </div>
          </div>
        </UCarousel>
      </div>
    </UPageSection>

    <USeparator />

    <UPageSection
      title="Support & Expertise"
      orientation="horizontal"
      icon="i-heroicons-user-group"
      reverse
      :features="[
        {
          title: 'Community Forum',
          description: 'Open discussions, examples, and help from practitioners and researchers worldwide.',
          icon: 'i-heroicons-users',
          to: 'https://forum.compas-framework.org/',
        },
        {
          title: 'Official Documentation',
          description: 'Detailed guides, tutorials, and reference materials across the entire ecosystem/',
          icon: 'i-heroicons-book-open',
          to: '/docs',
        },
        {
          title: 'Education & Research Groups',
          description: 'COMPAS is developed and used across leading research labs, offering deep domain expertise.',
          icon: 'i-heroicons-building-library',
          to: '/...',
        },
        {
          title: 'Professional Service Partners',
          description: 'Specialized companies and consultancies provide integration, development, and training services for teams adopting COMPAS at scale.',
          icon: 'i-heroicons-briefcase',
          to: '/...',
        },
        {
          title: 'Workshops & Training',
          description: 'Customizable learning programs for teams, from introductory sessions to advanced computational workflows.',
          icon: 'i-heroicons-academic-cap',
          to: '/...',
        },
      ]"
      :links="[{ label: 'Get in touch', to: '/support/to_be_defined', trailingIcon: 'i-heroicons-arrow-right' }]"
    >
      <template #description>
        <p class="pb-4 font-light">
          From community help to professional expertise and specialized teams, support is always available to help you integrate COMPAS into real projects.
        </p>
      </template>
      <img
        src="https://placehold.co/600x700?text=Enterprise+Support"
        alt="Enterprise support"
        class="w-full rounded-lg shadow-lg"
      />
    </UPageSection>

    <USeparator />

    <UPageSection
      title="Sponsors"
      description="COMPAS is an open-source project made possible by the generous support of our sponsors."
      align="center"
    >
      <template #links>
        <UButton
          label="Become a sponsor"
          to="https://github.com/sponsors/compas-dev"
          target="_blank"
          trailing-icon="i-heroicons-heart"
          color="primary"
          variant="solid"
          size="xl"
        />
      </template>

      <div class="flex flex-col gap-8 mt-8">
        <!-- Platinum Sponsors -->
        <div class="flex flex-col items-center gap-4">
          <h3 class="text-xl font-semibold text-secondary">Founding Sponsor</h3>
          <div class="flex flex-wrap justify-center items-center gap-6 md:gap-8">
            <NuxtImg
              src="https://placehold.co/200x80?text=NCCR+DFAB"
              alt="NCCR DFAB"
              class="h-16 w-auto grayscale hover:grayscale-0 transition-all duration-300"
            />
          </div>
        </div>

        <!-- Gold Sponsors -->
        <div class="flex flex-col items-center gap-4">
          <h3 class="text-lg font-semibold text-secondary">Gold</h3>
          <div class="flex flex-wrap justify-center items-center gap-6 md:gap-8">
            <NuxtImg
              src="https://placehold.co/150x60?text=Gold+1"
              alt="Gold Sponsor"
              class="h-12 w-auto grayscale hover:grayscale-0 transition-all duration-300"
            />
            <NuxtImg
              src="https://placehold.co/150x60?text=Gold+2"
              alt="Gold Sponsor"
              class="h-12 w-auto grayscale hover:grayscale-0 transition-all duration-300"
            />
            <NuxtImg
              src="https://placehold.co/150x60?text=Gold+3"
              alt="Gold Sponsor"
              class="h-12 w-auto grayscale hover:grayscale-0 transition-all duration-300"
            />
          </div>
        </div>

        <!-- Silver Sponsors -->
        <div class="flex flex-col items-center gap-4">
          <h3 class="text-base font-semibold text-secondary">Silver</h3>
          <div class="flex flex-wrap justify-center items-center gap-4 md:gap-6">
            <NuxtImg
              src="https://placehold.co/120x50?text=Silver+1"
              alt="Silver Sponsor"
              class="h-10 w-auto grayscale hover:grayscale-0 transition-all duration-300"
            />
            <NuxtImg
              src="https://placehold.co/120x50?text=Silver+2"
              alt="Silver Sponsor"
              class="h-10 w-auto grayscale hover:grayscale-0 transition-all duration-300"
            />
            <NuxtImg
              src="https://placehold.co/120x50?text=Silver+3"
              alt="Silver Sponsor"
              class="h-10 w-auto grayscale hover:grayscale-0 transition-all duration-300"
            />
            <NuxtImg
              src="https://placehold.co/120x50?text=Silver+4"
              alt="Silver Sponsor"
              class="h-10 w-auto grayscale hover:grayscale-0 transition-all duration-300"
            />
          </div>
        </div>
      </div>
    </UPageSection>
  </UPage>
</template>
