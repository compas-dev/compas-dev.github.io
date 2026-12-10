<script setup lang="ts">
const description = "The Python Framework to create, connect and share interoperable computational tools for Architecture, Engineering and Construction.";

usePageSeo(undefined, description);

const quicknav = [
  { label: "Get Started", to: "/docs/overview/installation", icon: "i-heroicons-rocket-launch" },
  { label: "Documentation", to: "/docs/overview/introduction", icon: "i-heroicons-book-open", variant: "subtle" as const },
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

// Eight projects (two rows on desktop), a different eight on every visit; /projects lists all.
// The page is prerendered, so the draw happens in the browser: the server renders the eight
// newest (also what visitors without JavaScript see), and the client swaps in a random eight
// once mounted. The section sits below the fold, so the swap is not seen.
const FEATURED = 8;
const { data: allProjects } = await useAsyncData("home-projects", () =>
  queryCollection("projects").select("path", "title", "place", "year", "by", "summary", "image", "alt", "credit").all(),
);
const drawn = ref<NonNullable<typeof allProjects.value> | null>(null);
const projects = computed(
  () => drawn.value ?? [...(allProjects.value ?? [])].sort((a, b) => b.year - a.year || a.title.localeCompare(b.title)).slice(0, FEATURED),
);
onMounted(() => {
  // Fisher–Yates over a copy.
  const pool = [...(allProjects.value ?? [])];
  for (let i = pool.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [pool[i], pool[j]] = [pool[j]!, pool[i]!];
  }
  drawn.value = pool.slice(0, FEATURED);
});

// GitHub issue form; the made-with-compas workflow turns a submission into a PR.
const submitProjectUrl = "https://github.com/compas-dev/compas-dev.github.io/issues/new?template=made-with-compas.yml";

const baseURL = useRuntimeConfig().app.baseURL;

const { data: association } = await useAsyncData("home-association", () => queryCollection("association").first());

// Live counts from InvoiceNinja (content/members.yml, refreshed daily by the
// invoice-members workflow), not the roster: the roster lists everyone who ever
// joined, including lapsed members.
// Only fetched when shown, so hidden counts don't ship in the page payload either.
const { data: members } = await useAsyncData("members", () =>
  home.value?.association.show_member_count ? queryCollection("members").first() : Promise.resolve(null),
);
const memberCounts = computed(() =>
  home.value?.association.show_member_count && members.value
    ? `${members.value.institutions} institutions and ${members.value.individuals} individuals`
    : null,
);

const sponsorOpen = ref(false);
// Focus otherwise drops to <body> once the modal has closed; hand it back to the trigger.
// By id: UModal's trigger slot swallows a template ref.
const onSponsorClosed = () => document.getElementById("sponsor-trigger")?.focus();
const openTiers = computed(() => (home.value?.sponsors.tiers ?? []).filter((t) => !t.sponsors.length).map((t) => t.name));

// Swiss grouping (1'000), by hand: toLocaleString differs between server and browser.
const formatFee = (fee: number) => String(fee).replace(/\B(?=(\d{3})+(?!\d))/g, "'");

// Optical sizing: equal visual area rather than equal height, so a long wordmark
// (ETH, ratio 6.4) and a compact monogram (Design++, 1.5) carry similar weight.
// `base` sets the overall size; the sponsor wall draws marks larger than the logo wall.
function logoStyle(org: { logo: string; ratio: number; scale?: number }, base = 56) {
  const height = Math.min(base * 0.86, Math.max(20, base / Math.sqrt(org.ratio))) * (org.scale ?? 1);
  const mask = `url("${baseURL}${org.logo}") center / contain no-repeat`;
  return {
    // The list sets --logo-scale per breakpoint.
    height: `calc(${height.toFixed(1)}px * var(--logo-scale, 1))`,
    aspectRatio: String(org.ratio),
    mask,
    WebkitMask: mask,
  };
}

</script>

<template>
  <UPage>
    <UPageHero
      title="Computation in AEC Made Simple"
      :description="description"
      orientation="horizontal"
    >
      <template #links>
        <UButton
          v-bind="quicknav[0]"
          size="xl"
        />
        <UButton
          v-bind="quicknav[1]"
          size="xl"
        />
      </template>
      <NuxtPicture
        src="compas_hero.avif"
        width="1090"
        height="614"
        sizes="100vw lg:50vw"
        preload
        :img-attrs="{ alt: 'Rendered model of a segmented shell vault standing on a ground grid', fetchpriority: 'high', class: 'w-full h-auto' }"
      />
    </UPageHero>

    <!-- Every mark is a mask filled with the page's muted ink, so the different
         brand palettes read as one wall and flip with the theme. -->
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
      :ui="{ container: 'lg:items-start' }"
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
            src="home/web-viewer.avif"
            width="2048"
            height="1326"
            sizes="100vw lg:35vw"
            class="col-start-1 row-start-1 mt-[30%] w-[64%] justify-self-end"
            :img-attrs="{ alt: 'The COMPAS ThreeJS viewer in a browser window, showing the same mesh in COMPAS blue', loading: 'lazy', class: 'w-full h-auto' }"
          />
        </div>
        <figcaption class="mt-2 text-sm text-muted">
          The same mesh in Blender, and in the COMPAS ThreeJS viewer in the browser.
        </figcaption>
      </figure>
    </UPageSection>

    <USeparator />

    <UPageSection
      v-if="home && projects?.length"
      :description="home.projects.description"
    >
      <template #title>
        <div class="flex items-center justify-center gap-4">
          <CCompasMark class="size-[0.74em] shrink-0 text-secondary" />
          <span>{{ home.projects.title }}</span>
        </div>
      </template>

      <ul class="grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
        <li
          v-for="project in projects"
          :key="project.path"
        >
          <CProjectCard :project="project" />
        </li>
      </ul>

      <div class="flex flex-wrap items-center justify-center gap-x-8 gap-y-3">
        <UButton
          label="See more projects"
          to="/projects"
          size="xl"
        />
        <a
          :href="submitProjectUrl"
          class="text-base text-toned underline decoration-dotted underline-offset-4 transition-colors hover:text-primary"
        >Submit your project</a>
        <NuxtLink
          to="/docs/cite/show-it-on-your-project"
          class="text-base text-toned underline decoration-dotted underline-offset-4 transition-colors hover:text-primary"
        >Already using COMPAS? Show it on your project</NuxtLink>
      </div>
    </UPageSection>

    <!-- Testimonials in quiet columns, verbatim as cleared, with the last column
         inviting the next voice. Submissions are reviewed before anything appears. -->
    <template v-if="home?.testimonials.items.length">
      <USeparator />

      <UPageSection :title="home.testimonials.title">
        <div class="grid divide-y divide-default lg:grid-cols-3 lg:divide-x lg:divide-y-0">
          <figure
            v-for="t in home.testimonials.items"
            :key="t.name"
            class="flex flex-col gap-6 py-8 first:pt-0 lg:px-8 lg:py-0 lg:first:pl-0"
          >
            <blockquote class="text-base leading-7 text-toned">
              {{ t.quote }}
            </blockquote>
            <figcaption class="mt-auto flex items-center gap-3">
              <NuxtImg
                v-if="t.portrait"
                :src="t.portrait"
                width="40"
                height="40"
                densities="x1 x2"
                alt=""
                loading="lazy"
                class="size-10 shrink-0 rounded-md object-cover"
              />
              <div class="flex flex-col text-sm">
                <span class="font-medium text-highlighted">{{ t.name }}</span>
                <span class="text-accent">{{ t.organization }}</span>
              </div>
            </figcaption>
          </figure>
          <div class="flex flex-col justify-between gap-6 py-8 last:pb-0 lg:px-8 lg:py-0 lg:pr-0">
            <p class="text-base leading-7 text-toned">
              {{ home.testimonials.invitation.text }}
            </p>
            <a
              :href="home.testimonials.invitation.url"
              class="inline-flex items-center gap-1.5 text-sm font-medium text-highlighted transition-colors hover:text-primary"
            >
              {{ home.testimonials.invitation.label }}
              <UIcon
                name="i-heroicons-arrow-right"
                class="size-4"
              />
            </a>
          </div>
        </div>
      </UPageSection>
    </template>

    <USeparator />

    <UPageSection
      title="Support & Expertise"
      orientation="horizontal"
      icon="i-heroicons-user-group"
      reverse
      :ui="{ container: 'lg:items-start', leadingIcon: 'text-secondary' }"
      :features="[
        {
          title: 'Community Forum',
          description: 'Open discussions, examples, and help from practitioners and researchers worldwide.',
          icon: 'i-heroicons-users',
          ui: { leadingIcon: 'text-secondary' },
          to: 'https://forum.compas-framework.org/',
        },
        {
          title: 'Official Documentation',
          description: 'Detailed guides, tutorials, and reference materials across the entire ecosystem.',
          icon: 'i-heroicons-book-open',
          ui: { leadingIcon: 'text-secondary' },
          to: '/docs/overview/introduction',
        },
        {
          title: 'Education & Research Groups',
          description: 'COMPAS is developed and used across leading research labs, offering deep domain expertise.',
          icon: 'i-heroicons-building-library',
          ui: { leadingIcon: 'text-secondary' },
        },
        {
          title: 'Workshops & Training',
          description: 'Customizable learning programs for teams, from introductory sessions to advanced computational workflows.',
          icon: 'i-heroicons-academic-cap',
          ui: { leadingIcon: 'text-secondary' },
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

    <!-- The page closes on the Association's case rather than on sponsorship:
         who keeps COMPAS open, what it costs, one way in. -->
    <UPageSection
      v-if="home?.association && association?.membership"
      id="join"
      :title="home.association.title"
      :description="home.association.description"
    >
      <div class="grid gap-12 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]">
        <div class="flex flex-col gap-8">
          <dl class="grid grid-cols-[auto_minmax(0,1fr)] gap-x-6 gap-y-3 text-base">
            <dt class="text-muted">
              Founded
            </dt>
            <dd class="text-highlighted">
              {{ home.association.founded }}
            </dd>
            <template v-if="memberCounts">
              <dt class="text-muted">
                Members
              </dt>
              <dd class="text-highlighted tabular-nums">
                {{ memberCounts }}
              </dd>
            </template>
            <dt class="text-muted">
              Governance
            </dt>
            <dd class="text-highlighted">
              {{ home.association.governance }}
            </dd>
          </dl>
          <div class="flex flex-wrap items-center gap-x-6 gap-y-3">
            <UButton
              :label="home.association.join.label"
              :to="home.association.join.to"
              size="xl"
            />
            <NuxtLink
              to="/association"
              class="text-base text-toned underline decoration-dotted underline-offset-4 transition-colors hover:text-primary"
            >About the Association</NuxtLink>
          </div>
        </div>

        <ul class="flex flex-col">
          <li
            v-for="tier in association.membership.tiers"
            :key="tier.code"
            class="border-t border-default last:border-b"
          >
            <!-- Each tier opens the signup form with that tier already chosen. -->
            <NuxtLink
              :to="{ path: '/association', query: { tier: tier.code }, hash: '#signup' }"
              class="group/tier block py-5 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            >
              <!-- Name and fee side by side at every width: the name column absorbs
                   any wrapping, so all tiers keep the same shape on narrow screens. -->
              <div class="grid grid-cols-[minmax(0,1fr)_auto] items-baseline gap-x-4">
                <p class="flex items-center gap-2 font-headings text-lg font-bold text-highlighted transition-colors group-hover/tier:text-primary">
                  {{ tier.name }}
                  <UIcon
                    name="i-heroicons-arrow-right"
                    class="size-4 -translate-x-1 opacity-0 transition group-hover/tier:translate-x-0 group-hover/tier:opacity-100 group-focus-visible/tier:opacity-100 motion-reduce:transition-none"
                  />
                </p>
                <p class="shrink-0 font-headings text-highlighted tabular-nums">
                  <span class="text-xl font-bold sm:text-2xl">{{ association.membership.currency }} {{ formatFee(tier.fee) }}</span>
                  <span class="text-sm text-muted"> / year</span>
                </p>
              </div>
              <p class="mt-1 text-base text-toned">
                {{ tier.audience }}
              </p>
            </NuxtLink>
          </li>
        </ul>
      </div>

      <!-- Sponsorship: named sponsors only, and the empty tiers as one honest line. -->
      <div
        v-if="home.sponsors"
        class="flex flex-col gap-6 border-t border-default pt-8 sm:flex-row sm:items-center sm:justify-between"
      >
        <div
          v-for="tier in home.sponsors.tiers.filter((t) => t.sponsors.length)"
          :key="tier.name"
          class="flex flex-wrap items-center gap-x-6 gap-y-3"
        >
          <p class="text-sm text-muted">
            {{ tier.name }} sponsor
          </p>
          <component
            :is="sponsor.url ? 'a' : 'span'"
            v-for="sponsor in tier.sponsors"
            :key="sponsor.name"
            :href="sponsor.url"
            class="inline-flex text-highlighted transition-colors hover:text-primary"
          >
            <span
              v-if="sponsor.logo && sponsor.ratio"
              role="img"
              :aria-label="sponsor.name"
              :title="sponsor.name"
              class="block bg-current"
              :style="logoStyle({ logo: sponsor.logo, ratio: sponsor.ratio }, 80)"
            ></span>
            <template v-else>{{ sponsor.name }}</template>
          </component>
        </div>
        <p
          v-if="openTiers.length"
          class="text-base text-toned"
        >
          {{ openTiers.join(" and ") }} sponsorship is open.
          <!-- The enquiry opens in a modal over a blurred page; Esc or the close button cancels. -->
          <UModal
            v-model:open="sponsorOpen"
            title="Become a sponsor"
            :description="`${openTiers.join(' and ')} sponsorship is open. Tell us who you are and the board will reply.`"
            :ui="{ overlay: 'bg-slate-950/40 backdrop-blur-sm', content: 'sm:max-w-2xl' }"
            @after:leave="onSponsorClosed"
          >
            <button
              id="sponsor-trigger"
              type="button"
              class="cursor-pointer text-highlighted underline decoration-dotted underline-offset-4 transition-colors hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            >
              Become a sponsor
            </button>
            <template #body>
              <CSponsorEnquiry :tiers="openTiers" />
            </template>
          </UModal>
        </p>
      </div>

    </UPageSection>
  </UPage>
</template>
