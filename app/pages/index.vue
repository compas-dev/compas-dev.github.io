<template>
  <div>
    <UPageHero
      title="The Python Framework for AEC"
      description="Create, connect and share computational solutions for Architecture, Engineering and Construction."
      :links="[
        { label: 'Get Started', icon: 'i-heroicons-rocket-launch', to: '/docs/getting-started/installation' },
        { label: 'Explore', to: '/ecosystem', variant: 'subtle', trailingIcon: 'i-heroicons-arrow-right' },
      ]"
    />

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
      variant="solid"
      :ui="{
        root: 'bg-secondary rounded-0',
      }"
    />
  </div>
</template>

<script setup lang="ts"></script>
