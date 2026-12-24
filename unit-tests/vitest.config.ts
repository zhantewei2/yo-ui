import { defineConfig } from 'vitest/config'
import vue from '@vitejs/plugin-vue'
import { fileURLToPath } from 'node:url'
import { yoIconRawPlugin } from '../scripts/vite-plugin-yo-icon.mjs'

export default defineConfig({
  root: fileURLToPath(new URL('.', import.meta.url)),
  plugins: [vue(), yoIconRawPlugin],
  test: {
    environment: 'jsdom',
    globals: true,
    include: ['yo-select.spec.ts', 'yo-input.spec.ts', 'yo-drawer.spec.ts', 'yo-icon.spec.ts', 'yo-esc-close.spec.ts', 'yo-select-cascader.spec.ts'],
    setupFiles: ['./vitest.setup.ts'],
  },
})
