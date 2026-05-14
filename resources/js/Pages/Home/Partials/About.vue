<script setup>
import HeartDivider from '@/Components/HeartDivider.vue';
</script>

<template>
    <section id="about" class="bg-paper py-24 overflow-hidden">
        <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div class="grid lg:grid-cols-2 gap-16 lg:gap-20 items-center">

                <!-- Framed photo, hung slightly wonky like a picture on the wall -->
                <div class="relative mx-auto lg:mx-0 max-w-md w-full">
                    <!-- soft warm blob behind -->
                    <div class="absolute -inset-6 bg-coffee-caramel/15 blob-soft -z-0"></div>

                    <div class="relative bg-coffee-ivory p-3 rounded-3xl shadow-warm rotate-2">
                        <img
                            src="/media/banner.jpg"
                            alt="The Bonbons Coffee Bar garden, lit up at night"
                            class="w-full h-72 sm:h-80 object-cover rounded-2xl"
                        />
                        <p class="font-hand text-coffee-caramel text-2xl text-center pt-3 pb-1">
                            our little corner of Penwortham
                        </p>
                    </div>

                    <!-- Logo badge nestled on the frame -->
                    <span class="absolute -bottom-6 -left-6 h-24 w-24 rounded-full ring-[6px] ring-coffee-ivory overflow-hidden shadow-warm -rotate-6">
                        <img src="/media/logo.png" alt="Bonbons Coffee Bar" class="h-full w-full object-cover scale-110" />
                    </span>
                </div>

                <!-- Story -->
                <div>
                    <p class="font-hand text-coffee-caramel text-3xl mb-2">our story</p>
                    <h2 class="font-display text-coffee-espresso font-extrabold leading-tight mb-5"
                        style="font-size: clamp(1.9rem, 3.5vw, 2.8rem);">
                        A warm welcome,<br/>every single visit.
                    </h2>
                    <HeartDivider class="mb-7" />
                    <p class="text-coffee-mid leading-relaxed mb-4">
                        Tucked into the heart of <strong class="text-coffee-espresso">Penwortham village</strong>,
                        Bonbons is more than just a coffee bar — it's a place where conversations linger,
                        friendships deepen, and every cup is made with intention.
                    </p>
                    <p class="text-coffee-mid leading-relaxed mb-4">
                        We serve <strong class="text-coffee-espresso">quality coffee and specialty teas</strong>
                        alongside homemade cakes, hearty breakfasts and light lunches — all in an atmosphere
                        that feels equal parts stylish and unhurried.
                    </p>
                    <p class="text-coffee-mid leading-relaxed mb-8">
                        Whether you're catching up with friends, holding a business meeting, or simply
                        treating yourself — Bonbons is your corner of calm in Preston.
                    </p>
                    <a href="#contact"
                       class="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-coffee-espresso text-coffee-cream text-sm font-bold hover:bg-coffee-caramel transition-all hover:-translate-y-0.5 shadow-warm-sm">
                        Come and see us
                        <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.5">
                            <path stroke-linecap="round" stroke-linejoin="round" d="M9 5l7 7-7 7" />
                        </svg>
                    </a>
                </div>
            </div>
        </div>
    </section>
</template>
