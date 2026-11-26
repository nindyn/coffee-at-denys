import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

export default defineConfig({
  // відносні шляхи, щоб зібраний сайт працював і в підпапці (наприклад, GitHub Pages)
  base: './',
  plugins: [vue()]
})
