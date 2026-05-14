<script setup>
import { ref, onMounted, onUnmounted } from 'vue';
import { Link } from '@inertiajs/vue3';

defineProps({
    navLinks: Array,
    canLogin: Boolean,
    canRegister: Boolean,
    auth: Object,
});

const mobileMenuOpen = ref(false);
const openDropdown   = ref(null);

function closeDropdowns() { openDropdown.value = null; }

function handleClickOutside(e) {
    if (!e.target.closest('nav')) closeDropdowns();
}

onMounted(() => document.addEventListener('click', handleClickOutside));
onUnmounted(() => document.removeEventListener('click', handleClickOutside));
</script>

<template>
    <header>
        <nav class="sticky top-0 z-50 bg-coffee-ivory/95 backdrop-blur shadow-warm-sm">
            <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <div class="flex h-[76px] items-center justify-between">

                    <!-- Logo -->
                    <a href="/" class="flex items-center gap-3 shrink-0 group">
                        <span class="relative inline-flex h-12 w-12 rounded-full ring-2 ring-coffee-caramel/30 group-hover:ring-coffee-gold transition-all overflow-hidden shadow-warm-sm">
                            <img
                                src="/media/logo.png"
                                alt="Bonbons Coffee Bar"
                                class="h-full w-full object-cover scale-110"
                            />
                        </span>
                        <span class="hidden sm:flex flex-col leading-none">
                            <span class="font-display italic text-coffee-espresso text-lg font-extrabold tracking-tight">Bonbons</span>
                            <span class="font-hand text-coffee-caramel text-base leading-none mt-0.5">coffee bar · Penwortham</span>
                        </span>
                    </a>

                    <!-- Desktop nav -->
                    <div class="hidden lg:flex items-center gap-1">
                        <div v-for="(link, idx) in navLinks" :key="idx" class="relative group">
                            <Link
                                v-if="!link.children || link.children.length === 0"
                                :href="link.href"
                                class="px-4 py-2 text-sm font-bold text-coffee-mid hover:text-coffee-espresso hover:bg-coffee-caramel/10 rounded-full transition-colors"
                            >{{ link.label }}</Link>

                            <button
                                v-else
                                type="button"
                                class="px-4 py-2 text-sm font-bold text-coffee-mid hover:text-coffee-espresso hover:bg-coffee-caramel/10 rounded-full transition-colors flex items-center gap-1"
                                @click="openDropdown = openDropdown === idx ? null : idx"
                            >
                                {{ link.label }}
                                <svg class="w-3.5 h-3.5 transition-transform" :class="{ 'rotate-180': openDropdown === idx }" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M19 9l-7 7-7-7" />
                                </svg>
                            </button>

                            <div
                                v-if="link.children && link.children.length > 0 && openDropdown === idx"
                                class="absolute left-0 top-full mt-2 w-52 bg-coffee-ivory rounded-2xl shadow-warm border border-coffee-caramel/10 p-1.5"
                            >
                                <Link
                                    v-for="(child, cidx) in link.children" :key="cidx"
                                    :href="child.href"
                                    class="block px-3 py-2.5 text-sm text-coffee-mid hover:text-coffee-espresso hover:bg-coffee-caramel/10 rounded-xl transition-colors"
                                >{{ child.label }}</Link>
                            </div>
                        </div>
                    </div>

                    <!-- Desktop CTA / auth -->
                    <div class="hidden lg:flex items-center gap-4">
                        <Link
                            v-if="canLogin && !$page.props.auth?.user"
                            :href="route('login')"
                            class="text-sm font-bold text-coffee-caramel hover:text-coffee-espresso transition-colors"
                        >Login</Link>
                        <Link
                            v-if="canRegister && !$page.props.auth?.user"
                            :href="route('register')"
                            class="text-sm font-bold text-coffee-caramel hover:text-coffee-espresso transition-colors"
                        >Register</Link>
                        <Link
                            v-if="canLogin && $page.props.auth?.user"
                            :href="route('dashboard')"
                            class="text-sm font-bold text-coffee-caramel hover:text-coffee-espresso transition-colors"
                        >Dashboard</Link>
                        <a
                            href="#contact"
                            class="px-6 py-2.5 rounded-full bg-coffee-caramel text-coffee-ivory text-sm font-bold hover:bg-coffee-gold hover:text-coffee-espresso transition-all shadow-warm-sm hover:-translate-y-0.5"
                        >Pop in &amp; see us</a>
                    </div>

                    <!-- Mobile hamburger -->
                    <button
                        @click="mobileMenuOpen = !mobileMenuOpen"
                        class="lg:hidden p-2 text-coffee-espresso hover:text-coffee-caramel transition-colors"
                        :aria-expanded="mobileMenuOpen"
                        aria-label="Toggle menu"
                    >
                        <svg v-if="!mobileMenuOpen" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16" />
                        </svg>
                        <svg v-else class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
                        </svg>
                    </button>
                </div>
            </div>

            <!-- Mobile menu -->
            <div v-if="mobileMenuOpen" class="lg:hidden border-t border-coffee-caramel/15 bg-coffee-ivory px-4 pb-5 pt-3 space-y-1">
                <template v-for="(link, idx) in navLinks" :key="idx">
                    <a
                        v-if="!link.children || link.children.length === 0"
                        :href="link.href"
                        @click="mobileMenuOpen = false"
                        class="block px-4 py-2.5 text-sm font-bold text-coffee-mid hover:text-coffee-espresso hover:bg-coffee-caramel/10 rounded-xl transition-colors"
                    >{{ link.label }}</a>

                    <div v-else>
                        <button
                            @click="openDropdown = openDropdown === idx ? null : idx"
                            class="w-full text-left px-4 py-2.5 text-sm font-bold text-coffee-mid hover:text-coffee-espresso hover:bg-coffee-caramel/10 rounded-xl transition-colors flex items-center justify-between"
                        >
                            {{ link.label }}
                            <svg class="w-3.5 h-3.5 transition-transform" :class="{ 'rotate-180': openDropdown === idx }" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M19 9l-7 7-7-7" />
                            </svg>
                        </button>
                        <div v-if="openDropdown === idx" class="ml-3 mt-0.5 border-l-2 border-coffee-caramel/20 pl-4 space-y-0.5">
                            <a
                                v-for="(child, cidx) in link.children" :key="cidx"
                                :href="child.href"
                                @click="mobileMenuOpen = false"
                                class="block py-2 text-sm text-coffee-mid/80 hover:text-coffee-caramel transition-colors"
                            >{{ child.label }}</a>
                        </div>
                    </div>
                </template>

                <div class="pt-3 border-t border-coffee-caramel/15 flex flex-col gap-2">
                    <Link
                        v-if="canLogin && !$page.props.auth?.user"
                        :href="route('login')"
                        class="block text-center py-2 text-sm font-bold text-coffee-caramel hover:text-coffee-espresso transition-colors"
                    >Login</Link>
                    <a
                        href="#contact"
                        @click="mobileMenuOpen = false"
                        class="block text-center py-3 rounded-full bg-coffee-caramel text-coffee-ivory text-sm font-bold hover:bg-coffee-gold hover:text-coffee-espresso transition-all"
                    >Pop in &amp; see us</a>
                </div>
            </div>
        </nav>
    </header>
</template>
