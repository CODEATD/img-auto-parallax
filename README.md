# img-auto-parallax · Experimento Vue 3

Experimento interactivo creado por **[CODE ATD](https://codeatd.dev/)** que integra el WebComponent [`antfu/img-auto-parallax`](https://github.com/antfu/img-auto-parallax) con **Vue 3**, **Swiper.js**, **Tailwind CSS v4** y **Remix Icon**.

El objetivo es explorar la estimación de profundidad en tiempo real directamente en el navegador (WebGPU/WebGL) combinando **Parallax 3D** y **Focus Blur (depth-of-field)** sobre una galería de fotos horizontales y verticales cuyo visor se adapta suavemente al aspect ratio de cada imagen.

---

## ✨ Características

- **Parallax 3D en el dispositivo:** Desplazamiento por capas de profundidad (`strength="0.06"`, `focus-depth="0.5"`, `idle="sway"`).
- **Focus Blur interactivo:** Enfoque selectivo bajo el cursor (`focus-blur="0.4"`, `focus-blur-on="hover"`, `smoothing="300"`).
- **Toggles en vivo:** Controles en el Hero para activar o desactivar *Parallax* y *Focus Blur* al instante.
- **Visor adaptable sin temblor:** El contenedor calcula `width` y `height` exactos a partir del `aspectRatio` de la foto activa y anima ambos suavemente con CSS, mientras Swiper gestiona los dots tipo píldora, teclado (`←` / `→`) y swipe táctil.
- **Optimizado para GPU y red:** Las 14 imágenes están comprimidas en `.webp` y el WebComponent `<img-auto-parallax>` se monta únicamente en el slide activo (`v-if="index === activeIndex"`).

---

## 🛠️ Stack tecnológico

- **Framework:** [Vue 3](https://vuejs.org/) (Composition API · `<script setup>`) + [Vite](https://vite.dev/)
- **Estilos:** [Tailwind CSS v4](https://tailwindcss.com/) (`@tailwindcss/vite`)
- **Efecto 3D / Profundidad:** [`img-auto-parallax`](https://github.com/antfu/img-auto-parallax)
- **Slider:** [Swiper.js (`swiper/vue`)](https://swiperjs.com/vue)
- **Iconos:** [Remix Icon](https://remixicon.com/)
- **Tipografía:** `Instrument Serif` (títulos) · `Inter` (cuerpo) · `JetBrains Mono` (etiquetas técnicas)

---

## 📁 Arquitectura del proyecto

```text
img-auto-parallax/
├── public/
│   ├── headerlogo-circle.svg   # Logo circular CODE ATD (favicon y header)
│   └── images/                 # 14 fotografías optimizadas en formato .webp
├── src/
│   ├── components/
│   │   ├── AppHeader.vue       # Navegación minimalista con marca CODE ATD y enlaces
│   │   ├── HeroIntro.vue       # Título, descripción, toggles de efectos y CTAs
│   │   └── ParallaxSlider.vue  # Visor adaptable (width/height), Swiper y <img-auto-parallax>
│   ├── data/
│   │   └── photos.js           # Dataset con ruta, alt y dimensiones reales (width/height)
│   ├── App.vue                 # Layout principal, estado reactivo de toggles y footer
│   ├── main.js                 # Registro global de img-auto-parallax/define, Remix Icon y Swiper
│   └── style.css               # Tokens @theme de Tailwind v4, crossfade estable y dots
├── index.html                  # Carga de Google Fonts y metadatos
└── vite.config.js              # Plugin Vue con isCustomElement + @tailwindcss/vite
```

### Notas técnicas clave
1. **WebComponent nativo en Vue:** En `vite.config.js` se configura `compilerOptions.isCustomElement: (tag) => tag === 'img-auto-parallax'` para que Vue no intente resolverlo como componente SFC.
2. **Transición fluida sin jitter:** Los slides de `.parallax-swiper` se apilan en `position: absolute; inset: 0; transform: none !important` con crossfade por `opacity`, evitando que los recálculos de `translate3d` de Swiper choquen con la animación CSS de `width` y `height` del contenedor.

---

## 🚀 Instalación y uso local

Requiere **Node.js 20+** y **pnpm**.

```bash
# 1. Clonar el repositorio
git clone https://github.com/CODEATD/img-auto-parallax.git
cd img-auto-parallax

# 2. Instalar dependencias
pnpm install

# 3. Ejecutar en desarrollo
pnpm dev

# 4. Compilar para producción y previsualizar
pnpm build
pnpm preview
```

---

## 🙌 Créditos

- **Experimento y desarrollo UI:** [CODE ATD](https://codeatd.dev/)
- **WebComponent original:** [Anthony Fu — `antfu/img-auto-parallax`](https://github.com/antfu/img-auto-parallax) ([demo oficial](https://img-auto-parallax.vercel.app/))
