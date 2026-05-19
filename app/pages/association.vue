<script setup lang="ts">
const { data: page } = await useAsyncData("association", () => queryCollection("association").first());

const links = computed(() => {
  if (!page.value?.hero?.links) return [];
  return page.value.hero.links;
});

const allMembers = computed(() => {
  if (!page.value?.members) return [];
  const founding = (page.value.members.founding || []).map((name) => ({ name, isFounding: true }));
  const regular = (page.value.members.regular || []).map((name) => ({ name, isFounding: false }));
  return [...founding, ...regular].sort((a, b) => a.name.localeCompare(b.name));
});

const allInstitutions = computed(() => {
  if (!page.value?.institutions) return [];
  const founding = (page.value.institutions.founding || []).map((name) => ({ name, isFounding: true }));
  const regular = (page.value.institutions.regular || []).map((name) => ({ name, isFounding: false }));
  return [...founding, ...regular].sort((a, b) => a.name.localeCompare(b.name));
});

useHead({
  script: [
    {
      innerHTML: `(function(w,d,e,u,f,l,n){w[f]=w[f]||function(){(w[f].q=w[f].q||[])
    .push(arguments);},l=d.createElement(e),l.async=1,l.src=u,
    n=d.getElementsByTagName(e)[0],n.parentNode.insertBefore(l,n);})
    (window,document,'script','https://assets.mailerlite.com/js/universal.js','ml');
    ml('account', '1476040');`,
    },
  ],
});
</script>

<template>
  <div v-if="page">
    <UPageHero
      :title="page.title"
      :description="page.description"
      :headline="page.headline"
      :links="links"
    />

    <UPageSection
      v-if="page.about"
      :title="page.about.title"
    >
      <template #description>
        <span v-html="page.about.description" />
      </template>
    </UPageSection>

    <UPageSection
      v-if="page.mission"
      :title="page.mission.title"
    >
      <UPageList class="max-w-[55rem] mx-auto">
        <div
          v-for="(item, index) in page.mission.items"
          :key="index"
          class="grid grid-cols-[1.5rem_1fr] gap-3 py-3"
        >
          <UIcon
            name="i-heroicons-check-circle"
            class="w-6 h-6 text-primary mt-0.5"
          />
          <span class="text-gray-600 dark:text-gray-300">{{ item }}</span>
        </div>
      </UPageList>
    </UPageSection>

    <UPageSection
      v-if="page.board"
      :title="page.board.title"
      :description="page.board.description"
    >
      <div class="flex flex-wrap justify-center gap-8">
        <div
          v-for="(member, index) in page.board.members"
          :key="index"
          class="flex flex-col items-center text-center w-32 sm:w-40"
        >
          <div class="w-32 h-32 mb-4 overflow-hidden rounded-full bg-gray-100 dark:bg-gray-800 shrink-0 shadow-sm">
            <NuxtImg
              v-if="member.image"
              :src="member.image"
              class="w-full h-full object-cover"
              :alt="member.name"
            />
          </div>
          <div class="font-medium text-gray-900 dark:text-white">{{ member.name }}</div>
          <div class="text-sm text-gray-500 dark:text-gray-400">{{ member.role }}</div>
        </div>
      </div>
    </UPageSection>

    <UPageSection
      v-if="page.working_groups"
      :title="page.working_groups.title"
      :description="page.working_groups.description"
    >
      <UPageGrid>
        <UPageCard
          v-for="(group, index) in page.working_groups.groups"
          :key="index"
          :title="group.name"
          :description="group.description"
        >
          <div
            v-if="group.members && group.members.length"
            class="mt-4"
          >
            <h4 class="text-sm font-semibold text-gray-900 dark:text-white mb-2">Members</h4>
            <ul class="space-y-1">
              <li
                v-for="m in group.members"
                :key="m"
                class="text-sm text-gray-500 dark:text-gray-400 flex items-center gap-2"
              >
                <UIcon
                  name="i-heroicons-user"
                  class="w-4 h-4"
                />
                <span>{{ m }}</span>
              </li>
            </ul>
          </div>
          <template #footer>
            <div
              v-if="group.topics && group.topics.length"
              class="flex flex-wrap gap-2 mb-4"
            >
              <UBadge
                v-for="topic in group.topics"
                :key="topic"
                color="primary"
                variant="subtle"
                size="md"
              >
                {{ topic }}
              </UBadge>
            </div>
            <div class="flex">
              <UButton
                to="#signup"
                color="neutral"
                variant="ghost"
                size="sm"
                label="Join this group"
                icon="i-heroicons-arrow-right"
                trailing
              />
            </div>
          </template>
        </UPageCard>
      </UPageGrid>
    </UPageSection>

    <UPageSection
      id="signup"
      class="scroll-mt-16"
      :title="page.signup?.title || 'Join Us'"
      :description="page.signup?.description"
    >
      <template #body>
        <div class="space-y-12">
          <!-- <UPageCard
            v-if="page.institutions"
            :title="page.institutions.title"
            :description="page.institutions.description"
          > -->
          <div v-if="page.institutions">
            <div class="mb-6">
              <h3 class="text-highlighted text-xl font-semibold">{{ page.institutions.title }}</h3>
              <p
                v-if="page.institutions.description"
                class="text-muted mt-1"
              >
                {{ page.institutions.description }}
              </p>
            </div>
            <UPageList>
              <div
                v-for="inst in allInstitutions"
                :key="inst.name"
                class="flex items-center justify-between gap-3 py-3"
              >
                <span>{{ inst.name }}</span>
                <UBadge
                  v-if="inst.isFounding"
                  size="xs"
                  color="primary"
                  variant="subtle"
                  class="shrink-0"
                  >Founding</UBadge
                >
              </div>
            </UPageList>
          </div>
          <!-- </UPageCard> -->

          <div v-if="page.members">
            <div class="mb-6">
              <h3 class="text-highlighted text-xl font-semibold">{{ page.members.title }}</h3>
              <p
                v-if="page.members.description"
                class="text-muted mt-1"
              >
                {{ page.members.description }}
              </p>
            </div>

            <div class="grid gap-x-8 sm:grid-cols-2 lg:grid-cols-3">
              <div
                v-for="member in allMembers"
                :key="member.name"
                class="border-b border-default py-2"
              >
                <div class="flex items-center justify-between gap-3">
                  <span class="truncate">{{ member.name }}</span>
                  <UBadge
                    v-if="member.isFounding"
                    size="xs"
                    color="primary"
                    variant="subtle"
                    class="shrink-0"
                  >
                    Founding
                  </UBadge>
                </div>
              </div>
            </div>
          </div>
        </div>
      </template>
    </UPageSection>
  </div>
</template>
