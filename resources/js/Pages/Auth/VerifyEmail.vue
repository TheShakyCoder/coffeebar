<script setup>
import { computed } from 'vue';
import GuestLayout from '@/Layouts/GuestLayout.vue';
import { Head, Link, useForm } from '@inertiajs/vue3';

const props = defineProps({
    status: { type: String },
});

const form = useForm({});

const submit = () => {
    form.post(route('verification.send'));
};

const verificationLinkSent = computed(() => props.status === 'verification-link-sent');
</script>

<template>
    <GuestLayout accent="almost there —" title="Verify your email" subtitle="One last sip before we get started.">
        <Head title="Email Verification" />

        <div class="mb-6 p-4 rounded-2xl bg-coffee-cream/60 border border-coffee-caramel/20 text-sm text-coffee-mid leading-relaxed">
            Thanks for signing up. Please verify your email address by clicking the link we sent you.
            If it hasn't arrived, you can request a new one below.
        </div>

        <div v-if="verificationLinkSent"
             class="mb-6 flex items-center gap-2 rounded-2xl bg-coffee-cream/80 border border-coffee-caramel/30 px-4 py-3 text-sm text-coffee-espresso">
            <svg class="w-4 h-4 shrink-0 text-coffee-caramel" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.25">
                <path stroke-linecap="round" stroke-linejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/>
            </svg>
            A new verification link has been sent to your email address.
        </div>

        <form @submit.prevent="submit">
            <button
                type="submit"
                :disabled="form.processing"
                class="w-full py-3.5 bg-coffee-espresso text-coffee-cream font-bold rounded-full text-sm tracking-wide
                       hover:bg-coffee-caramel transition-all hover:-translate-y-0.5 shadow-warm-sm
                       focus:outline-none focus:ring-2 focus:ring-coffee-caramel/50 focus:ring-offset-2 focus:ring-offset-coffee-ivory
                       disabled:opacity-50 disabled:cursor-not-allowed disabled:translate-y-0
                       flex items-center justify-center gap-2">
                <svg v-if="form.processing" class="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24">
                    <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"/>
                    <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/>
                </svg>
                {{ form.processing ? 'Sending…' : 'Resend verification email' }}
            </button>
        </form>

        <p class="mt-7 text-center text-sm text-coffee-mid">
            <Link :href="route('logout')" method="post" as="button"
                  class="text-coffee-mid/70 hover:text-coffee-espresso font-bold transition-colors">
                Sign out
            </Link>
        </p>
    </GuestLayout>
</template>
