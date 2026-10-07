<script setup lang="ts">
// Posts to the public endpoint behind the MailerLite form "Subscribe to the
// newsletter" (153208783338735128), the same way CMembershipSignup does for
// membership: CORS-open, so the site stays static and no API key ships. The form
// has no double opt-in, so a success here means the address is subscribed.
// It only accepts submissions while the form is switched on in MailerLite.
const ENDPOINT = "https://assets.mailerlite.com/jsonp/1476040/forms/153208783338735128/subscribe";

type Status = "idle" | "sending" | "done" | "failed";
const status = ref<Status>("idle");
const email = ref("");
const message = ref("");

const inputId = useId();
const messageId = useId();

async function onSubmit() {
  const value = email.value.trim();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
    status.value = "failed";
    message.value = "Enter a valid email address.";
    return;
  }

  status.value = "sending";
  message.value = "";
  const body = new FormData();
  body.append("fields[email]", value);
  body.append("ml-submit", "1");
  body.append("anticsrf", "true");

  try {
    const res = await fetch(ENDPOINT, { method: "POST", body });
    const data = await res.json().catch(() => null);
    if (!res.ok || !data?.success) throw new Error();
    status.value = "done";
    message.value = "Subscribed. The next newsletter will reach you.";
    email.value = "";
  } catch {
    // Keep the address so a retry is one click.
    status.value = "failed";
    message.value = "That didn't go through. Please try again in a moment.";
  }
}
</script>

<template>
  <form
    novalidate
    class="flex flex-col gap-2"
    @submit.prevent="onSubmit"
  >
    <label
      :for="inputId"
      class="text-sm font-semibold text-secondary"
    >Subscribe to our newsletter</label>
    <div class="flex gap-2">
      <UInput
        :id="inputId"
        v-model="email"
        type="email"
        autocomplete="email"
        placeholder="you@example.com"
        icon="i-heroicons-envelope"
        class="w-full"
        :aria-invalid="status === 'failed' || undefined"
        :aria-describedby="message ? messageId : undefined"
        :disabled="status === 'sending'"
      />
      <UButton
        type="submit"
        label="Subscribe"
        color="neutral"
        variant="solid"
        size="sm"
        :loading="status === 'sending'"
      />
    </div>
    <p
      :id="messageId"
      role="status"
      class="min-h-5 text-sm"
      :class="status === 'failed' ? 'text-error' : 'text-toned'"
    >
      {{ message }}
    </p>
  </form>
</template>
