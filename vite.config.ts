import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import { resolve } from 'node:path'
import { yoIconRawPlugin } from './scripts/vite-plugin-yo-icon.mjs'

const libraryConfig = defineConfig({
  plugins: [vue(), yoIconRawPlugin],
  build: {
    lib: {
      entry: resolve(__dirname, 'src/index.ts'),
      name: 'YoUI',
      formats: ['es', 'umd'],
      fileName: (format) => format === 'umd' ? `yo-ui.umd.cjs` : `yo-ui.es.js`,
    },
    rollupOptions: {
      // vue 与 md 渲染链路的运行时依赖由使用方安装，避免打进库产物
      external: ['vue', 'marked', 'posthtml-parser'],
      output: {
        globals: { vue: 'Vue', marked: 'marked', 'posthtml-parser': 'posthtmlParser' },
        // SFC 里的 <style> 抽出的 css 单独命名，build-styles.mjs 会把它并进 style.css
        assetFileNames: (info) =>
          info.name?.endsWith('.css') ? 'components.css' : info.name as string,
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
  plugins: [vue(), yoIconRawPlugin],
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
    watch: {
      // playwright MCP 的截图/快照写入项目目录会触发 full-reload
      ignored: ['**/.playwright-mcp/**'],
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
