<script setup lang="ts">
const description = "The Python Framework to create, connect and share interoperable computational tools for Architecture, Engineering and Construction.";

usePageSeo(undefined, description);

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

const { data: home } = await useAsyncData("home", () => queryCollection("home").first());

const baseURL = useRuntimeConfig().app.baseURL;

// Optical sizing: equal visual area rather than equal height, so a long wordmark
// (ETH, ratio 6.4) and a compact monogram (Design++, 1.5) carry similar weight.
function logoStyle(org: { logo: string; ratio: number; scale?: number }) {
  const height = Math.min(48, Math.max(20, 56 / Math.sqrt(org.ratio))) * (org.scale ?? 1);
  const mask = `url("${baseURL}${org.logo}") center / contain no-repeat`;
  return {
    // The list sets --logo-scale per breakpoint.
    height: `calc(${height.toFixed(1)}px * var(--logo-scale, 1))`,
    aspectRatio: String(org.ratio),
    mask,
    WebkitMask: mask,
  };
}

// The badges are served from compas.dev, so third-party READMEs keep working
// regardless of where this build is staged.
const badges = [
  { file: "badge.svg", name: "rounded", width: 141, height: 20 },
  { file: "badge-flat.svg", name: "flat", width: 191, height: 28 },
].map((b) => ({
  ...b,
  markdown: `[![made with COMPAS](https://compas.dev/${b.file})](https://compas.dev)`,
}));
</script>

<template>
  <UPage>
    <UPageHero
      title="Computation in AEC Made Simple"
      :description="description"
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
        to="/docs/overview/installation"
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

    <!-- Every mark is a mask filled with the page's muted ink, so seventeen
         different brand palettes read as one wall and flip with the theme. -->
    <UContainer
      v-if="home?.trusted_by.items.length"
      as="section"
      aria-labelledby="trusted-by"
      class="pt-4 pb-16"
    >
      <p
        id="trusted-by"
        class="mb-10 text-center text-sm text-muted"
      >
        {{ home.trusted_by.title }}
      </p>
      <!-- Fixed-width cells keep the rows even (6/6/5 on desktop) and the last row centred. -->
      <ul class="mx-auto flex max-w-6xl flex-wrap justify-center gap-y-10 text-muted [--logo-scale:0.7] sm:gap-y-12 sm:[--logo-scale:0.85] lg:[--logo-scale:1]">
        <li
          v-for="org in home.trusted_by.items"
          :key="org.name"
          class="flex basis-1/2 items-center justify-center px-3 sm:basis-1/4 lg:basis-1/6"
        >
          <span
            role="img"
            :aria-label="org.name"
            :title="org.name"
            class="block bg-current"
            :style="logoStyle(org)"
          ></span>
        </li>
      </ul>
    </UContainer>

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
      :links="[{ label: 'Learn to use it in your workflow', to: '/docs/overview/installation', trailingIcon: 'i-heroicons-arrow-right' }]"
    >
      <template #description>
        <p class="pb-4 font-light">COMPAS is fully platform-agnostic. Write your code once and run it in your preferred environment: your CAD tool, the cloud, or the web.</p>
        <p class="pb-4 font-light">With a unified API across Rhino, Grasshopper, Blender, and Python, you stay focused on your logic, not on adapting to each tool.</p>
      </template>
      <!-- Two real window captures, stacked in one grid cell like a desktop. The
           window shadows are part of the screenshots, not CSS (Flat-At-Rest Rule). -->
      <figure>
        <div class="grid">
          <NuxtPicture
            src="home/blender.avif"
            width="2048"
            height="1326"
            sizes="100vw lg:45vw"
            class="col-start-1 row-start-1 w-[88%] self-start"
            :img-attrs="{ alt: 'Blender with a COMPAS script in the text editor that loads a mesh and draws it in the 3D viewport', loading: 'lazy', class: 'w-full h-auto' }"
          />
          <NuxtPicture
            src="home/jupyter.avif"
            width="2048"
            height="1326"
            sizes="100vw lg:35vw"
            class="col-start-1 row-start-1 mt-[30%] w-[64%] justify-self-end"
            :img-attrs="{ alt: 'A JupyterLite notebook in the browser showing a COMPAS model of a cross vault', loading: 'lazy', class: 'w-full h-auto' }"
          />
        </div>
        <figcaption class="mt-2 text-sm text-muted">
          The same Python in Blender, and in a JupyterLite notebook running in the browser.
        </figcaption>
      </figure>
    </UPageSection>

    <USeparator />

    <UPageSection
      v-if="home?.projects.items.length"
      :description="home.projects.description"
    >
      <template #title>
        <div class="flex items-center justify-center gap-4">
          <NuxtImg
            src="compas_logo_blue.png"
            alt=""
            class="h-12 w-auto"
          />
          <span>{{ home.projects.title }}</span>
        </div>
      </template>

      <!-- Captions are real text under the photo, never a hover overlay, so they
           reach keyboard, touch and screen-reader users. The title link stretches
           over the whole card. -->
      <ul class="grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
        <li
          v-for="project in home.projects.items"
          :key="project.title"
          class="group relative flex flex-col"
        >
          <div class="aspect-[4/3] overflow-hidden rounded-lg bg-elevated">
            <NuxtPicture
              :src="project.image"
              width="800"
              height="600"
              sizes="100vw sm:50vw lg:25vw"
              :img-attrs="{
                alt: project.alt,
                loading: 'lazy',
                class: 'size-full object-cover transition-transform duration-300 group-hover:scale-105 motion-reduce:group-hover:scale-100',
              }"
            />
          </div>
          <h3 class="mt-4 text-lg text-highlighted">
            <a
              :href="project.url"
              class="rounded-sm transition-colors after:absolute after:inset-0 group-hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            >{{ project.title }}</a>
          </h3>
          <p class="text-sm text-muted">
            {{ project.place }} · <span class="tabular-nums">{{ project.year }}</span>
          </p>
          <p class="mt-2 text-base text-toned">
            {{ project.summary }}
          </p>
          <p class="mt-auto pt-3 text-sm text-muted">
            {{ project.by }}<template v-if="project.credit">
              · Photo: {{ project.credit }}
            </template>
          </p>
        </li>
      </ul>

      <!-- One grid for both rows, so badge, snippet and copy button line up
           column by column whatever the badge widths. -->
      <section
        aria-labelledby="badge-title"
        class="grid gap-8 rounded-lg border border-default p-6 sm:p-8 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] lg:items-center lg:gap-12"
      >
        <div class="flex flex-col gap-2">
          <h3
            id="badge-title"
            class="text-lg text-highlighted"
          >
            Show it on your project
          </h3>
          <p class="max-w-prose text-base text-toned">
            Built something with COMPAS? Add the badge to your README or project page. It links back here.
          </p>
        </div>
        <ul class="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-3 gap-y-7 sm:grid-cols-[12rem_minmax(0,1fr)_auto] sm:gap-y-4">
          <li
            v-for="badge in badges"
            :key="badge.file"
            class="col-span-full grid grid-cols-subgrid items-center gap-y-2"
          >
            <div class="col-span-full flex h-8 items-center sm:col-span-1">
              <img
                :src="`${baseURL}${badge.file}`"
                :width="badge.width"
                :height="badge.height"
                :alt="`made with COMPAS, ${badge.name} badge`"
              />
            </div>
            <code
              class="min-w-0 truncate rounded-md border border-default bg-muted px-3 py-2 font-mono text-sm text-toned"
              :title="badge.markdown"
            >{{ badge.markdown }}</code>
            <CCopyButton
              :text="badge.markdown"
              label="Copy"
              :aria-label="`Copy Markdown for the ${badge.name} badge`"
            />
          </li>
        </ul>
      </section>
    </UPageSection>

    <template v-if="home?.testimonials.items.length">
      <USeparator />

      <UPageSection :title="home.testimonials.title">
        <div class="grid gap-12 lg:grid-cols-2">
          <figure
            v-for="t in home.testimonials.items"
            :key="t.name"
            class="flex flex-col gap-6 border-t border-default pt-8"
          >
            <blockquote class="max-w-prose text-lg font-light leading-8 text-highlighted sm:text-xl">
              “{{ t.quote }}”
            </blockquote>
            <figcaption class="mt-auto flex items-center gap-4">
              <NuxtImg
                v-if="t.portrait"
                :src="t.portrait"
                width="56"
                height="56"
                densities="x1 x2"
                alt=""
                loading="lazy"
                class="size-14 shrink-0 rounded-lg object-cover"
              />
              <div class="flex flex-col text-sm">
                <span class="font-medium text-highlighted">{{ t.name }}</span>
                <span class="text-muted">{{ t.organization }}</span>
              </div>
            </figcaption>
          </figure>
        </div>
      </UPageSection>
    </template>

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
        },
        {
          title: 'Official Documentation',
          description: 'Detailed guides, tutorials, and reference materials across the entire ecosystem.',
          icon: 'i-heroicons-book-open',
        },
        {
          title: 'Education & Research Groups',
          description: 'COMPAS is developed and used across leading research labs, offering deep domain expertise.',
          icon: 'i-heroicons-building-library',
        },
        {
          title: 'Workshops & Training',
          description: 'Customizable learning programs for teams, from introductory sessions to advanced computational workflows.',
          icon: 'i-heroicons-academic-cap',
        },
      ]"
    >
      <template #description>
        <p class="pb-4 font-light">
          From community help to professional expertise and specialized teams, support is always available to help you integrate COMPAS into real projects.
        </p>
      </template>
      <figure>
        <NuxtPicture
          src="home/developer-day.avif"
          width="1389"
          height="662"
          sizes="100vw lg:50vw"
          :img-attrs="{ alt: 'An audience under a timber roof listening to a talk, a screen reading “founding decision”', loading: 'lazy', class: 'w-full h-auto rounded-lg' }"
        />
        <figcaption class="mt-2 text-sm text-muted">
          COMPAS Developer Day.
        </figcaption>
      </figure>
    </UPageSection>

    <USeparator />

    <UPageSection
      v-if="home?.sponsors"
      :title="home.sponsors.title"
      :description="home.sponsors.description"
      align="center"
    >
      <template #links>
        <UButton
          label="Become a sponsor"
          :to="home.sponsors.invitation_url"
          target="_blank"
          trailing-icon="i-heroicons-heart"
          color="primary"
          variant="solid"
          size="xl"
        />
      </template>

      <!-- Every tier states only what is true: named sponsors, or an open
           invitation. Never numbered placeholder logos (PLAN.md item 2). -->
      <ul class="grid gap-6 md:grid-cols-3">
        <li
          v-for="tier in home.sponsors.tiers"
          :key="tier.name"
          class="flex flex-col gap-4 rounded-lg border p-6"
          :class="tier.sponsors.length ? 'border-default' : 'border-dashed border-accented'"
        >
          <h3 class="text-lg text-secondary">
            {{ tier.name }}
          </h3>
          <ul
            v-if="tier.sponsors.length"
            class="flex flex-col gap-2"
          >
            <li
              v-for="sponsor in tier.sponsors"
              :key="sponsor.name"
              class="text-xl font-medium text-highlighted"
            >
              <a
                v-if="sponsor.url"
                :href="sponsor.url"
                class="transition-colors hover:text-primary"
              >{{ sponsor.name }}</a>
              <span v-else>{{ sponsor.name }}</span>
            </li>
          </ul>
          <p
            v-else
            class="text-base text-muted"
          >
            No {{ tier.name.toLowerCase() }} sponsors yet.
            <a
              :href="home.sponsors.invitation_url"
              class="text-highlighted underline decoration-dotted underline-offset-4 transition-colors hover:text-primary"
            >Become the first</a>.
          </p>
        </li>
      </ul>
    </UPageSection>
  </UPage>
</template>
