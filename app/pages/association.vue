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

// "Join this group" links carry the group name through to the signup form, which
// preselects it. Only names that match a real group get through, so the query
// string never reaches the page as free text.
const route = useRoute();
const groupNames = computed(() => (page.value?.working_groups?.groups || []).map((g) => g.name));
const selectedGroup = computed(() => {
  const g = route.query.group;
  return typeof g === "string" && groupNames.value.includes(g) ? g : null;
});

const signupHref = (groupName: string) => ({ query: { group: groupName }, hash: "#signup" });

// Same reasoning as the Founding badge: a per-tier "voting rights" line only says
// something while it distinguishes tiers. When every tier carries it, it belongs in
// the note under the table, said once.
const votingDistinguishes = computed(() => {
  const tiers = page.value?.membership?.tiers || [];
  return tiers.some((t) => t.voting) && tiers.some((t) => !t.voting);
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
            name="i-heroicons-check"
            class="w-6 h-6 text-secondary mt-0.5"
          />
          <span class="text-toned">{{ item }}</span>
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
          <div class="w-32 h-32 mb-4 overflow-hidden rounded-lg bg-elevated shrink-0">
            <NuxtPicture
              v-if="member.image"
              :src="member.image"
              width="128"
              height="128"
              fit="cover"
              densities="x1 x2"
              :img-attrs="{ alt: member.name, class: 'w-full h-full object-cover' }"
            />
          </div>
          <div class="font-medium text-highlighted">{{ member.name }}</div>
          <div class="text-sm text-muted">{{ member.role }}</div>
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
            <h4 class="text-sm font-semibold text-highlighted mb-2">Members</h4>
            <ul class="space-y-1">
              <li
                v-for="m in group.members"
                :key="m"
                class="text-sm text-muted flex items-center gap-2"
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
              <h3 class="text-secondary text-subhead">{{ page.institutions.title }}</h3>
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
              <h3 class="text-secondary text-subhead">{{ page.members.title }}</h3>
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
      id="signup"
      class="scroll-mt-16"
      :title="page.membership.title"
      :description="page.membership.description"
    >
      <template #body>
        <CMembershipSignup
          :tiers="page.membership.tiers"
          :currency="page.membership.currency"
          :period="page.membership.period"
          :note="page.membership.note"
          :show-voting="votingDistinguishes"
          :title="page.signup?.title"
          :description="page.signup?.description"
          :groups="groupNames"
          :initial-group="selectedGroup"
        />
        <noscript>
          <p class="text-muted mx-auto mt-8 max-w-[40rem] text-sm">
            The membership form needs JavaScript. Write to
            <a
              class="text-primary"
              href="mailto:info@compas.dev"
              >info@compas.dev</a
            >
            with your tier and billing address and we will sign you up.
          </p>
        </noscript>
      </template>
    </UPageSection>
  </div>
</template>
