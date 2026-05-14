<script setup>
import GuestLayout from '@/Layouts/GuestLayout.vue';
import InputError from '@/Components/InputError.vue';
import { Head, Link, useForm } from '@inertiajs/vue3';

const form = useForm({
    name: '',
    email: '',
    password: '',
    password_confirmation: '',
});

const submit = () => {
    form.post(route('register'), {
        onFinish: () => form.reset('password', 'password_confirmation'),
    });
};
</script>

<template>
    <GuestLayout accent="hello there —" title="Create an account" subtitle="Take a seat — we'll set you up with everything you need.">
        <Head title="Register" />

        <form @submit.prevent="submit" class="space-y-5">

            <!-- Full name -->
            <div>
                <label for="name" class="block text-xs font-bold text-coffee-mid mb-1.5">
                    Full name
                </label>
                <input
                    id="name"
                    v-model="form.name"
                    type="text"
                    required
                    autofocus
                    autocomplete="name"
                    placeholder="Jane Smith"
                    class="w-full px-4 py-3 text-sm border rounded-2xl transition
                           focus:outline-none focus:ring-2 focus:ring-coffee-caramel/50 focus:border-coffee-caramel/40
                           placeholder-coffee-mid/35 text-coffee-espresso"
                    :class="form.errors.name ? 'border-rose-400 bg-rose-50' : 'border-coffee-caramel/20 bg-coffee-ivory'"
                />
                <InputError class="mt-1.5" :message="form.errors.name" />
            </div>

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
                    autocomplete="username"
                    placeholder="you@example.com"
                    class="w-full px-4 py-3 text-sm border rounded-2xl transition
                           focus:outline-none focus:ring-2 focus:ring-coffee-caramel/50 focus:border-coffee-caramel/40
                           placeholder-coffee-mid/35 text-coffee-espresso"
                    :class="form.errors.email ? 'border-rose-400 bg-rose-50' : 'border-coffee-caramel/20 bg-coffee-ivory'"
                />
                <InputError class="mt-1.5" :message="form.errors.email" />
            </div>

            <!-- Password row -->
            <div class="grid sm:grid-cols-2 gap-5">
                <div>
                    <label for="password" class="block text-xs font-bold text-coffee-mid mb-1.5">
                        Password
                    </label>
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
                    <label for="password_confirmation" class="block text-xs font-bold text-coffee-mid mb-1.5">
                        Confirm password
                    </label>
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
                {{ form.processing ? 'Creating account…' : 'Create account' }}
            </button>

        </form>

        <!-- Divider -->
        <div class="my-7 flex items-center gap-3">
            <div class="flex-1 h-px bg-coffee-caramel/20"></div>
            <span class="font-hand text-coffee-caramel text-xl leading-none">already a regular?</span>
            <div class="flex-1 h-px bg-coffee-caramel/20"></div>
        </div>

        <p class="text-center text-sm text-coffee-mid">
            <Link :href="route('login')" class="text-coffee-caramel hover:text-coffee-espresso font-bold transition-colors">
                Sign in to your account
            </Link>
        </p>

    </GuestLayout>
</template>
