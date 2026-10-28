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

## 加载样式

二选一，**只需引入一处**。

### 全量样式（推荐）

```ts
// main.ts
import '@voyo/yo-ui/style.scss'
```

### 主题变量定制

需要覆盖主题色 / 圆角 / 阴影时，先引入变量再覆盖：

```scss
// styles/yo-ui-theme.scss
@use '@voyo/yo-ui/theme-vars.scss' as *;

:root {
  --yo-primary: #ff6b35;
  --yo-radius-btn: 12px;
}
```

## 完整注册

```ts
// main.ts
import { createApp } from 'vue'
import YoUI from '@voyo/yo-ui'
import '@voyo/yo-ui/style.scss'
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
| `yo-option` | component | YoOption |
| `yo-switch` | component | YoSwitch |
| `yo-modal` | component | YoModal |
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
| `v-voyo-ripple` | directive | 波纹 |
| `v-yo-tooltip` | directive | 气泡 |
| `v-yo-throttle-click` | directive | 节流点击 |

## 按需引入

只打包用到的部分，适合优化体积的场景。

### 按需注册组件

```ts
import { YoBtn, YoModal, useComponents } from '@voyo/yo-ui'

app.use(YoBtn)         // 注册单个组件
app.component('YoModal', YoModal)  // 自定义名
```

### 按需注册指令

```ts
import { vRipple, vTooltip } from '@voyo/yo-ui'

// 直接在模板用 v-ripple / v-tooltip
```

### 命令式工具函数（无需注册）

```ts
import { toast, snack, yoConfirm, toastSuccess } from '@voyo/yo-ui'

toast('操作成功')
snack({ msg: '已保存', type: 'success' })
yoConfirm({ title: '确认删除？' }).then(ok => { /* ... */ })
```

## TypeScript

包自带类型，引入即得：

```ts
import type { SnackParams, SnackType, ConfirmParams, ColorType } from '@voyo/yo-ui'
```

## Vite 打包提示

YoUI 默认 ESM 输出，Vite/Webpack/Rollup 现代打包器开箱即用。如需 UMD 版本，从 `@voyo/yo-ui` 的 `main` 字段进入。

## 常见问题

**样式不生效？** 检查是否漏掉 `import '@voyo/yo-ui/style.scss'`，且 `scss` loader 已配置。

**指令不生效？** `v-voyo-ripple` 等需 `app.use(YoUI)` 或单独 `useComponents(app)`，按需引入时请手动 `app.directive(...)`。

**主题色未覆盖？** SCSS 变量与 CSS 变量是两条链路，覆盖 CSS 变量 `:root` 选择器需放在样式表靠后位置。