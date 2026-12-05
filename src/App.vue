<script setup>
import { ref } from 'vue'
import AppHeader from './components/AppHeader.vue'
import HeroIntro from './components/HeroIntro.vue'
import ParallaxSlider from './components/ParallaxSlider.vue'
import { photos } from './data/photos'

const parallaxEnabled = ref(true)
const focusEnabled = ref(true)
</script>

<template>
  <div class="flex min-h-dvh flex-col bg-[#070707] font-sans text-neutral-100">
    <AppHeader />

    <main class="flex flex-1 items-center">
      <section
        aria-label="Demostración interactiva de img-auto-parallax"
        class="mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-12 px-4 py-12 sm:px-6 lg:grid-cols-12 lg:gap-10 lg:py-16"
      >
        <div class="lg:col-span-5">
          <HeroIntro
            :parallax-enabled="parallaxEnabled"
            :focus-enabled="focusEnabled"
            @toggle-parallax="parallaxEnabled = !parallaxEnabled"
            @toggle-focus="focusEnabled = !focusEnabled"
          />
        </div>

        <div class="lg:col-span-7">
          <ParallaxSlider
            :photos="photos"
            :parallax-enabled="parallaxEnabled"
            :focus-enabled="focusEnabled"
          />
        </div>
      </section>
    </main>

    <footer class="border-t border-white/10 py-5 text-center text-xs text-neutral-500">
      <div class="mx-auto flex max-w-6xl flex-wrap items-center justify-center gap-x-2 gap-y-1 px-4">
        <span>Experimento por</span>
        <a
          href="https://codeatd.dev/"
          target="_blank"
          rel="noopener noreferrer"
          class="inline-flex items-center gap-1 text-neutral-300 underline decoration-white/20 underline-offset-4 transition-colors hover:text-brand"
        >
          CODE ATD
          <i class="ri-arrow-right-up-line text-xs leading-none" aria-hidden="true" />
        </a>
        <span aria-hidden="true">·</span>
        <span>Impulsado por</span>
        <a
          href="https://github.com/antfu/img-auto-parallax"
          target="_blank"
          rel="noopener noreferrer"
          class="inline-flex items-center gap-1 text-neutral-300 underline decoration-white/20 underline-offset-4 transition-colors hover:text-white"
        >
          <i class="ri-github-line text-xs leading-none" aria-hidden="true" />
          antfu/img-auto-parallax
        </a>
      </div>
    </footer>
  </div>
</template>
