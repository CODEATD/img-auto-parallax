<script setup>
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import { Swiper, SwiperSlide } from 'swiper/vue'
import { Keyboard, Pagination } from 'swiper/modules'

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

const modules = [Keyboard, Pagination]
const activeIndex = ref(0)
const swiperInstance = ref(null)
const stageRef = ref(null)
const stageWidth = ref(640)

let resizeObserver = null
let touchStartX = 0

onMounted(() => {
  if (!stageRef.value) return
  stageWidth.value = stageRef.value.clientWidth || 640
  resizeObserver = new ResizeObserver((entries) => {
    const width = entries[0]?.contentRect?.width
    if (width) stageWidth.value = width
  })
  resizeObserver.observe(stageRef.value)
})

onBeforeUnmount(() => {
  resizeObserver?.disconnect()
})

const activePhoto = computed(() => props.photos[activeIndex.value] ?? props.photos[0])

// Calcula ancho y alto exactos respetando el ancho real disponible y el aspect ratio
const STAGE_MAX_HEIGHT = 480
const STAGE_MAX_WIDTH = 640

const frameSize = computed(() => {
  const { width, height } = activePhoto.value
  const ratio = width / height
  const maxWidth = Math.min(STAGE_MAX_WIDTH, stageWidth.value)

  let targetWidth = Math.round(STAGE_MAX_HEIGHT * ratio)
  let targetHeight = STAGE_MAX_HEIGHT

  if (targetWidth > maxWidth) {
    targetWidth = Math.round(maxWidth)
    targetHeight = Math.round(targetWidth / ratio)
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

const onTouchStart = (event) => {
  touchStartX = event.touches[0]?.clientX ?? 0
}

const onTouchEnd = (event) => {
  const endX = event.changedTouches[0]?.clientX ?? 0
  const deltaX = endX - touchStartX
  if (Math.abs(deltaX) < 40) return
  if (deltaX > 0) goPrev()
  else goNext()
}
</script>

<template>
  <div ref="stageRef" class="flex w-full flex-col items-center gap-4">
    <!-- Escenario de altura estable para que los controles inferiores no salten -->
    <div class="flex w-full items-center justify-center sm:h-[524px]">
      <!-- Marco del visor con transición fluida de width -->
      <div
        class="mx-auto overflow-hidden rounded-xl border border-white/10 bg-[#0d0d0d] shadow-2xl shadow-black/60 transition-[width] duration-450 ease-[cubic-bezier(0.22,1,0.36,1)]"
        :style="{ width: `${frameSize.width}px` }"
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

        <!-- Viewport con transición fluida de height; la foto interior nunca se estira -->
        <div
          class="relative flex w-full items-center justify-center overflow-hidden bg-neutral-950 transition-[height] duration-450 ease-[cubic-bezier(0.22,1,0.36,1)]"
          :style="{ height: `${frameSize.height}px` }"
          @touchstart.passive="onTouchStart"
          @touchend.passive="onTouchEnd"
        >
          <Transition name="photo-fade" mode="out-in">
            <div
              :key="activePhoto.id"
              class="shrink-0"
              :style="{
                width: `${frameSize.width}px`,
                height: `${frameSize.height}px`,
              }"
            >
              <img-auto-parallax
                :src="activePhoto.src"
                :alt="activePhoto.alt"
                :width="activePhoto.width"
                :height="activePhoto.height"
                :strength="parallaxEnabled ? '0.06' : '0'"
                focus-depth="0.5"
                :focus-blur="focusEnabled ? '0.4' : '0'"
                focus-blur-on="hover"
                smoothing="300"
                :idle="parallaxEnabled ? 'sway' : 'none'"
                class="block h-full w-full"
              />
            </div>
          </Transition>
        </div>
      </div>
    </div>

    <!-- Controlador Swiper desacoplado del resize: dots, loop y teclado siempre confiables -->
    <Swiper
      :modules="modules"
      :loop="true"
      :speed="250"
      :keyboard="{ enabled: true }"
      :pagination="{
        el: '.parallax-pagination',
        clickable: true,
      }"
      @swiper="onSwiper"
      @slideChange="onSlideChange"
      class="pointer-events-none h-0 w-full overflow-hidden opacity-0"
      aria-hidden="true"
    >
      <SwiperSlide v-for="photo in photos" :key="photo.id" />
    </Swiper>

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
