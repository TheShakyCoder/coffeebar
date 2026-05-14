<script setup>
import Checkbox from '@/Components/Checkbox.vue';
import GuestLayout from '@/Layouts/GuestLayout.vue';
import InputError from '@/Components/InputError.vue';
import { Head, Link, useForm } from '@inertiajs/vue3';

defineProps({
    canResetPassword: { type: Boolean },
    status: { type: String },
});

const form = useForm({
    email: '',
    password: '',
    remember: false,
});

const submit = () => {
    form.post(route('login'), {
        onFinish: () => form.reset('password'),
    });
};
</script>

<template>
    <GuestLayout accent="welcome back —" title="Sign in" subtitle="Pop the kettle on and pick up where you left off.">
        <Head title="Login" />

        <!-- Status message (e.g. after password reset) -->
        <div v-if="status"
             class="mb-6 flex items-center gap-2 rounded-2xl bg-coffee-cream/70 border border-coffee-caramel/25 px-4 py-3 text-sm text-coffee-espresso">
            <svg class="w-4 h-4 shrink-0 text-coffee-caramel" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.25">
                <path stroke-linecap="round" stroke-linejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/>
            </svg>
            {{ status }}
        </div>

        <form @submit.prevent="submit" class="space-y-5">

            <!-- Email -->
            <div>
                <label for="email" class="block text-xs font-bold text-coffee-mid mb-1.5">
                    Email address
                </label>
                <input
                    id="email"
                    v-model="form.email"
                    type="email"
                    required
                    autofocus
                    autocomplete="username"
                    placeholder="you@example.com"
                    class="w-full px-4 py-3 text-sm border rounded-2xl transition
                           focus:outline-none focus:ring-2 focus:ring-coffee-caramel/50 focus:border-coffee-caramel/40
                           placeholder-coffee-mid/35 text-coffee-espresso"
                    :class="form.errors.email ? 'border-rose-400 bg-rose-50' : 'border-coffee-caramel/20 bg-coffee-ivory'"
                />
                <InputError class="mt-1.5" :message="form.errors.email" />
            </div>

            <!-- Password -->
            <div>
                <div class="flex items-center justify-between mb-1.5">
                    <label for="password" class="block text-xs font-bold text-coffee-mid">
                        Password
                    </label>
                    <Link
                        v-if="canResetPassword"
                        :href="route('password.request')"
                        class="text-xs font-bold text-coffee-caramel hover:text-coffee-espresso transition-colors">
                        Forgot password?
                    </Link>
                </div>
                <input
                    id="password"
                    v-model="form.password"
                    type="password"
                    required
                    autocomplete="current-password"
                    placeholder="••••••••"
                    class="w-full px-4 py-3 text-sm border rounded-2xl transition
                           focus:outline-none focus:ring-2 focus:ring-coffee-caramel/50 focus:border-coffee-caramel/40
                           placeholder-coffee-mid/35 text-coffee-espresso"
                    :class="form.errors.password ? 'border-rose-400 bg-rose-50' : 'border-coffee-caramel/20 bg-coffee-ivory'"
                />
                <InputError class="mt-1.5" :message="form.errors.password" />
            </div>

            <!-- Remember me -->
            <div class="flex items-center gap-2.5">
                <Checkbox id="remember" name="remember" v-model:checked="form.remember"
                          class="rounded text-coffee-caramel border-coffee-caramel/40 focus:ring-coffee-caramel/50" />
                <label for="remember" class="text-sm text-coffee-mid cursor-pointer select-none">
                    Keep me signed in
                </label>
            </div>

            <!-- Submit -->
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
                {{ form.processing ? 'Signing in…' : 'Sign in' }}
            </button>

        </form>

        <!-- Divider with handwritten accent -->
        <div class="my-7 flex items-center gap-3">
            <div class="flex-1 h-px bg-coffee-caramel/20"></div>
            <span class="font-hand text-coffee-caramel text-xl leading-none">or</span>
            <div class="flex-1 h-px bg-coffee-caramel/20"></div>
        </div>

        <p class="text-center text-sm text-coffee-mid">
            Not yet registered?
            <Link href="/register" class="text-coffee-caramel hover:text-coffee-espresso font-bold transition-colors">
                Create an account
            </Link>
        </p>

    </GuestLayout>
</template>
