<script setup>
import GuestLayout from '@/Layouts/GuestLayout.vue';
import InputError from '@/Components/InputError.vue';
import { Head, useForm } from '@inertiajs/vue3';

const form = useForm({
    password: '',
});

const submit = () => {
    form.post(route('password.confirm'), {
        onFinish: () => form.reset(),
    });
};
</script>

<template>
    <GuestLayout accent="just checking —" title="Confirm your password" subtitle="A quiet bit of housekeeping before we let you through.">
        <Head title="Confirm Password" />

        <form @submit.prevent="submit" class="space-y-5">
            <div>
                <label for="password" class="block text-xs font-bold text-coffee-mid mb-1.5">Password</label>
                <input
                    id="password"
                    v-model="form.password"
                    type="password"
                    required
                    autofocus
                    autocomplete="current-password"
                    placeholder="••••••••"
                    class="w-full px-4 py-3 text-sm border rounded-2xl transition
                           focus:outline-none focus:ring-2 focus:ring-coffee-caramel/50 focus:border-coffee-caramel/40
                           placeholder-coffee-mid/35 text-coffee-espresso"
                    :class="form.errors.password ? 'border-rose-400 bg-rose-50' : 'border-coffee-caramel/20 bg-coffee-ivory'"
                />
                <InputError class="mt-1.5" :message="form.errors.password" />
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
                {{ form.processing ? 'Confirming…' : 'Confirm' }}
            </button>
        </form>
    </GuestLayout>
</template>
