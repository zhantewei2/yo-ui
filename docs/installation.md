# @voyo/yo-ui 安装与初始化

## 安装

```bash
# pnpm
pnpm add @voyo/yo-ui

# npm
npm install @voyo/yo-ui

# yarn
yarn add @voyo/yo-ui
```

依赖：`vue@^3.5.0`，样式依赖 `@voyo/new-core-style`（已自动安装）。

> `MdRender` 依赖 `marked` / `posthtml-parser`，二者也已作为 `dependencies` 自动安装；在不自动装依赖的环境（严格 pnpm、镜像源）请手动 `npm i marked posthtml-parser`。

## 加载样式

**只需引入一处**，三选一（详见 [styles.md 样式与主题](./styles.md)）：

```ts
// 方式一：预编译 CSS（推荐，零配置）
import '@voyo/yo-ui/style.css'

// 方式二：SCSS 源码（需要自己编译样式时）
import '@voyo/yo-ui/style.scss'
```

## 完整注册

```ts
// main.ts
import { createApp } from 'vue'
import YoUI from '@voyo/yo-ui'
import '@voyo/yo-ui/style.css'
import App from './App.vue'

const app = createApp(App)
app.use(YoUI)
app.mount('#app')
```

`app.use(YoUI)` 会自动注册全部组件与指令：

| 注册名 | 类型 | 来源 |
|---|---|---|
| `yo-btn` | component | YoBtn |
| `yo-input` | component | YoInput |
| `yo-checkbox` | component | YoCheckbox |
| `yo-dropdown` | component | YoDropdown |
| `yo-select` | component | YoSelect |
| `yo-select-cascader` | component | YoSelectCascader |
| `yo-option` | component | YoOption |
| `yo-modal` | component | YoModal |
| `yo-drawer` | component | YoDrawer |
| `yo-snack` | component | YoSnack |
| `yo-toast` | component | YoToast |
| `yo-img` | component | YoImg |
| `yo-confirm` | component | YoConfirm |
| `yo-card` | component | YoCard |
| `yo-card-header` | component | YoCardHeader |
| `yo-avatar` | component | YoAvatar |
| `yo-tag` | component | YoTag |
| `yo-badge` | component | YoBadge |
| `yo-divider` | component | YoDivider |
| `yo-loading` | component | YoLoading |
| `yo-empty` | component | YoEmpty |
| `md-render` | component | MdRender |
| `v-voyo-ripple` | directive | 波纹 |
| `v-yo-tooltip` | directive | 气泡 |
| `v-yo-throttle-click` | directive | 节流点击 |

> 图标组件（`YoIcon*`）**不在全局注册范围内**，按需 import 局部注册，见 [yo-icon.md](./components/yo-icon.md)。

## 按需引入

只打包用到的部分，适合优化体积的场景。

### 按需注册组件

```ts
import { YoBtn, YoModal } from '@voyo/yo-ui'

app.component('yo-btn', YoBtn)      // 自定义注册名
app.component('yo-modal', YoModal)
```

### 按需注册指令

指令导出名与注册名不同，模板里用的是注册名：

```ts
import { vRipple, vTooltip, vThrottleClick } from '@voyo/yo-ui'

app.directive('v-voyo-ripple', vRipple)
app.directive('v-yo-tooltip', vTooltip)
app.directive('v-yo-throttle-click', vThrottleClick)
```

```html
<div v-voyo-ripple>波纹</div>
<div v-yo-tooltip="内容">气泡</div>
```

### 命令式工具函数（无需注册）

需要在根模板挂载对应容器组件：

```vue
<template>
  <yo-toast />
  <yo-snack />
  <yo-confirm />
</template>
```

```ts
import { toast, toastSuccess, snack, yoConfirm } from '@voyo/yo-ui'

toast('操作成功')
snack({ message: '已保存', type: 'info' })
yoConfirm({
  html: '确认删除？',
  title: '删除',
  cb: async (ok) => { if (ok) console.log('已确认') },
})
```

详见 [utils.md 命令式工具函数](./utils.md)。

### 图标

```ts
import { YoIconClose } from '@voyo/yo-ui'

app.component('yo-icon-close', YoIconClose)
```

### 工具函数子路径

`src/utils` 下的工具函数还可通过独立子路径引入：

```ts
import { copyTextToClipboard, debounceTimeFactory } from '@voyo/yo-ui/utils'
```

## TypeScript

包自带类型，引入即得：

```ts
import type { SnackParams, SnackType, ConfirmParams, ColorType, IconSize } from '@voyo/yo-ui'
```

## Vite 打包提示

YoUI 默认 ESM 输出，Vite/Webpack/Rollup 现代打包器开箱即用。

`marked` / `posthtml-parser` 未打进产物，由使用方自行安装（见上文），这样不使用 `MdRender` 的项目不会为 markdown 解析器付出体积。

## 常见问题

**样式不生效？** 检查是否漏掉 `import '@voyo/yo-ui/style.css'`，且自己的 CSS 写在它之后。

**指令不生效？** `v-voyo-ripple` 等需 `app.use(YoUI)`，按需引入时请手动 `app.directive('v-voyo-ripple', vRipple)`。

**主题色未覆盖？** 见 [styles.md 覆盖 CSS 变量](./styles.md)。注意 `.voyo-btn`、`.yo-input` 在自身作用域内覆盖了圆角变量，改 `:root` 对它们无效，需针对组件选择器覆盖。

**找不到某个组件？** 组件清单见 [component-guide.md](./component-guide.md)。
