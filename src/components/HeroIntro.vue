<script setup>
defineProps({
  parallaxEnabled: {
    type: Boolean,
    required: true,
  },
  focusEnabled: {
    type: Boolean,
    required: true,
  },
})

const emit = defineEmits(['toggle-parallax', 'toggle-focus'])
</script>

<template>
  <div class="flex flex-col items-start gap-6">
    <!-- Badge -->
    <span
      class="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 font-mono text-xs text-neutral-300"
    >
      <span class="size-1.5 rounded-full bg-brand" aria-hidden="true" />
      Experimento · Vue 3 + WebGPU
    </span>

    <div class="space-y-3">
      <h1 class="font-serif text-5xl leading-[1.02] tracking-tight text-balance text-white sm:text-6xl">
        img-auto-parallax
      </h1>
      <p class="max-w-md text-base leading-relaxed text-pretty text-neutral-400 sm:text-lg">
        Un WebComponent <code class="font-mono text-sm text-neutral-200">&lt;img&gt;</code>
        que estima profundidad en tu dispositivo y da vida a cualquier foto con
        <span class="text-neutral-200">parallax 3D</span> y
        <span class="text-neutral-200">enfoque selectivo</span>.
      </p>
    </div>

    <!-- Toggles: Parallax y Focus -->
    <div class="w-full max-w-md space-y-2.5 border-y border-white/10 py-4">
      <p class="font-mono text-[11px] uppercase tracking-wider text-neutral-500">
        Efectos activos (Breakdown)
      </p>
      <div class="flex flex-wrap gap-2.5">
        <button
          type="button"
          :aria-pressed="parallaxEnabled"
          @click="emit('toggle-parallax')"
          class="inline-flex cursor-pointer items-center gap-2 rounded-lg border px-3.5 py-2 text-xs font-medium transition-colors"
          :class="
            parallaxEnabled
              ? 'border-white/25 bg-white/10 text-white'
              : 'border-white/10 bg-transparent text-neutral-500 hover:border-white/20 hover:text-neutral-300'
          "
        >
          <span
            class="size-2 rounded-full transition-colors"
            :class="parallaxEnabled ? 'bg-emerald-400' : 'bg-neutral-600'"
            aria-hidden="true"
          />
          <i class="ri-stack-line text-sm leading-none" aria-hidden="true" />
          Parallax
          <span class="font-mono text-[10px] opacity-65">strength</span>
        </button>

        <button
          type="button"
          :aria-pressed="focusEnabled"
          @click="emit('toggle-focus')"
          class="inline-flex cursor-pointer items-center gap-2 rounded-lg border px-3.5 py-2 text-xs font-medium transition-colors"
          :class="
            focusEnabled
              ? 'border-white/25 bg-white/10 text-white'
              : 'border-white/10 bg-transparent text-neutral-500 hover:border-white/20 hover:text-neutral-300'
          "
        >
          <span
            class="size-2 rounded-full transition-colors"
            :class="focusEnabled ? 'bg-emerald-400' : 'bg-neutral-600'"
            aria-hidden="true"
          />
          <i class="ri-focus-3-line text-sm leading-none" aria-hidden="true" />
          Focus Blur
          <span class="font-mono text-[10px] opacity-65">hover</span>
        </button>
      </div>
    </div>

    <!-- CTAs -->
    <div class="flex flex-wrap items-center gap-3">
      <a
        href="https://github.com/CODEATD/img-auto-parallax"
        target="_blank"
        rel="noopener noreferrer"
        class="inline-flex items-center gap-2 rounded-lg bg-white px-4 py-2.5 text-sm font-medium text-neutral-950 transition-colors hover:bg-neutral-200"
      >
        <i class="ri-github-fill text-base leading-none" aria-hidden="true" />
        Ver en GitHub
      </a>
      <a
        href="https://codeatd.dev/"
        target="_blank"
        rel="noopener noreferrer"
        class="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-white/5 px-4 py-2.5 text-sm font-medium text-neutral-200 transition-colors hover:border-brand/50 hover:text-white"
      >
        Portafolio CODE ATD
        <i class="ri-arrow-right-up-line text-base leading-none" aria-hidden="true" />
      </a>
    </div>
  </div>
</template>
