# ✨ Guía `img-auto-parallax` — Experimento Vue 3 + Swiper + Tailwind v4

> **Cómo usar esta guía:** **un paso = un commit**, **una sección = una rama `feat/*`**. Tú creas el proyecto y escribes cada archivo; aquí tienes el código completo, el *porqué* de cada decisión y los comandos de Git listos.
>
> **Estado inicial ya preparado por Antigravity:**
> - ✅ Git inicializado en `main` con `.gitignore` (incluyendo `Antigravity/` para que esta guía no se versione).
> - ✅ Las 14 imágenes optimizadas a `.webp` en `public/images/photo-01.webp` … `photo-14.webp` (`2.27 MB` → `1.66 MB`, `-26.8%`). Originales respaldados en `Antigravity/originals/`.
> - ✅ Tu logo movido a `public/headerlogo-circle.svg`.
>
> **Referencias del experimento:**
> - Autoría del experimento: [CODE ATD](https://codeatd.dev/)
> - Librería original: [`antfu/img-auto-parallax`](https://github.com/antfu/img-auto-parallax) · [Sitio oficial](https://img-auto-parallax.vercel.app/)

---

### 🧭 Decisiones (con su porqué)

| Tema | Decisión | Por qué |
| :--- | :--- | :--- |
| **Stack** | Vue 3 (`<script setup>` JS) · Vite · Tailwind CSS v4 · `img-auto-parallax` · `swiper` | 100% alineado con tu avance en Vue 3 (sin meter Pinia ni Vue Router innecesarios). |
| **WebComponent en Vue** | `isCustomElement: (tag) => tag === 'img-auto-parallax'` en `vite.config.js` | Sin esto, Vue intenta buscar un componente `.vue` llamado `img-auto-parallax` y lanza warnings en consola. |
| **Imágenes `.webp` en `public/`** | 14 `.webp` pre-optimizadas con `width`/`height` en `src/data/photos.js` | Vue con Vite puro no trae `<Picture />` como Astro; además `<img-auto-parallax>` lee la imagen para procesarla en WebGPU. Servir `.webp` desde `public/images/` es rápido y limpio. |
| **Animación `width` del visor** | `frameWidth` calculado por `computed` según el ratio de la foto activa + `transition-[width] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]` | Replica el cambio fluido horizontal ↔ vertical del sitio oficial al pasar de slide. |
| **Swiper con `EffectFade` + `simulateTouch: false`** | Crossfade suave + dots tipo píldora + navegación por teclado/dots en desktop y swipe en táctil | Evita que mover el ratón para ver el parallax arrastre el slider, y el crossfade hace que la transición de `width` se vea impecable. |
| **Rendimiento GPU** | Montar `<img-auto-parallax>` solo en el slide activo (`v-if="index === activeIndex"`) | Evita lanzar 14 estimaciones de profundidad en WebGPU a la vez; mantiene 60 fps reales. |
| **Efectos Breakdown** | **Parallax** (`strength="0.06"`, `focus-depth="0.5"`, `idle="sway"`) + **Focus** (`focus-blur="0.4"`, `focus-blur-on="hover"`, `smoothing="300"`) + 2 toggles en vivo | Aplica las capas `03 parallax` y `04 focus` de `#breakdown` y te permite demostrar el antes/después en redes sociales. |
| **Header del visor sin solapamiento** | `flex items-center justify-between gap-2` + `truncate` en el código + `shrink-0` en `● live` | Corrige el solapamiento que ocurre en fotos muy estrechas/verticales. |

---

### 📚 Conexión con tu curso de Vue 3 (Notion)
Todo lo que vas a escribir refuerza lo que ya viste en *Vue.js 3 - La Guía Completa*:
- **Sección 3 (*GuitarLA*):** `<script setup>`, `ref`, `v-for`, `v-bind` (`:`), eventos `@click`, `defineProps`, `defineEmits` y deploy en Netlify (lección 30).
- **Sección 4 (*Administrador de Pacientes*):** Configuración de **Tailwind CSS v4** con `@tailwindcss/vite` (lección 3) y emisión de eventos hijo → padre (lección 18).
- **Sección 5 (*Administrador de Gastos*):** `computed`, `<style scoped>` + CSS global y renderizado condicional con `v-if`.
- **Nuevo hoy (2 cosas puntuales):** `isCustomElement` para usar WebComponents nativos en Vue y el componente `<Swiper>` / `<SwiperSlide>` de `swiper/vue`.

---

## 📑 Índice de pasos

| Paso | Rama | Estado | Qué |
| :--- | :--- | :---: | :--- |
| **P0** | `main` | ⬜ | Crear proyecto Vite + Vue, instalar dependencias y primer commit |
| **P1** | `feat/setup-config` | ⬜ | Configurar `vite.config.js`, Google Fonts, Tailwind v4 `@theme` y `src/data/photos.js` |
| **P2** | `feat/header` | ⬜ | `AppHeader.vue` (logo CODE ATD + créditos a `antfu/img-auto-parallax`) |
| **P3** | `feat/hero-slider` | ⬜ | `HeroIntro.vue` (título + toggles) y `ParallaxSlider.vue` (Swiper + animación `width` + `<img-auto-parallax>`) |
| **P4** | `feat/polish` | ⬜ | Integrar en `App.vue`, footer minimalista de créditos y revisión responsive |
| **P5** | `main` | ⬜ | Checklist final, `pnpm build` y deploy en Netlify / Vercel |

---

## 🛠️ P0: Crear el proyecto e instalar dependencias (`main`)

Abre tu terminal en `C:\Users\codea\Downloads\CODE ATD\Study\IA\img auto parallax` y crea el proyecto **en esta misma carpeta**:

```bash
pnpm create vite . --template vue
```

> [!NOTE]
> Como ya existen `public/`, `Antigravity/` y `.gitignore`, Vite te preguntará qué hacer con los archivos existentes: elige **"Ignore files and continue"** (NO borres los archivos para conservar `public/images/`, `public/headerlogo-circle.svg` y `Antigravity/guide.md`).

Si Vite sobrescribió `.gitignore`, vuelve a asegurarte de que la última línea sea `Antigravity/` antes de hacer commit.

Ahora instala las dependencias del proyecto:

```bash
pnpm install
pnpm add img-auto-parallax swiper
pnpm add -D tailwindcss @tailwindcss/vite
```

Limpia los archivos de ejemplo que trae la plantilla de Vite (`src/components/HelloWorld.vue`, `src/assets/vue.svg`, `public/vite.svg` si existen) y haz el primer commit en `main`:

```bash
git add .
git commit -m "chore: scaffold vite vue project with tailwind, swiper and img-auto-parallax"
```

---

## 🛠️ P1: Configuración base, fuentes y datos (`feat/setup-config`)

Crea la rama:

```bash
git checkout -b feat/setup-config
```

### 1.1 Editar `vite.config.js`
Aquí activamos Tailwind v4 (`@tailwindcss/vite`) y le avisamos a Vue que `<img-auto-parallax>` es un **WebComponent nativo** (`isCustomElement`).

```js
import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [
    vue({
      template: {
        compilerOptions: {
          // Evita el warning "Failed to resolve component" con el WebComponent
          isCustomElement: (tag) => tag === 'img-auto-parallax',
        },
      },
    }),
    tailwindcss(),
  ],
})
```

### 1.2 Editar `index.html`
Cargamos **Instrument Serif** (títulos), **Inter** (body) y **JetBrains Mono** (barra de código del visor) desde Google Fonts, y usamos tu logo como favicon.

```html
<!doctype html>
<html lang="es" class="dark">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <link rel="icon" type="image/svg+xml" href="/headerlogo-circle.svg" />
    <title>img-auto-parallax · Experimento Vue 3 | CODE ATD</title>
    <meta
      name="description"
      content="Experimento interactivo con img-auto-parallax, Vue 3, Swiper.js y Tailwind CSS v4 por CODE ATD."
    />

    <!-- Google Fonts: Instrument Serif, Inter y JetBrains Mono -->
    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
    <link
      href="https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=Inter:wght@400;500;600&family=JetBrains+Mono:wght@400;500&display=swap"
      rel="stylesheet"
    />
  </head>
  <body class="bg-[#070707] text-neutral-100 antialiased selection:bg-[#f1bd19]/30 selection:text-white">
    <div id="app"></div>
    <script type="module" src="/src/main.js"></script>
  </body>
</html>
```

### 1.3 Crear/editar `src/style.css`
Definimos los tokens de fuentes en `@theme` (Tailwind CSS v4) y estilos mínimos para los dots de Swiper.

```css
@import "tailwindcss";

@theme {
  --font-serif: "Instrument Serif", ui-serif, Georgia, serif;
  --font-sans: "Inter", ui-sans-serif, system-ui, sans-serif;
  --font-mono: "JetBrains Mono", ui-monospace, SFMono-Regular, monospace;
  --color-brand: #f1bd19;
}

/* Paginación de Swiper estilo píldora (como img-auto-parallax.vercel.app) */
.parallax-pagination {
  display: flex;
  align-items: center;
  justify-content: center;
  flex-wrap: wrap;
  gap: 0.4rem;
}

.parallax-pagination .swiper-pagination-bullet {
  width: 6px;
  height: 6px;
  margin: 0 !important;
  border-radius: 9999px;
  background-color: rgba(255, 255, 255, 0.28);
  opacity: 1;
  cursor: pointer;
  transition: width 300ms ease, background-color 300ms ease;
}

.parallax-pagination .swiper-pagination-bullet:hover {
  background-color: rgba(255, 255, 255, 0.55);
}

.parallax-pagination .swiper-pagination-bullet-active {
  width: 22px;
  background-color: #ffffff;
}
```

### 1.4 Editar `src/main.js`
Importamos `img-auto-parallax/define` una sola vez al arrancar la app para registrar el WebComponent globalmente, además de los estilos de Swiper.

```js
import { createApp } from 'vue'
import 'img-auto-parallax/define'
import 'swiper/css'
import 'swiper/css/effect-fade'
import './style.css'
import App from './App.vue'

createApp(App).mount('#app')
```

### 1.5 Crear `src/data/photos.js`
Tus 14 fotos ya optimizadas en `public/images/`, ordenadas alternando horizontales y verticales al inicio para lucir la animación de `width` desde el primer cambio de slide.

```js
export const photos = [
  { id: 1,  src: '/images/photo-01.webp', filename: 'photo-01.webp', alt: 'Escena horizontal 01', width: 1600, height: 1067 },
  { id: 2,  src: '/images/photo-02.webp', filename: 'photo-02.webp', alt: 'Escena vertical 02',   width: 736,  height: 1308 },
  { id: 3,  src: '/images/photo-03.webp', filename: 'photo-03.webp', alt: 'Escena horizontal 03', width: 1600, height: 1067 },
  { id: 4,  src: '/images/photo-04.webp', filename: 'photo-04.webp', alt: 'Escena vertical 04',   width: 736,  height: 1309 },
  { id: 5,  src: '/images/photo-05.webp', filename: 'photo-05.webp', alt: 'Escena horizontal 05', width: 626,  height: 417  },
  { id: 6,  src: '/images/photo-06.webp', filename: 'photo-06.webp', alt: 'Escena vertical 06',   width: 675,  height: 1200 },
  { id: 7,  src: '/images/photo-07.webp', filename: 'photo-07.webp', alt: 'Escena horizontal 07', width: 735,  height: 415  },
  { id: 8,  src: '/images/photo-08.webp', filename: 'photo-08.webp', alt: 'Escena vertical 08',   width: 675,  height: 1200 },
  { id: 9,  src: '/images/photo-09.webp', filename: 'photo-09.webp', alt: 'Escena vertical 09',   width: 480,  height: 860  },
  { id: 10, src: '/images/photo-10.webp', filename: 'photo-10.webp', alt: 'Escena vertical 10',   width: 736,  height: 1591 },
  { id: 11, src: '/images/photo-11.webp', filename: 'photo-11.webp', alt: 'Escena vertical 11',   width: 736,  height: 1308 },
  { id: 12, src: '/images/photo-12.webp', filename: 'photo-12.webp', alt: 'Escena vertical 12',   width: 736,  height: 1313 },
  { id: 13, src: '/images/photo-13.webp', filename: 'photo-13.webp', alt: 'Escena vertical 13',   width: 624,  height: 1024 },
  { id: 14, src: '/images/photo-14.webp', filename: 'photo-14.webp', alt: 'Escena vertical 14',   width: 736,  height: 1314 },
]
```

> [!TIP]
> Puedes editar los textos `alt` cuando quieras para describir mejor cada foto real (accesibilidad + SEO).

### Commit y merge de P1

```bash
git add vite.config.js index.html src/style.css src/main.js src/data/photos.js
git commit -m "feat(config): configure custom element, fonts, tailwind theme and photo dataset"
git checkout main
git merge --no-ff feat/setup-config -m "merge: feat/setup-config"
git branch -d feat/setup-config
```

---

## 🛠️ P2: Header (`feat/header`)

Crea la rama:

```bash
git checkout -b feat/header
```

### 2.1 Crear `src/components/AppHeader.vue`
Un header limpio con tu logo enlazando a [CODE ATD](https://codeatd.dev/), el nombre del experimento y enlace directo al repositorio oficial de Anthony Fu.

```vue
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
      <!-- Marca CODE ATD + título del experimento -->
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

      <!-- Links de referencia al creador original -->
      <nav aria-label="Referencias del proyecto" class="flex items-center gap-4 sm:gap-6">
        <a
          v-for="link in links"
          :key="link.href"
          :href="link.href"
          target="_blank"
          rel="noopener noreferrer"
          class="text-xs text-neutral-400 transition-colors hover:text-white sm:text-sm"
        >
          {{ link.label }}
        </a>
      </nav>
    </div>
  </header>
</template>
```

### Commit y merge de P2

```bash
git add src/components/AppHeader.vue
git commit -m "feat(header): add minimal header with CODE ATD brand and antfu repo links"
git checkout main
git merge --no-ff feat/header -m "merge: feat/header"
git branch -d feat/header
```

---

## 🛠️ P3: Hero + Slider dinámico adaptable (`feat/hero-slider`)

Crea la rama:

```bash
git checkout -b feat/hero-slider
```

### 3.1 Crear `src/components/HeroIntro.vue`
Columna izquierda del Hero: título con **Instrument Serif**, descripción con `text-pretty`, los **2 toggles en vivo** (`Parallax` y `Focus Blur`) emitiendo eventos al padre (`defineEmits`, como en la Sección 4 de tu curso), y los botones de acción a tu web y al repo de Anthony Fu.

```vue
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
    <!-- Badge de experimento -->
    <span
      class="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 font-mono text-xs text-neutral-300"
    >
      <span class="size-1.5 rounded-full bg-brand" aria-hidden="true" />
      Experimento · Vue 3 + WebGPU
    </span>

    <!-- Título en Instrument Serif -->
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

    <!-- Toggles en vivo para demostrar Parallax y Focus -->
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
          Focus Blur
          <span class="font-mono text-[10px] opacity-65">hover</span>
        </button>
      </div>
    </div>

    <!-- CTAs -->
    <div class="flex flex-wrap items-center gap-3">
      <a
        href="https://github.com/antfu/img-auto-parallax"
        target="_blank"
        rel="noopener noreferrer"
        class="inline-flex items-center gap-2 rounded-lg bg-white px-4 py-2.5 text-sm font-medium text-neutral-950 transition-colors hover:bg-neutral-200"
      >
        Ver repo de antfu
        <span aria-hidden="true">→</span>
      </a>
      <a
        href="https://codeatd.dev/"
        target="_blank"
        rel="noopener noreferrer"
        class="inline-flex items-center gap-2 rounded-lg border border-white/15 bg-white/5 px-4 py-2.5 text-sm font-medium text-neutral-200 transition-colors hover:border-brand/50 hover:text-white"
      >
        Hecho por CODE ATD
      </a>
    </div>
  </div>
</template>
```

### 3.2 Crear `src/components/ParallaxSlider.vue`
El corazón del experimento. Fíjate en los 4 trucos clave que lleva:
1. **`frameWidth` (computed):** Toma el `width / height` de la foto activa y calcula el ancho ideal para una altura fija de escenario (`STAGE_HEIGHT = 480`), limitado entre `280px` (verticales) y `640px` (horizontales).
2. **`transition-[width] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]`:** Cuando cambias de una foto horizontal a una vertical (o viceversa), el marco se encoge o ensancha con una animación fluida idéntica al sitio original.
3. **`v-if="index === activeIndex"`:** Solo el slide visible monta `<img-auto-parallax>`, evitando que la GPU procese 14 mapas de profundidad al mismo tiempo.
4. **`EffectFade` + `simulateTouch: false`:** En desktop el ratón mueve el parallax sin arrastrar el slider; cambias con los dots tipo píldora, las flechas sutiles o las teclas `←` / `→` (en móvil el swipe táctil funciona normal).

```vue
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

      <!-- Slider Swiper con crossfade para acompañar el cambio de width -->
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
            <!-- Solo el slide activo monta el WebComponent para cuidar la GPU -->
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

    <!-- Controles inferiores: flechas sutiles + dots de Swiper -->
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

    <!-- Pie sutil con contador y ayuda -->
    <p class="font-mono text-[11px] text-neutral-500">
      {{ activeIndex + 1 }} / {{ photos.length }} · mueve el cursor sobre la imagen
    </p>
  </div>
</template>
```

### Commit y merge de P3

```bash
git add src/components/HeroIntro.vue src/components/ParallaxSlider.vue
git commit -m "feat(hero): add hero intro with effect toggles and adaptive width parallax slider"
git checkout main
git merge --no-ff feat/hero-slider -m "merge: feat/hero-slider"
git branch -d feat/hero-slider
```

---

## 🛠️ P4: Integrar en `App.vue` + pulido (`feat/polish`)

Crea la rama:

```bash
git checkout -b feat/polish
```

### 4.1 Editar `src/App.vue`
Conectamos `AppHeader`, `HeroIntro`, `ParallaxSlider` y un footer de una sola línea con los créditos a **CODE ATD** y **Anthony Fu**.

```vue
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
          class="text-neutral-300 underline decoration-white/20 underline-offset-4 transition-colors hover:text-brand"
        >
          CODE ATD
        </a>
        <span aria-hidden="true">·</span>
        <span>WebComponent creado por</span>
        <a
          href="https://github.com/antfu/img-auto-parallax"
          target="_blank"
          rel="noopener noreferrer"
          class="text-neutral-300 underline decoration-white/20 underline-offset-4 transition-colors hover:text-white"
        >
          Anthony Fu (antfu/img-auto-parallax)
        </a>
      </div>
    </footer>
  </div>
</template>
```

### Commit y merge de P4

```bash
git add src/App.vue
git commit -m "feat(app): assemble hero, adaptive parallax slider and attribution footer"
git checkout main
git merge --no-ff feat/polish -m "merge: feat/polish"
git branch -d feat/polish
```

---

## 🧪 P5: Checklist de verificación y Deploy

Arranca el servidor local:

```bash
pnpm dev
```

Verifica punto por punto:
- [ ] **Consola limpia:** Sin warnings de `Failed to resolve component: img-auto-parallax`.
- [ ] **Animación `width` del visor:** Al pasar del slide 1 (horizontal) al slide 2 (vertical) y luego al 3 (horizontal), el contenedor se estrecha y ensancha suavemente sin saltos.
- [ ] **Barra superior del visor:** `<img-auto-parallax src="/photo-XX.webp" />` nunca se solapa con `● live`, ni siquiera en fotos verticales o en móvil (`375px`).
- [ ] **Parallax + Focus:** Al mover el cursor sobre la foto activa se nota la profundidad 3D (`strength="0.06"`) y el desenfoque fuera del punto bajo el puntero (`focus-blur="0.4"`). En reposo se balancea sutilmente (`idle="sway"`).
- [ ] **Toggles en vivo:** Al desactivar **Parallax** o **Focus Blur**, el cambio se refleja al instante en la imagen activa.
- [ ] **Teclado y móvil:** Flechas `←` / `→` del teclado y dots funcionan en desktop; swipe táctil funciona en móvil.
- [ ] **Créditos:** Los enlaces a [codeatd.dev](https://codeatd.dev/) y [github.com/antfu/img-auto-parallax](https://github.com/antfu/img-auto-parallax) abren en nueva pestaña.

### Build de producción y vista previa

```bash
pnpm build
pnpm preview
```

### Deploy rápido para compartir en redes
Sube tu repo a GitHub y conéctalo a **Netlify** (como hiciste en la Sección 3, lección 30 de tu curso) o **Vercel**:
- **Build command:** `pnpm build`
- **Publish directory:** `dist`
