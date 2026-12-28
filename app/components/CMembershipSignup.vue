<script setup lang="ts">
import type { FormError, FormSubmitEvent } from "@nuxt/ui";

interface Tier {
  name: string;
  fee: number;
  audience: string;
  voting: boolean;
  code: number;
  requires_organization?: boolean;
}

const props = defineProps<{
  tiers: Tier[];
  currency: string;
  period: string;
  note?: string;
  showVoting: boolean;
  title?: string;
  description?: string;
  groups: string[];
  initialGroup?: string | null;
  initialTier?: number | null;
}>();

// Posts straight to the endpoint behind the MailerLite form "Join the COMPAS
// association" (181812072801109461). It is public and CORS-open, so the site
// stays static and no API key ships. MailerLite still runs the form's double
// opt-in, adds the subscriber to the Association members group, and counts the
// conversion. We own the markup instead of restyling their embed, which lets the
// tier cards be the tier picker and lets us write number fields as numbers.
const ENDPOINT = "https://assets.mailerlite.com/jsonp/1476040/forms/181812072801109461/subscribe";
const NO_GROUP = "none";

const state = reactive({
  tier: (props.tiers.some((t) => t.code === props.initialTier) ? props.initialTier : undefined) as number | undefined,
  email: "",
  name: "",
  last_name: "",
  company: "",
  address: "",
  address_line_2: "",
  city: "",
  state: "",
  z_i_p: "",
  country: "",
  workgroup: props.initialGroup && props.groups.includes(props.initialGroup) ? props.initialGroup : NO_GROUP,
  appears_in_directory: false,
});

// A tier link from the homepage, or a later query change, preselects the tier.
watch(
  () => props.initialTier,
  (code) => {
    if (code != null && props.tiers.some((t) => t.code === code)) state.tier = code;
  },
);

// "Join this group" on the same page changes the query without remounting us.
watch(
  () => props.initialGroup,
  (g) => {
    if (g && props.groups.includes(g)) state.workgroup = g;
  },
);

const groupItems = computed(() => [
  { label: "No preference", value: NO_GROUP },
  ...props.groups.map((g) => ({ label: g, value: g })),
]);

const selectedTier = computed(() => props.tiers.find((t) => t.code === state.tier));
const needsOrganization = computed(() => !!selectedTier.value?.requires_organization);

// Swiss grouping (1'000), done by hand: toLocaleString output differs between
// Node's ICU and the browser's, which breaks hydration.
const formatFee = (fee: number) => String(fee).replace(/\B(?=(\d{3})+(?!\d))/g, "'");

function validate(s: typeof state): FormError[] {
  const errors: FormError[] = [];
  if (s.tier === undefined) errors.push({ name: "tier", message: "Choose a membership tier." });
  if (!s.email) errors.push({ name: "email", message: "Enter your email address." });
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(s.email)) errors.push({ name: "email", message: "Enter a valid email address." });
  if (!s.name.trim()) errors.push({ name: "name", message: "Enter your first name." });
  if (!s.last_name.trim()) errors.push({ name: "last_name", message: "Enter your last name." });
  if (needsOrganization.value && !s.company.trim())
    errors.push({ name: "company", message: "Enter the organization the invoice is addressed to." });
  if (!s.address.trim()) errors.push({ name: "address", message: "Enter a billing address." });
  if (!s.city.trim()) errors.push({ name: "city", message: "Enter a city." });
  if (!s.z_i_p.trim()) errors.push({ name: "z_i_p", message: "Enter a postal code." });
  if (!s.country.trim()) errors.push({ name: "country", message: "Enter a country." });
  return errors;
}

type Status = "idle" | "sending" | "done" | "failed";
const form = useTemplateRef("form");
// Drop an error as soon as its field is valid. UForm only rechecks a field on
// blur, and never sees the tier radios: without this, the click on "Join" blurs
// the last field, its error disappears, the button moves and the click is lost.
watch(state, () => {
  const invalid = new Set(validate(state).map((e) => e.name));
  for (const { name } of form.value?.getErrors() ?? []) if (name && !invalid.has(name)) form.value?.clear(name as keyof typeof state);
});

const status = ref<Status>("idle");
const failure = ref("");

async function onSubmit(event: FormSubmitEvent<typeof state>) {
  const s = event.data;
  status.value = "sending";
  failure.value = "";

  const body = new FormData();
  const fields: Record<string, string> = {
    email: s.email.trim(),
    name: s.name.trim(),
    last_name: s.last_name.trim(),
    company: s.company.trim(),
    address: s.address.trim(),
    address_line_2: s.address_line_2.trim(),
    city: s.city.trim(),
    state: s.state.trim(),
    z_i_p: s.z_i_p.trim(),
    country: s.country.trim(),
    member_type: String(s.tier),
    appears_in_directory: s.appears_in_directory ? "1" : "0",
    workgroup: s.workgroup === NO_GROUP ? "" : s.workgroup,
  };
  for (const [key, value] of Object.entries(fields)) body.append(`fields[${key}]`, value);
  body.append("ml-submit", "1");
  body.append("anticsrf", "true");

  try {
    const res = await fetch(ENDPOINT, { method: "POST", body });
    const data = await res.json().catch(() => null);
    if (!res.ok || !data?.success) {
      const messages = data?.errors ? Object.values(data.errors).flat() : [];
      throw new Error(messages.length ? String(messages[0]) : `MailerLite answered ${res.status}.`);
    }
    status.value = "done";
  } catch (err) {
    failure.value = err instanceof Error ? err.message : String(err);
    status.value = "failed";
  }
}
</script>

<template>
  <UForm
    ref="form"
    :state="state"
    :validate="validate"
    :validate-on="['change']"
    class="space-y-12"
    @submit="onSubmit"
  >
    <UFormField
      name="tier"
      class="mx-auto max-w-[70rem]"
    >
      <fieldset :disabled="status === 'sending' || status === 'done'">
        <legend class="sr-only">Membership tier</legend>
        <div class="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <label
            v-for="tier in tiers"
            :key="tier.code"
            class="relative flex cursor-pointer flex-col rounded-lg border p-6 transition-colors has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-primary"
            :class="
              state.tier === tier.code
                ? 'border-primary ring-1 ring-primary'
                : 'border-default hover:border-accented'
            "
          >
            <input
              v-model="state.tier"
              type="radio"
              name="tier"
              :value="tier.code"
              class="sr-only"
            />
            <span
              class="absolute top-6 right-6 flex h-5 w-5 items-center justify-center rounded-full border"
              :class="state.tier === tier.code ? 'border-primary bg-primary text-white' : 'border-accented'"
              aria-hidden="true"
            >
              <UIcon
                v-if="state.tier === tier.code"
                name="i-heroicons-check-20-solid"
                class="h-3.5 w-3.5"
              />
            </span>
            <span class="text-highlighted pr-8 text-lg font-headings font-bold">{{ tier.name }}</span>
            <span class="mt-4 flex items-baseline gap-2">
              <span class="text-highlighted font-mono text-3xl font-bold"> {{ currency }}&nbsp;{{ formatFee(tier.fee) }} </span>
              <span class="text-muted text-sm">{{ period }}</span>
            </span>
            <span class="text-muted mt-4 font-light">{{ tier.audience }}</span>
            <span
              v-if="tier.voting && showVoting"
              class="text-muted mt-4 flex items-center gap-2 text-sm"
            >
              <UIcon
                name="i-heroicons-check"
                class="text-secondary h-4 w-4 shrink-0"
              />
              Voting rights at the General Assembly
            </span>
          </label>
        </div>
      </fieldset>
      <p
        v-if="note"
        class="text-muted mt-8 text-center font-light"
      >
        {{ note }}
      </p>
    </UFormField>

    <div class="mx-auto max-w-[40rem]">
      <div
        v-if="status === 'done'"
        class="border-default rounded-lg border p-6"
        role="status"
      >
        <div class="flex items-start gap-3">
          <UIcon
            name="i-heroicons-envelope"
            class="text-secondary mt-0.5 h-5 w-5 shrink-0"
          />
          <div>
            <p class="text-highlighted font-medium">Check your inbox to confirm.</p>
            <p class="text-muted mt-2 font-light">
              We sent a confirmation link to {{ state.email }}. Once you confirm, we will send an invoice for
              <span class="text-highlighted">{{ selectedTier?.name }}</span> ({{ currency }}&nbsp;{{
                selectedTier ? formatFee(selectedTier.fee) : ""
              }}
              {{ period }}).
            </p>
          </div>
        </div>
      </div>

      <template v-else>
        <div
          v-if="title || description"
          class="mb-8"
        >
          <h3
            v-if="title"
            class="text-secondary text-subhead"
          >
            {{ title }}
          </h3>
          <p
            v-if="description"
            class="text-muted mt-1 font-light"
          >
            {{ description }}
          </p>
        </div>

        <div class="space-y-5">
          <div
            class="border-default flex items-center justify-between gap-3 rounded-lg border px-4 py-3"
            aria-live="polite"
          >
            <span
              v-if="selectedTier"
              class="text-muted"
            >
              Tier: <span class="text-highlighted font-medium">{{ selectedTier.name }}</span> · {{ currency }}&nbsp;{{
                formatFee(selectedTier.fee)
              }}
              {{ period }}
            </span>
            <span
              v-else
              class="text-muted"
              >No tier chosen yet. Pick one above.</span
            >
            <UButton
              v-if="selectedTier"
              to="#signup"
              color="neutral"
              variant="link"
              size="sm"
              label="Change"
            />
          </div>

          <UFormField
            label="Email"
            name="email"
            required
          >
            <UInput
              v-model="state.email"
              type="email"
              autocomplete="email"
              class="w-full"
            />
          </UFormField>

          <div class="grid gap-5 sm:grid-cols-2">
            <UFormField
              label="First name"
              name="name"
              required
            >
              <UInput
                v-model="state.name"
                autocomplete="given-name"
                class="w-full"
              />
            </UFormField>
            <UFormField
              label="Last name"
              name="last_name"
              required
            >
              <UInput
                v-model="state.last_name"
                autocomplete="family-name"
                class="w-full"
              />
            </UFormField>
          </div>

          <UFormField
            label="Organization"
            name="company"
            :required="needsOrganization"
            :hint="needsOrganization ? undefined : 'Optional'"
            :help="needsOrganization ? 'The invoice is addressed to this organization.' : undefined"
          >
            <UInput
              v-model="state.company"
              autocomplete="organization"
              class="w-full"
            />
          </UFormField>

          <fieldset class="space-y-5">
            <legend class="text-highlighted mb-3 font-medium">Billing address</legend>
            <UFormField
              label="Address"
              name="address"
              required
            >
              <UInput
                v-model="state.address"
                autocomplete="address-line1"
                class="w-full"
              />
            </UFormField>
            <UFormField
              label="Address line 2"
              name="address_line_2"
              hint="Optional"
            >
              <UInput
                v-model="state.address_line_2"
                autocomplete="address-line2"
                class="w-full"
              />
            </UFormField>
            <div class="grid gap-5 sm:grid-cols-[1fr_10rem]">
              <UFormField
                label="City"
                name="city"
                required
              >
                <UInput
                  v-model="state.city"
                  autocomplete="address-level2"
                  class="w-full"
                />
              </UFormField>
              <UFormField
                label="Postal code"
                name="z_i_p"
                required
              >
                <UInput
                  v-model="state.z_i_p"
                  autocomplete="postal-code"
                  class="w-full"
                />
              </UFormField>
            </div>
            <div class="grid gap-5 sm:grid-cols-2">
              <UFormField
                label="State / region"
                name="state"
                hint="Optional"
              >
                <UInput
                  v-model="state.state"
                  autocomplete="address-level1"
                  class="w-full"
                />
              </UFormField>
              <UFormField
                label="Country"
                name="country"
                required
              >
                <UInput
                  v-model="state.country"
                  autocomplete="country-name"
                  class="w-full"
                />
              </UFormField>
            </div>
          </fieldset>

          <UFormField
            label="Working group"
            name="workgroup"
            hint="Optional"
            help="We will connect you with the group's members."
          >
            <USelect
              v-model="state.workgroup"
              :items="groupItems"
              class="w-full"
            />
          </UFormField>

          <UFormField name="appears_in_directory">
            <UCheckbox
              v-model="state.appears_in_directory"
              label="List my name in the public member directory on this page"
            />
          </UFormField>

          <UAlert
            v-if="status === 'failed'"
            color="error"
            variant="subtle"
            icon="i-heroicons-exclamation-triangle"
            title="The signup did not go through."
          >
            <template #description>
              {{ failure }} Try again, or write to
              <ULink
                class="text-primary"
                to="mailto:info@compas.dev"
                >info@compas.dev</ULink
              >
              and we will sign you up.
            </template>
          </UAlert>

          <UButton
            type="submit"
            size="lg"
            :loading="status === 'sending'"
            label="Join the Association"
          />
          <p class="text-muted text-sm font-light">
            We use MailerLite to handle membership. You will get one email to confirm your address.
          </p>
        </div>
      </template>
    </div>
  </UForm>
</template>
