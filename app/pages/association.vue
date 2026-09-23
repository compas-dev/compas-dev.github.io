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

// The "Founding" badge only earns its place while it distinguishes some rows from
// others. When every member is founding, the badge is decoration on 100% of the
// list — see the One Signal Rule in DESIGN.md — so we drop it and say it once in
// the section description instead.
const membersAllFounding = computed(
  () => allMembers.value.length > 0 && allMembers.value.every((m) => m.isFounding),
);
const institutionsAllFounding = computed(
  () => allInstitutions.value.length > 0 && allInstitutions.value.every((i) => i.isFounding),
);

// Carries the working group a visitor picked through to the signup, so the form
// can acknowledge it rather than dropping the choice at the anchor.
const route = useRoute();
const selectedGroup = computed(() => {
  const g = route.query.group;
  return typeof g === "string" && g.length ? g : null;
});

const signupHref = (groupName: string) => `?group=${encodeURIComponent(groupName)}#signup`;

// Same reasoning as the Founding badge: a per-tier "voting rights" line only says
// something while it distinguishes tiers. When every tier carries it, it belongs in
// the note under the table, said once.
const votingDistinguishes = computed(() => {
  const tiers = page.value?.membership?.tiers || [];
  return tiers.some((t) => t.voting) && tiers.some((t) => !t.voting);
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
          <span class="text-slate-600 dark:text-slate-300">{{ item }}</span>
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
          <div class="w-32 h-32 mb-4 overflow-hidden rounded-lg bg-slate-100 dark:bg-slate-800 shrink-0">
            <NuxtImg
              v-if="member.image"
              :src="member.image"
              class="w-full h-full object-cover"
              :alt="member.name"
            />
          </div>
          <div class="font-medium text-slate-900 dark:text-white">{{ member.name }}</div>
          <div class="text-sm text-slate-500 dark:text-slate-400">{{ member.role }}</div>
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
            <h4 class="text-sm font-semibold text-slate-900 dark:text-white mb-2">Members</h4>
            <ul class="space-y-1">
              <li
                v-for="m in group.members"
                :key="m"
                class="text-sm text-slate-500 dark:text-slate-400 flex items-center gap-2"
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
                :to="signupHref(group.name)"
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

    <USeparator />

    <UPageSection
      v-if="page.roster"
      :title="page.roster.title"
      :description="page.roster.description"
    >
      <template #body>
        <div class="space-y-12">
          <div v-if="page.institutions">
            <div class="mb-6">
              <div class="text-highlighted text-xl font-semibold">{{ page.institutions.title }}</div>
              <p
                v-if="page.institutions.description"
                class="text-muted mt-1 font-light"
              >
                {{ page.institutions.description }}
                <template v-if="institutionsAllFounding">All are founding members.</template>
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
                  v-if="inst.isFounding && !institutionsAllFounding"
                  size="xs"
                  color="primary"
                  variant="subtle"
                  class="shrink-0"
                  >Founding</UBadge
                >
              </div>
            </UPageList>
          </div>

          <div v-if="page.members">
            <div class="mb-6">
              <div class="text-highlighted text-xl font-semibold">{{ page.members.title }}</div>
              <p
                v-if="page.members.description"
                class="text-muted mt-1 font-light"
              >
                {{ page.members.description }}
                <template v-if="membersAllFounding">All are founding members.</template>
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
                    v-if="member.isFounding && !membersAllFounding"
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

    <USeparator />

    <UPageSection
      v-if="page.membership"
      :title="page.membership.title"
      :description="page.membership.description"
    >
      <div class="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 max-w-[70rem] mx-auto">
        <div
          v-for="tier in page.membership.tiers"
          :key="tier.name"
          class="flex flex-col rounded-lg border p-6"
          :class="tier.featured ? 'border-primary' : 'border-default'"
        >
          <div class="text-highlighted text-base font-semibold">{{ tier.name }}</div>
          <div class="mt-4 flex items-baseline gap-2">
            <span class="font-mono text-3xl font-bold text-highlighted">
              {{ page.membership.currency }}&nbsp;{{ tier.fee }}
            </span>
            <span class="text-muted text-sm">{{ page.membership.period }}</span>
          </div>
          <p class="text-muted mt-4 text-sm font-light">{{ tier.audience }}</p>
          <div
            v-if="tier.voting && votingDistinguishes"
            class="text-muted mt-4 flex items-center gap-2 text-sm"
          >
            <UIcon
              name="i-heroicons-check-circle"
              class="text-primary h-4 w-4 shrink-0"
            />
            <span>Voting rights at the General Assembly</span>
          </div>
        </div>
      </div>
      <p
        v-if="page.membership.note"
        class="text-muted mt-8 text-center text-sm font-light"
      >
        {{ page.membership.note }}
      </p>
    </UPageSection>

    <USeparator />

    <UPageSection
      id="signup"
      class="scroll-mt-16"
      :title="page.signup?.title || 'Join Us'"
      :description="page.signup?.description"
    >
      <template #body>
        <div class="mx-auto max-w-[40rem]">
          <div
            v-if="selectedGroup"
            class="border-default mb-6 flex items-start gap-3 rounded-lg border p-4"
          >
            <UIcon
              name="i-heroicons-user-group"
              class="text-primary mt-0.5 h-5 w-5 shrink-0"
            />
            <p class="text-sm">
              You picked the <span class="font-semibold">{{ selectedGroup }}</span> working group.
              Add it to the working group field below and we will connect you.
            </p>
          </div>

          <!-- MailerLite embedded form "Join the COMPAS association" (slug gSKyoN).
               Rendered by the universal.js loader registered in useHead above. It
               writes to the Association members group and runs double opt-in. -->
          <div
            class="ml-embedded"
            data-form="gSKyoN"
          />

          <noscript>
            <p class="text-muted text-sm">
              The membership form needs JavaScript. Write to
              <ULink
                class="text-primary"
                to="mailto:info@compas.dev"
                >info@compas.dev</ULink
              >
              and we will sign you up.
            </p>
          </noscript>
        </div>
      </template>
    </UPageSection>
  </div>
</template>
