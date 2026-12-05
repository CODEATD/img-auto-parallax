<script setup>
const links = [
    {
        label: 'Sitio oficial',
        href: 'https://img-auto-parallax.vercel.app/',
    },
    {
        label: 'Repo antfu',
        href: 'https://github.com/antfu/img-auto-parallax',
    },
]
</script>

<template>
    <header class="sticky top-0 z-20 border-b border-white/10 bg-[#070707]/80 backdrop-blur-md">
        <div class="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
            <!-- Brand-->
            <div class="flex items-center gap-3">
                <a href="https://codeatd.dev/" target="_blank" rel="noopener noreferrer"
                    class="group flex items-center gap-2.5 transition-opacity hover:opacity-90"
                    aria-label="Ir al portafolio de CODE ATD">
                    <img src="/headerlogo-circle.svg" alt="Logo CODE ATD" width="32" height="32"
                        class="size-8 rounded-full transition-transform duration-300 group-hover:scale-105" />
                    <span class="text-sm font-medium tracking-tight text-white">CODE ATD</span>
                </a>

                <span class="text-white/25" aria-hidden="true">/</span>

                <span class="font-serif text-lg tracking-wide text-neutral-300">
                    img-auto-parallax
                </span>
            </div>

            <!-- Repo GitHub -->
            <nav aria-label="Referencias del proyecto" class="flex items-center gap-4 sm:gap-6">
                <a v-for="link in links" :key="link.href" :href="link.href" target="_blank" rel="noopener noreferrer"
                    class="text-xs text-neutral-400 transition-colors hover:text-white sm:text-sm">
                    {{ link.label }}
                </a>
            </nav>
        </div>
    </header>
</template>