<script setup>
import GuestLayout from '@/Layouts/GuestLayout.vue';
import InputError from '@/Components/InputError.vue';
import { Head, useForm } from '@inertiajs/vue3';

const props = defineProps({
    email: { type: String, required: true },
    token: { type: String, required: true },
});

const form = useForm({
    token: props.token,
    email: props.email,
    password: '',
    password_confirmation: '',
});

const submit = () => {
    form.post(route('password.store'), {
        onFinish: () => form.reset('password', 'password_confirmation'),
    });
};
</script>

<template>
    <GuestLayout accent="fresh start —" title="Choose a new password" subtitle="Pick something memorable. We'll keep it safely tucked away.">
        <Head title="Reset Password" />

        <form @submit.prevent="submit" class="space-y-5">
            <div>
                <label for="email" class="block text-xs font-bold text-coffee-mid mb-1.5">Email address</label>
                <input
                    id="email"
                    v-model="form.email"
                    type="email"
                    required
                    autocomplete="username"
                    class="w-full px-4 py-3 text-sm border rounded-2xl transition
                           focus:outline-none focus:ring-2 focus:ring-coffee-caramel/50 focus:border-coffee-caramel/40
                           text-coffee-espresso"
                    :class="form.errors.email ? 'border-rose-400 bg-rose-50' : 'border-coffee-caramel/20 bg-coffee-ivory'"
                />
                <InputError class="mt-1.5" :message="form.errors.email" />
            </div>

            <div>
                <label for="password" class="block text-xs font-bold text-coffee-mid mb-1.5">New password</label>
                <input
                    id="password"
                    v-model="form.password"
                    type="password"
                    required
                    autocomplete="new-password"
                    placeholder="••••••••"
                    class="w-full px-4 py-3 text-sm border rounded-2xl transition
                           focus:outline-none focus:ring-2 focus:ring-coffee-caramel/50 focus:border-coffee-caramel/40
                           placeholder-coffee-mid/35 text-coffee-espresso"
                    :class="form.errors.password ? 'border-rose-400 bg-rose-50' : 'border-coffee-caramel/20 bg-coffee-ivory'"
                />
                <InputError class="mt-1.5" :message="form.errors.password" />
            </div>

            <div>
                <label for="password_confirmation" class="block text-xs font-bold text-coffee-mid mb-1.5">Confirm new password</label>
                <input
                    id="password_confirmation"
                    v-model="form.password_confirmation"
                    type="password"
                    required
                    autocomplete="new-password"
                    placeholder="••••••••"
                    class="w-full px-4 py-3 text-sm border rounded-2xl transition
                           focus:outline-none focus:ring-2 focus:ring-coffee-caramel/50 focus:border-coffee-caramel/40
                           placeholder-coffee-mid/35 text-coffee-espresso"
                    :class="form.errors.password_confirmation ? 'border-rose-400 bg-rose-50' : 'border-coffee-caramel/20 bg-coffee-ivory'"
                />
                <InputError class="mt-1.5" :message="form.errors.password_confirmation" />
            </div>

            <button
                type="submit"
                :disabled="form.processing"
                class="w-full py-3.5 bg-coffee-espresso text-coffee-cream font-bold rounded-full text-sm tracking-wide
                       hover:bg-coffee-caramel transition-all hover:-translate-y-0.5 shadow-warm-sm
                       focus:outline-none focus:ring-2 focus:ring-coffee-caramel/50 focus:ring-offset-2 focus:ring-offset-coffee-ivory
                       disabled:opacity-50 disabled:cursor-not-allowed disabled:translate-y-0
                       flex items-center justify-center gap-2 mt-2">
                <svg v-if="form.processing" class="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24">
                    <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"/>
                    <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/>
                </svg>
                {{ form.processing ? 'Saving…' : 'Set new password' }}
            </button>
        </form>
    </GuestLayout>
</template>
