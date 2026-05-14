<script setup>
import { Link, usePage } from '@inertiajs/vue3';
import HeartDivider from '@/Components/HeartDivider.vue';

const page = usePage();
const site = page.props.site;

defineProps({
    accent:   { type: String, default: '' },
    title:    { type: String, default: '' },
    subtitle: { type: String, default: '' },
});
</script>

<template>
    <div class="min-h-screen flex font-sans antialiased text-coffee-mid bg-coffee-ivory">

        <!-- ── Left brand panel ── -->
        <aside class="hidden lg:flex lg:w-1/2 xl:w-5/12 flex-col relative overflow-hidden">

            <!-- Cosy garden-sign photograph -->
            <img src="/media/banner.jpg" alt="" class="absolute inset-0 h-full w-full object-cover" />

            <!-- Warm wash so the photo stays readable -->
            <div class="absolute inset-0 bg-gradient-to-b from-coffee-espresso/85 via-coffee-espresso/65 to-coffee-espresso/95"></div>
            <div class="absolute inset-0 bg-coffee-mid/15 mix-blend-multiply"></div>

            <!-- Hand-cut warm blobs -->
            <div class="absolute -top-20 -left-20 w-72 h-72 bg-coffee-caramel/25 blob-soft blur-3xl pointer-events-none"></div>
            <div class="absolute -bottom-24 -right-20 w-80 h-80 bg-coffee-gold/20 blob-soft-alt blur-3xl pointer-events-none"></div>

            <!-- Back to site -->
            <div class="relative px-10 pt-10">
                <Link href="/" class="inline-flex items-center gap-2 text-coffee-cream/75 hover:text-coffee-cream text-sm font-bold transition-colors">
                    <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.25">
                        <path stroke-linecap="round" stroke-linejoin="round" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                    </svg>
                    Back to the coffee bar
                </Link>
            </div>

            <!-- Centre content -->
            <div class="relative flex-1 flex flex-col justify-center px-10 xl:px-14">

                <Link href="/" class="flex items-center gap-4 mb-12">
                    <span class="inline-flex h-16 w-16 rounded-full ring-[5px] ring-coffee-cream/90 overflow-hidden shadow-warm-sm">
                        <img src="/media/logo.png" alt="" class="h-full w-full object-cover scale-110" />
                    </span>
                    <span class="flex flex-col leading-none">
                        <span class="font-display italic text-coffee-cream text-2xl font-extrabold tracking-tight">{{ site.fullname }}</span>
                        <span class="font-hand text-coffee-gold text-xl mt-1.5">coffee bar &middot; Penwortham</span>
                    </span>
                </Link>

                <p class="font-hand text-coffee-gold text-3xl xl:text-4xl leading-none mb-2">pull up a chair —</p>
                <h1 class="font-display text-coffee-cream font-extrabold leading-[1.08] mb-5 text-shadow-warm"
                    style="font-size: clamp(2rem, 4vw, 2.75rem);">
                    Your corner of <em class="not-italic text-coffee-gold">calm.</em>
                </h1>

                <HeartDivider align="left" tone="gold" class="mb-6" />

                <p class="text-coffee-cream/85 leading-relaxed max-w-sm text-shadow-warm">
                    A place where conversations linger and the kettle is always on.
                    Sign in to manage the news, events and stories shared from here.
                </p>
            </div>

            <!-- Footer -->
            <div class="relative px-10 pb-10">
                <p class="text-coffee-cream/45 text-xs">&copy; {{ new Date().getFullYear() }} {{ site.fullname }}</p>
            </div>
        </aside>

        <!-- ── Right form panel ── -->
        <main class="flex-1 flex flex-col bg-paper relative overflow-hidden">

            <!-- Soft decorative blobs on mobile + small screens -->
            <div class="lg:hidden absolute -top-20 -right-16 w-64 h-64 bg-coffee-caramel/10 blob-soft pointer-events-none"></div>
            <div class="lg:hidden absolute -bottom-24 -left-20 w-72 h-72 bg-coffee-gold/10 blob-soft-alt pointer-events-none"></div>

            <!-- Mobile header -->
            <div class="lg:hidden relative flex items-center justify-between px-6 pt-6 pb-4">
                <Link href="/" class="flex items-center gap-3">
                    <span class="inline-flex h-11 w-11 rounded-full ring-2 ring-coffee-caramel/30 overflow-hidden shadow-warm-sm">
                        <img src="/media/logo.png" alt="" class="h-full w-full object-cover scale-110" />
                    </span>
                    <span class="flex flex-col leading-none">
                        <span class="font-display italic text-coffee-espresso text-base font-extrabold">{{ site.fullname }}</span>
                        <span class="font-hand text-coffee-caramel text-sm mt-0.5">coffee bar &middot; Penwortham</span>
                    </span>
                </Link>
                <Link href="/" class="text-xs font-bold text-coffee-caramel hover:text-coffee-espresso transition-colors">
                    Back to site
                </Link>
            </div>

            <!-- Form area -->
            <div class="relative flex-1 flex items-center justify-center px-6 py-10 sm:px-10">
                <div class="w-full max-w-md">

                    <!-- Heading -->
                    <div class="mb-9">
                        <p v-if="accent" class="font-hand text-coffee-caramel text-3xl leading-none mb-2">{{ accent }}</p>
                        <h2 class="font-display text-coffee-espresso font-extrabold leading-tight"
                            style="font-size: clamp(1.75rem, 3vw, 2.25rem);">
                            {{ title }}
                        </h2>
                        <p v-if="subtitle" class="text-coffee-mid text-sm mt-2.5 leading-relaxed">{{ subtitle }}</p>
                    </div>

                    <slot />
                </div>
            </div>
        </main>

    </div>
</template>
