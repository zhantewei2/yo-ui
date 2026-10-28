import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import { resolve } from 'node:path'

const libraryConfig = defineConfig({
  plugins: [vue()],
  build: {
    lib: {
      entry: resolve(__dirname, 'src/index.ts'),
      name: 'YoUI',
      formats: ['es', 'umd'],
      fileName: (format) => format === 'umd' ? `yo-ui.umd.cjs` : `yo-ui.es.js`,
    },
    rollupOptions: {
      external: ['vue'],
      output: {
        globals: { vue: 'Vue' },
        assetFileNames: (info) =>
          info.name === 'style.css' ? 'style.css' : info.name as string,
      },
    },
    cssCodeSplit: false,
  },
  css: {
    preprocessorOptions: {
      scss: {
        api: 'modern-compiler',
      },
    },
  },
  resolve: {
    alias: {},
  },
})

const testConfig = defineConfig({
  root: 'test',
  base: './',
  plugins: [vue()],
  css: {
    preprocessorOptions: {
      scss: {
        api: 'modern-compiler',
        loadPaths: [
          resolve(__dirname, 'node_modules'),
          resolve(__dirname, 'styles'),
        ],
      },
    },
  },
  server: {
    port: 5180,
    host: true,
    open: false,
    fs: {
      allow: [resolve(__dirname)],
    },
  },
  preview: {
    port: 5180,
  },
})

export default defineConfig(({ command, mode }) => {
  if (command === 'build' && mode !== 'test') return libraryConfig
  return testConfig
})
