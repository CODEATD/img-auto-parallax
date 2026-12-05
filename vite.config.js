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