/// <reference types="vite/client" />

declare module '*.vue' {
  import type { DefineComponent } from 'vue'
  const component: DefineComponent<{}, {}, any>
  export default component
}

// yo-icon 的 svg 导入：由 vite 插件解析，返回 viewBox 与内部内容
declare module '*.svg?icon' {
  const icon: { viewBox: string; inner: string }
  export default icon
}
