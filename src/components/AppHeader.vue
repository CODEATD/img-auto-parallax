<script setup>
const links = [
  {
    label: 'GitHub',
    href: 'https://github.com/CODEATD/img-auto-parallax',
    icon: 'ri-github-line',
  },
  {
    label: 'codeatd.dev',
    href: 'https://codeatd.dev/',
    icon: 'ri-arrow-right-up-line',
  },
]
</script>

<template>
  <header class="sticky top-0 z-20 border-b border-white/10 bg-[#070707]/80 backdrop-blur-md">
    <div class="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
      <!-- Marca CODE ATD -->
      <div class="flex items-center gap-3">
        <a
          href="https://codeatd.dev/"
          target="_blank"
          rel="noopener noreferrer"
          class="group flex items-center gap-2.5 transition-opacity hover:opacity-90"
          aria-label="Ir al portafolio de CODE ATD"
        >
          <img
            src="/headerlogo-circle.svg"
            alt="Logo CODE ATD"
            width="32"
            height="32"
            class="size-8 rounded-full transition-transform duration-300 group-hover:scale-105"
          />
          <span class="text-sm font-medium tracking-tight text-white">CODE ATD</span>
        </a>

        <span class="text-white/25" aria-hidden="true">/</span>

        <span class="font-serif text-lg tracking-wide text-neutral-300">
          img-auto-parallax
        </span>
      </div>

      <!-- Enlaces con Remix Icon -->
      <nav aria-label="Enlaces del proyecto" class="flex items-center gap-4 sm:gap-5">
        <a
          v-for="link in links"
          :key="link.href"
          :href="link.href"
          target="_blank"
          rel="noopener noreferrer"
          class="inline-flex items-center gap-1.5 text-xs text-neutral-400 transition-colors hover:text-white sm:text-sm"
        >
          <i :class="link.icon" class="text-sm leading-none" aria-hidden="true" />
          <span>{{ link.label }}</span>
        </a>
      </nav>
    </div>
  </header>
</template>
