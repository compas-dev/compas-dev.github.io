<script setup lang="ts">
// Sponsorship enquiry. Posts to the public endpoint behind the MailerLite form
// "Sponsor enquiry (website)" (203242371593274944), which adds the sender to the
// "Sponsor enquiries" group, the same way CMembershipSignup does: CORS-open, so the
// site stays static and no API key ships. `sponsor_tier` and `message` are custom
// fields created for this form.
const ENDPOINT = "https://assets.mailerlite.com/jsonp/1476040/forms/203242371593274944/subscribe";
const NOT_SURE = "Not sure yet";

const props = defineProps<{ tiers: string[] }>();

const tierItems = computed(() => [...props.tiers, NOT_SURE]);
const state = reactive({ name: "", company: "", email: "", tier: NOT_SURE, message: "" });

type Status = "idle" | "sending" | "done" | "failed";
const status = ref<Status>("idle");
const failure = ref("");

function validate(s: typeof state) {
  const errors: { name: string; message: string }[] = [];
  if (!s.name.trim()) errors.push({ name: "name", message: "Tell us who to reply to." });
  if (!s.company.trim()) errors.push({ name: "company", message: "Name the organisation that would sponsor." });
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(s.email.trim())) errors.push({ name: "email", message: "Enter a valid email address." });
  return errors;
}

async function onSubmit() {
  status.value = "sending";
  failure.value = "";
  const body = new FormData();
  const fields: Record<string, string> = {
    email: state.email.trim(),
    name: state.name.trim(),
    company: state.company.trim(),
    sponsor_tier: state.tier,
    message: state.message.trim(),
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
  <div
    v-if="status === 'done'"
    role="status"
    class="text-base text-toned"
  >
    <p class="font-medium text-highlighted">
      Thank you. Your enquiry reached the Association.
    </p>
    <p class="mt-1">
      Check your inbox for one email to confirm your address; the board will reply from there.
    </p>
  </div>

  <UForm
    v-else
    :state="state"
    :validate="validate"
    :validate-on="['change']"
    class="grid gap-5 sm:grid-cols-2"
    @submit="onSubmit"
  >
    <UFormField
      label="Name"
      name="name"
      required
    >
      <UInput
        v-model="state.name"
        autocomplete="name"
        autofocus
        class="w-full"
      />
    </UFormField>
    <UFormField
      label="Organisation"
      name="company"
      required
    >
      <UInput
        v-model="state.company"
        autocomplete="organization"
        class="w-full"
      />
    </UFormField>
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
    <UFormField
      label="Sponsorship tier"
      name="tier"
    >
      <USelect
        v-model="state.tier"
        :items="tierItems"
        class="w-full"
      />
    </UFormField>
    <UFormField
      label="Message"
      name="message"
      hint="Optional"
      class="sm:col-span-2"
    >
      <UTextarea
        v-model="state.message"
        :rows="3"
        autoresize
        placeholder="What would you like to support, and any questions for the board."
        class="w-full"
      />
    </UFormField>

    <UAlert
      v-if="status === 'failed'"
      color="error"
      variant="subtle"
      icon="i-heroicons-exclamation-triangle"
      title="The enquiry did not go through."
      class="sm:col-span-2"
    >
      <template #description>
        {{ failure }} Try again, or write to
        <ULink
          class="text-primary"
          to="mailto:info@compas.dev"
        >info@compas.dev</ULink>.
      </template>
    </UAlert>

    <div class="flex flex-wrap items-center gap-4 sm:col-span-2">
      <UButton
        type="submit"
        :loading="status === 'sending'"
        label="Send enquiry"
      />
      <p class="text-sm font-light text-muted">
        Sent through MailerLite. We only use it to reply about sponsorship.
      </p>
    </div>
  </UForm>
</template>
