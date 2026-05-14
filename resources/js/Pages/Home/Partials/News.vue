<script setup>
import { Link } from '@inertiajs/vue3';
import HeartDivider from '@/Components/HeartDivider.vue';

const news = [
    {
        date: '1 May 2026',
        title: 'New seasonal coffee blend just landed',
        excerpt: "We've added a brighter, fruit-forward single origin to the bar this month — pour overs and flat whites available all week.",
        tag: 'On the Bar',
    },
    {
        date: '15 Apr 2026',
        title: "Pick 'n' mix trailer now available for hire",
        excerpt: 'Bring a sweet-shop centrepiece to your wedding, party, or corporate event. Our mobile trailer is booking through summer.',
        tag: 'Hire',
    },
    {
        date: '1 Apr 2026',
        title: 'Afternoon tea hampers, now to take away',
        excerpt: 'Finger sandwiches, scones with clotted cream, and a tier of homemade cakes — boxed beautifully and ready to collect.',
        tag: 'Gifts',
    },
];
</script>

<template>
    <section id="news" class="py-24 bg-coffee-cream">
        <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

            <!-- Section header -->
            <div class="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6 mb-14">
                <div>
                    <p class="font-hand text-coffee-caramel text-3xl mb-1">from the bar</p>
                    <h2 class="font-display text-coffee-espresso font-extrabold leading-tight"
                        style="font-size: clamp(1.9rem, 3.5vw, 2.8rem);">
                        Latest <em class="not-italic text-coffee-caramel">news</em>.
                    </h2>
                    <HeartDivider class="mt-5" />
                </div>
                <Link href="/news-updates"
                    class="inline-flex items-center gap-2 self-start px-6 py-3 rounded-full bg-coffee-caramel/12 text-sm font-bold text-coffee-caramel hover:bg-coffee-caramel hover:text-coffee-ivory transition-colors">
                    All news
                    <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M9 5l7 7-7 7" />
                    </svg>
                </Link>
            </div>

            <!-- Cards -->
            <div class="grid md:grid-cols-3 gap-6">
                <article
                    v-for="item in news" :key="item.title"
                    class="group bg-coffee-ivory rounded-3xl p-7 shadow-warm-sm hover:shadow-warm hover:-translate-y-1 transition-all duration-300 cursor-pointer flex flex-col"
                >
                    <div class="flex items-center justify-between mb-5">
                        <span class="text-xs font-bold text-coffee-caramel bg-coffee-caramel/10 rounded-full px-3 py-1 group-hover:bg-coffee-caramel group-hover:text-coffee-ivory transition-colors">
                            {{ item.tag }}
                        </span>
                        <time class="font-hand text-lg text-coffee-mid/70">{{ item.date }}</time>
                    </div>
                    <h3 class="font-display text-coffee-espresso font-bold text-xl leading-snug mb-3 group-hover:text-coffee-caramel transition-colors">
                        {{ item.title }}
                    </h3>
                    <p class="text-sm text-coffee-mid leading-relaxed">{{ item.excerpt }}</p>
                    <div class="mt-6 flex items-center gap-2 text-sm font-bold text-coffee-caramel">
                        Read more
                        <svg class="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none"
                            viewBox="0 0 24 24" stroke="currentColor">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M9 5l7 7-7 7" />
                        </svg>
                    </div>
                </article>
            </div>
        </div>
    </section>
</template>
