<script setup>
import { computed, ref } from 'vue'
import { Swiper, SwiperSlide } from 'swiper/vue'
import { EffectFade, Keyboard, Pagination } from 'swiper/modules'

const props = defineProps({
  photos: {
    type: Array,
    required: true,
  },
  parallaxEnabled: {
    type: Boolean,
    default: true,
  },
  focusEnabled: {
    type: Boolean,
    default: true,
  },
})

const modules = [EffectFade, Keyboard, Pagination]
const activeIndex = ref(0)
const swiperInstance = ref(null)

const activePhoto = computed(() => props.photos[activeIndex.value] ?? props.photos[0])

// Calcula el ancho del contenedor según el aspect ratio de la foto activa
const STAGE_HEIGHT = 480
const MIN_WIDTH = 280
const MAX_WIDTH = 640

const frameWidth = computed(() => {
  const { width, height } = activePhoto.value
  const ratio = width / height
  const idealWidth = Math.round(STAGE_HEIGHT * ratio)
  return Math.min(MAX_WIDTH, Math.max(MIN_WIDTH, idealWidth))
})

const onSwiper = (swiper) => {
  swiperInstance.value = swiper
}

const onSlideChange = (swiper) => {
  activeIndex.value = swiper.realIndex
}
</script>

<template>
  <div class="flex w-full flex-col items-center gap-4">
    <!-- Marco del visor con transición suave de width -->
    <div
      class="mx-auto w-full overflow-hidden rounded-xl border border-white/10 bg-[#0d0d0d] shadow-2xl shadow-black/60 transition-[width] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
      :style="{ width: `min(100%, ${frameWidth}px)` }"
    >
      <!-- Barra superior estilo terminal/código (sin solapamiento en fotos verticales) -->
      <div
        class="flex items-center justify-between gap-2 border-b border-white/10 bg-[#111111] px-3.5 py-2.5 font-mono text-[11px] sm:text-xs"
      >
        <p class="truncate text-neutral-400" :title="`<img-auto-parallax src='${activePhoto.src}' />`">
          <span class="text-emerald-400/90">&lt;img-auto-parallax</span>
          <span class="text-neutral-500"> src=</span>
          <span class="text-amber-300/90">"/{{ activePhoto.filename }}"</span>
          <span class="text-emerald-400/90"> /&gt;</span>
        </p>

        <span class="flex shrink-0 items-center gap-1.5 text-neutral-400">
          <span class="size-1.5 rounded-full bg-emerald-400" aria-hidden="true" />
          live
        </span>
      </div>

      <!-- Slider Swiper with crossfade -->
      <Swiper
        :modules="modules"
        effect="fade"
        :fade-effect="{ crossFade: true }"
        :speed="400"
        :loop="true"
        :keyboard="{ enabled: true }"
        :simulate-touch="false"
        :observer="true"
        :observe-parents="true"
        :pagination="{
          el: '.parallax-pagination',
          clickable: true,
        }"
        @swiper="onSwiper"
        @slideChange="onSlideChange"
        class="w-full"
      >
        <SwiperSlide v-for="(photo, index) in photos" :key="photo.id">
          <div
            class="relative w-full overflow-hidden bg-neutral-950"
            :style="{
              aspectRatio: `${photo.width} / ${photo.height}`,
              maxHeight: `${STAGE_HEIGHT}px`,
            }"
          >
            <img-auto-parallax
              v-if="index === activeIndex"
              :src="photo.src"
              :alt="photo.alt"
              :width="photo.width"
              :height="photo.height"
              :strength="parallaxEnabled ? '0.06' : '0'"
              focus-depth="0.5"
              :focus-blur="focusEnabled ? '0.4' : '0'"
              focus-blur-on="hover"
              smoothing="300"
              :idle="parallaxEnabled ? 'sway' : 'none'"
              class="block h-full w-full object-cover"
            />
            <img
              v-else
              :src="photo.src"
              :alt="photo.alt"
              :width="photo.width"
              :height="photo.height"
              loading="lazy"
              class="block h-full w-full object-cover"
            />
          </div>
        </SwiperSlide>
      </Swiper>
    </div>

    <!-- Controls: rows + dots -->
    <div class="flex items-center justify-center gap-3">
      <button
        type="button"
        @click="swiperInstance?.slidePrev()"
        aria-label="Imagen anterior"
        class="grid size-7 cursor-pointer place-items-center rounded-full border border-white/10 text-xs text-neutral-400 transition-colors hover:border-white/30 hover:text-white"
      >
        ←
      </button>

      <div class="parallax-pagination" />

      <button
        type="button"
        @click="swiperInstance?.slideNext()"
        aria-label="Imagen siguiente"
        class="grid size-7 cursor-pointer place-items-center rounded-full border border-white/10 text-xs text-neutral-400 transition-colors hover:border-white/30 hover:text-white"
      >
        →
      </button>
    </div>

    <p class="font-mono text-[11px] text-neutral-500">
      {{ activeIndex + 1 }} / {{ photos.length }} · mueve el cursor sobre la imagen
    </p>
  </div>
</template>