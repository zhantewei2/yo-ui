import { defineConfig } from 'vitest/config'
import vue from '@vitejs/plugin-vue'
import { fileURLToPath } from 'node:url'

export default defineConfig({
  root: fileURLToPath(new URL('.', import.meta.url)),
  plugins: [vue()],
  test: {
    environment: 'jsdom',
    globals: true,
    include: ['yo-select.spec.ts', 'yo-input.spec.ts'],
    setupFiles: ['./vitest.setup.ts'],
  },
})
