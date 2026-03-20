<script setup lang="ts">
const { data: page } = await useAsyncData('association', () => queryCollection('association').first())

const links = computed(() => {
  if (!page.value?.hero?.links) return []
  return page.value.hero.links
})

const allMembers = computed(() => {
  if (!page.value?.members) return []
  const founding = (page.value.members.founding || []).map(name => ({ name, isFounding: true }))
  const regular = (page.value.members.regular || []).map(name => ({ name, isFounding: false }))
  return [...founding, ...regular].sort((a, b) => a.name.localeCompare(b.name))
})

const allInstitutions = computed(() => {
  if (!page.value?.institutions) return []
  const founding = (page.value.institutions.founding || []).map(name => ({ name, isFounding: true }))
  const regular = (page.value.institutions.regular || []).map(name => ({ name, isFounding: false }))
  return [...founding, ...regular].sort((a, b) => a.name.localeCompare(b.name))
})

useHead({
  script: [
    {
      innerHTML: `(function(w,d,e,u,f,l,n){w[f]=w[f]||function(){(w[f].q=w[f].q||[])
    .push(arguments);},l=d.createElement(e),l.async=1,l.src=u,
    n=d.getElementsByTagName(e)[0],n.parentNode.insertBefore(l,n);})
    (window,document,'script','https://assets.mailerlite.com/js/universal.js','ml');
    ml('account', '1476040');`
    }
  ]
})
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
      <div class="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div 
            v-for="(item, index) in page.mission.items" 
            :key="index"
            class="flex items-start gap-3"
          >
            <UIcon name="i-heroicons-check-circle" class="w-6 h-6 text-primary flex-shrink-0 mt-0.5" />
            <span class="text-gray-600 dark:text-gray-300">{{ item }}</span>
          </div>
      </div>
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
          <div v-if="group.members && group.members.length" class="mt-4">
            <h4 class="text-sm font-semibold text-gray-900 dark:text-white mb-2">Members</h4>
            <ul class="space-y-1">
              <li v-for="m in group.members" :key="m" class="text-sm text-gray-500 dark:text-gray-400 flex items-center gap-2">
                <UIcon name="i-heroicons-user" class="w-4 h-4" />
                <span>{{ m }}</span>
              </li>
            </ul>
          </div>
          <template #footer>
            <div v-if="group.topics && group.topics.length" class="flex flex-wrap gap-2 mb-4">
              <UBadge v-for="topic in group.topics" :key="topic" color="primary" variant="subtle" size="md">
                {{ topic }}
              </UBadge>
            </div>
            <div class="flex">
              <UButton
                to="#signup"
                color="gray"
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
      orientation="horizontal"
    >
      <template #body>
        <div class="flex flex-col gap-12 mt-8">
          <div v-if="page.institutions">
            <h3 class="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white mb-2">{{ page.institutions.title }}</h3>
            <p v-if="page.institutions.description" class="text-sm sm:text-base text-gray-500 dark:text-gray-400 mb-6">{{ page.institutions.description }}</p>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div v-for="inst in allInstitutions" :key="inst.name" class="flex items-center justify-between py-2 px-3 border border-gray-100 dark:border-gray-800/60 rounded-md bg-transparent">
                <span class="text-sm font-medium text-gray-700 dark:text-gray-300">{{ inst.name }}</span>
                <UBadge v-if="inst.isFounding" size="xs" color="primary" variant="subtle" class="shrink-0 ml-2" :ui="{ rounded: 'rounded-full' }">Founding</UBadge>
              </div>
            </div>
          </div>

          <div v-if="page.members">
            <h3 class="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white mb-2">{{ page.members.title }}</h3>
            <p v-if="page.members.description" class="text-sm sm:text-base text-gray-500 dark:text-gray-400 mb-6">{{ page.members.description }}</p>
            <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              <div v-for="member in allMembers" :key="member.name" class="flex items-center justify-between py-2 px-3 border border-gray-100 dark:border-gray-800/60 rounded-md bg-transparent">
                <span class="text-sm font-medium text-gray-700 dark:text-gray-300">{{ member.name }}</span>
                <UBadge v-if="member.isFounding" size="xs" color="primary" variant="subtle" class="shrink-0 ml-2" :ui="{ rounded: 'rounded-full' }">Founding</UBadge>
              </div>
            </div>
          </div>
        </div>
      </template>

      <div class="w-full max-w-md mx-auto shadow-sm bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-xl overflow-hidden self-start">
        <!-- MailerLite Form -->
        <div class="ml-embedded w-full" data-form="gSKyoN"></div>
      </div>
    </UPageSection>
  </div>
</template>
