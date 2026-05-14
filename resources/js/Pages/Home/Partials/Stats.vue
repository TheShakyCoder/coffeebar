<script setup>
const highlights = [
    { icon: '☕', label: 'Quality Coffee' },
    { icon: '🍵', label: 'Specialty Teas' },
    { icon: '🎂', label: 'Homemade Cakes' },
    { icon: '🥂', label: 'Afternoon Tea' },
    { icon: '🏅', label: 'Regular Giveaways' },
];
</script>

<template>
    <!-- Highlights — soft chips, no hard rules -->
    <div class="bg-paper py-12">
        <div class="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
            <p class="text-center font-hand text-coffee-caramel text-2xl mb-6">
                a few of our favourite things
            </p>
            <div class="flex flex-wrap items-center justify-center gap-3 sm:gap-4">
                <div
                    v-for="h in highlights" :key="h.label"
                    class="flex items-center gap-2.5 bg-coffee-ivory rounded-full pl-3 pr-5 py-2.5 shadow-warm-sm border border-coffee-caramel/10"
                >
                    <span class="grid place-items-center h-9 w-9 rounded-full bg-coffee-caramel/12 text-lg leading-none" aria-hidden="true">{{ h.icon }}</span>
                    <span class="text-sm font-bold text-coffee-mid">{{ h.label }}</span>
                </div>
            </div>
        </div>
    </div>
</template>
