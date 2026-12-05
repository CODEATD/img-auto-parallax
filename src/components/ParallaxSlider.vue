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

// Calcula ancho y alto exactos según el aspect ratio real de cada foto
const STAGE_MAX_HEIGHT = 480
const STAGE_MAX_WIDTH = 640
const STAGE_MIN_WIDTH = 280

const frameSize = computed(() => {
  const { width, height } = activePhoto.value
  const ratio = width / height

  let targetWidth = Math.round(STAGE_MAX_HEIGHT * ratio)
  targetWidth = Math.min(STAGE_MAX_WIDTH, Math.max(STAGE_MIN_WIDTH, targetWidth))

  let targetHeight = Math.round(targetWidth / ratio)
  if (targetHeight > STAGE_MAX_HEIGHT) {
    targetHeight = STAGE_MAX_HEIGHT
  }

  return { width: targetWidth, height: targetHeight }
})

const formattedIndex = computed(() => String(activeIndex.value + 1).padStart(2, '0'))
const formattedTotal = computed(() => String(props.photos.length).padStart(2, '0'))

const onSwiper = (swiper) => {
  swiperInstance.value = swiper
}

const onSlideChange = (swiper) => {
  activeIndex.value = swiper.realIndex
}

const goPrev = () => {
  swiperInstance.value?.slidePrev()
}

const goNext = () => {
  swiperInstance.value?.slideNext()
}
</script>

<template>
  <div class="flex w-full flex-col items-center gap-4">
    <!-- Escenario de altura estable para que los controles inferiores no salten -->
    <div class="flex w-full items-center justify-center sm:h-[524px]">
      <!-- Marco del visor con transición fluida de width -->
      <div
        class="mx-auto w-full overflow-hidden rounded-xl border border-white/10 bg-[#0d0d0d] shadow-2xl shadow-black/60 transition-[width] duration-450 ease-[cubic-bezier(0.22,1,0.36,1)]"
        :style="{ width: `min(100%, ${frameSize.width}px)` }"
      >
        <!-- Barra superior minimalista -->
        <div
          class="flex items-center justify-between border-b border-white/10 bg-[#111111] px-3.5 py-2.5 font-mono text-[11px] text-neutral-400"
        >
          <span>{{ formattedIndex }} / {{ formattedTotal }}</span>

          <span class="flex items-center gap-1.5">
            <span class="size-1.5 rounded-full bg-emerald-400" aria-hidden="true" />
            live
          </span>
        </div>

        <!-- Viewport con transición fluida de height sincronizada con width -->
        <div
          class="relative w-full overflow-hidden bg-neutral-950 transition-[height] duration-450 ease-[cubic-bezier(0.22,1,0.36,1)]"
          :style="{ height: `${frameSize.height}px` }"
        >
          <Swiper
            :modules="modules"
            effect="fade"
            :fade-effect="{ crossFade: true }"
            :speed="350"
            :loop="true"
            :keyboard="{ enabled: true }"
            :simulate-touch="false"
            :pagination="{
              el: '.parallax-pagination',
              clickable: true,
            }"
            @swiper="onSwiper"
            @slideChange="onSlideChange"
            class="h-full w-full"
          >
            <SwiperSlide v-for="(photo, index) in photos" :key="photo.id" class="h-full w-full">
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
            </SwiperSlide>
          </Swiper>
        </div>
      </div>
    </div>

    <!-- Controles: flechas con Remix Icon + dots -->
    <div class="relative z-10 flex items-center justify-center gap-3">
      <button
        type="button"
        @click="goPrev"
        aria-label="Imagen anterior"
        class="grid size-8 cursor-pointer place-items-center rounded-full border border-white/10 text-base text-neutral-400 transition-colors hover:border-white/30 hover:text-white"
      >
        <i class="ri-arrow-left-s-line leading-none" aria-hidden="true" />
      </button>

      <div class="parallax-pagination" />

      <button
        type="button"
        @click="goNext"
        aria-label="Imagen siguiente"
        class="grid size-8 cursor-pointer place-items-center rounded-full border border-white/10 text-base text-neutral-400 transition-colors hover:border-white/30 hover:text-white"
      >
        <i class="ri-arrow-right-s-line leading-none" aria-hidden="true" />
      </button>
    </div>

    <p class="font-mono text-[11px] text-neutral-500">
      Mueve el cursor sobre la imagen o usa las flechas ← →
    </p>
  </div>
</template>
