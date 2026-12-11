<script setup lang="ts">
import type { TabsItem } from "@nuxt/ui";

const route = useRoute();
const router = useRouter();
const environment = useState<string>("environment", () => "python");

const availableEnvironments: TabsItem[] = [
  {
    label: "Python",
    value: "python",
    icon: "i-heroicons-code-bracket-square",
  },
  {
    label: "Rhino",
    value: "rhino",
    icon: "i-heroicons-cube",
  },
  {
    label: "Grasshopper",
    value: "grasshopper",
    icon: "i-heroicons-cube",
  },
  {
    label: "Blender",
    value: "blender",
    icon: "i-heroicons-cube",
  },
  {
    label: "Browser",
    value: "browser",
    icon: "i-heroicons-globe-alt",
  },
];

// `?env=` makes a tool's page linkable; unknown values are ignored so they never reach the shadow path.
if (availableEnvironments.some((item) => item.value === route.query.env)) {
  environment.value = route.query.env as string;
}

const selectedEnvironment = computed({
  get: () => {
    return environment.value;
  },
  set: (val: string) => {
    environment.value = val;
    router.replace({ query: val === "python" ? {} : { env: val } });
  },
});

// Sidebar links drop the query; restore it so the URL always matches the selected tab.
onMounted(() => {
  selectedEnvironment.value = environment.value;
});

// Page Content

// Static hosting serves pages as directories and redirects to a trailing slash; without
// trimming it the shadow path gets a double slash and every tab shows the Python page.
const pagePath = computed(() => route.path.replace(/\/+$/, "") || "/");

const shadowPath = computed(() => {
  const env = selectedEnvironment.value;
  return env ? `/shadow${pagePath.value}/${env}` : pagePath.value;
});

const contentKey = computed(() => {
  return `${pagePath.value}-${selectedEnvironment.value}`;
});

const { data: basePage } = await useAsyncData(
  () => route.path,
  () => queryCollection("docs").path(route.path).first(),
);

// Without this a hand-typed docs path that drifted from the content tree renders a blank shell with HTTP 200.
if (!basePage.value) {
  throw createError({ statusCode: 404, statusMessage: "Page not found", fatal: true });
}

const { data: shadowPage } = await useAsyncData(
  () => contentKey.value,
  () => queryCollection("shadow").path(shadowPath.value).first(),
  { watch: [shadowPath] },
);

const resolvedPage = computed(() => shadowPage.value ?? basePage.value);

// Content Navigation

const { data: surround } = await useAsyncData(`${route.path}-surround`, () => {
  return queryCollectionItemSurroundings("docs", route.path);
});

const { data: navigationRoot } = await useAsyncData("docs-navigation", () => {
  return queryCollectionNavigation("docs");
});

// The API reference is built by the compas repository and served beside the site, outside
// the docs collection, so the sidebar links it here: one click from every docs page.
const referenceGroup = {
  title: "Reference",
  path: "/docs/reference",
  icon: "i-heroicons-code-bracket",
  children: [
    { title: "API Reference", path: "https://compas.dev/compas/latest/reference/", target: "_blank" },
    { title: "Package docs", path: "/packages" },
  ],
};

const navigation = computed(() => {
  const root = navigationRoot.value?.[0];
  // The projects gallery lives outside the docs collection, so it is linked into Cite & Credit here.
  return (root?.children || []).flatMap((group) =>
    group.path === "/docs/cite"
      ? [referenceGroup, { ...group, children: [...(group.children || []), { title: "Made with COMPAS", path: "/projects" }] }]
      : [group],
  );
});

usePageSeo(
  () => resolvedPage.value?.title,
  () => resolvedPage.value?.description,
);
</script>

<template>
  <UContainer>
    <UTabs
      v-model="selectedEnvironment"
      :items="availableEnvironments"
      :content="false"
      size="md"
      class="w-full max-w-xl mt-2"
      :ui="{ list: 'overflow-x-auto', trigger: 'shrink-0' }"
    />
  </UContainer>

  <USeparator class="mt-2" />

  <UContainer>
    <UPage>
      <template #left>
        <UPageAside>
          <UContentNavigation
            :navigation="navigation"
            type="multiple"
            :collapsible="false"
          />
        </UPageAside>
      </template>

      <UPageHeader
        :title="resolvedPage?.title"
        :description="resolvedPage?.description"
        :headline="resolvedPage?.headline"
      >
        <!-- <template #headline>
          <div class="flex items-center gap-2 text-sm text-muted">
            <UBreadcrumb :items="breadcrumb" />
          </div>
        </template> -->
      </UPageHeader>

      <UPageBody>
        <ContentRenderer
          v-if="resolvedPage"
          :value="resolvedPage"
          :key="contentKey"
        />
      </UPageBody>

      <USeparator class="mb-12" />

      <UContentSurround :surround="surround" />

      <template #right>
        <UContentToc :links="resolvedPage?.body?.toc?.links">
          <template #bottom>
            <UPageLinks
              title="Community"
              :links="[
                { label: 'Github', to: 'https://github.com/compas-dev', icon: 'i-simple-icons-github' },
                { label: 'Join the discussion', to: 'https://forum.compas-framework.org/', icon: 'i-heroicons-chat-bubble-left-right' },
              ]"
            />
          </template>
        </UContentToc>
      </template>
    </UPage>
  </UContainer>
</template>
