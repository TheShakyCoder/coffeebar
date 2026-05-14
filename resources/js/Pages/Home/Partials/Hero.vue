<script setup>
import HeartDivider from '@/Components/HeartDivider.vue';

defineProps({
    site: { type: Object },
});
</script>

<template>
    <section id="home" class="relative min-h-screen flex items-center justify-center overflow-hidden">

        <!-- Cosy garden-sign photograph -->
        <img
            src="/media/banner.jpg"
            alt="The Bonbons Coffee Bar garden sign, lit with fairy lights"
            class="absolute inset-0 h-full w-full object-cover"
        />
        <!-- Warm wash so the photo stays readable but keeps its glow -->
        <div class="absolute inset-0 bg-gradient-to-b from-coffee-espresso/80 via-coffee-espresso/55 to-coffee-espresso/90"></div>
        <div class="absolute inset-0 bg-coffee-mid/15 mix-blend-multiply"></div>

        <div class="relative w-full max-w-3xl mx-auto px-6 py-28 text-center">

            <!-- Logo, set softly like a coaster on a table -->
            <div class="inline-flex mb-8 animate-bob">
                <span class="inline-flex h-32 w-32 sm:h-40 sm:w-40 rounded-full ring-[6px] ring-coffee-cream/90 overflow-hidden shadow-warm">
                    <img
                        src="/media/logo.png"
                        alt="Bonbons Coffee Bar"
                        class="h-full w-full object-cover scale-110"
                    />
                </span>
            </div>

            <!-- Handwritten welcome -->
            <p class="font-hand text-coffee-gold text-3xl sm:text-4xl leading-none mb-1">
                pull up a chair —
            </p>

            <!-- Headline -->
            <h1 class="font-display text-coffee-cream font-extrabold leading-[1.08] mb-7 text-shadow-warm"
                style="font-size: clamp(2.6rem, 8vw, 5rem);">
                Where friends meet
                <span class="block">&amp; hearts <em class="not-italic text-coffee-gold">warm.</em></span>
            </h1>

            <HeartDivider align="center" tone="gold" class="mb-7" />

            <!-- Sub -->
            <p class="text-coffee-cream/85 max-w-xl mx-auto mb-10 leading-relaxed text-shadow-warm"
               style="font-size: clamp(1rem, 2vw, 1.2rem);">
                An atmospheric coffee bar and village tea rooms in the heart of
                Penwortham, Preston — homemade cakes, proper afternoon teas and
                a kettle that's always on.
            </p>

            <!-- CTAs — friendly pills, not hard-edged blocks -->
            <div class="flex flex-wrap justify-center gap-4">
                <a href="#menu"
                   class="px-8 py-4 rounded-full bg-coffee-caramel text-coffee-ivory text-sm font-bold tracking-wide hover:bg-coffee-gold hover:text-coffee-espresso transition-all hover:-translate-y-0.5 shadow-warm-sm">
                    See what we serve
                </a>
                <a href="#contact"
                   class="px-8 py-4 rounded-full border-2 border-coffee-cream/55 text-coffee-cream text-sm font-bold tracking-wide hover:bg-coffee-cream hover:text-coffee-espresso hover:border-coffee-cream transition-all">
                    Come and find us
                </a>
            </div>
        </div>

        <!-- Gentle scroll cue -->
        <div class="absolute bottom-7 left-1/2 -translate-x-1/2 text-coffee-cream/70 animate-float" aria-hidden="true">
            <svg class="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.75">
                <path stroke-linecap="round" stroke-linejoin="round" d="M19 9l-7 7-7-7" />
            </svg>
        </div>
    </section>
</template>
