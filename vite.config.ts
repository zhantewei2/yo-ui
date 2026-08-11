import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import { resolve } from 'node:path'

export default defineConfig({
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
    alias: {
      '@voyo/new-core-style': resolve(__dirname, 'new-core-style/lib'),
      '~@voyo': resolve(__dirname, 'new-core-style'),
    },
  },
})
