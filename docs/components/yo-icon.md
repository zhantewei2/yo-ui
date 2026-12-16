# YoIcon 图标组件

每个图标一个独立组件，按需 import，未用到的会被 tree-shake 摇掉。

组件由 `scripts/build-icons.mjs` 批量生成：源码是 `src/components/yo-icon/svg/` 下的 svg 资源，
新增图标只需丢文件 + 跑一次 `npm run icons`，不用手写组件。

## 使用方式

图标组件**不在 `app.use(YoUI)` 的全局注册范围内**（注册了就没法按需摇树），需要自己局部注册：

```ts
import { createApp } from 'vue'
import { YoIconClose, YoIconCheck } from '@voyo/yo-ui'

const app = createApp(App)
app.component('yo-icon-close', YoIconClose)
app.component('yo-icon-check', YoIconCheck)
```

也可以直接当组件用（`<script setup>`）：

```vue
<script setup lang="ts">
import { YoIconClose } from '@voyo/yo-ui'
</script>

<template>
  <YoIconClose size="large" />
</template>
```

## 可用图标

| 组件 | 标签 | 说明 |
|---|---|---|
| `YoIconArrowDown` | `<yo-icon-arrow-down>` | 下箭头 |
| `YoIconCalendar01` | `<yo-icon-calendar01>` | 日历 |
| `YoIconCar` | `<yo-icon-car>` | 汽车 |
| `YoIconChart01` | `<yo-icon-chart01>` | 柱状图 |
| `YoIconCheck` | `<yo-icon-check>` | 对勾 |
| `YoIconClose` | `<yo-icon-close>` | 关闭 |
| `YoIconCorrect01` | `<yo-icon-correct01>` | 圆形对勾 |
| `YoIconCorrect02` | `<yo-icon-correct02>` | 方框对勾 |
| `YoIconDoctor01` | `<yo-icon-doctor01>` | 堆叠图层 |
| `YoIconDocument01` | `<yo-icon-document01>` | 文档 |
| `YoIconDocument02` | `<yo-icon-document02>` | 文档 |
| `YoIconDownload01` | `<yo-icon-download01>` | 下载 |
| `YoIconEyes01` | `<yo-icon-eyes01>` | 眼睛 |
| `YoIconFinancing01` | `<yo-icon-financing01>` | 人民币 |
| `YoIconHome` | `<yo-icon-home>` | 首页（= `house01`） |
| `YoIconHouse01` | `<yo-icon-house01>` | 房屋 |
| `YoIconHouse02` | `<yo-icon-house02>` | 房屋 |
| `YoIconHouse03` | `<yo-icon-house03>` | 建筑 |
| `YoIconLibrary01` | `<yo-icon-library01>` | 数据库 |
| `YoIconPen01` | `<yo-icon-pen01>` | 笔 |
| `YoIconPen02` | `<yo-icon-pen02>` | 编辑 |
| `YoIconPlusSign01` | `<yo-icon-plus-sign01>` | 加号 |
| `YoIconRise01` | `<yo-icon-rise01>` | 上升趋势 |
| `YoIconSearch01` | `<yo-icon-search01>` | 搜索 |
| `YoIconSearch02` | `<yo-icon-search02>` | 筛选 |
| `YoIconShortLeftArrow01` | `<yo-icon-short-left-arrow01>` | 左箭头 |
| `YoIconSun01` | `<yo-icon-sun01>` | 太阳 |
| `YoIconWarning01` | `<yo-icon-warning01>` | 警告 |

> `YoIconHome` 与 `YoIconHouse01` 图形相同：`home` 是原有组件名，保留兼容，`house01` 为合集原名。

## 新增图标

1. 把 iconfont 导出的 svg 放进 `src/components/yo-icon/svg/`，文件名即图标名（如 `star.svg` → `YoIconStar`）
2. 执行 `npm run icons`

脚本按文件名生成 `src/components/yo-icon/yo-icon.ts`：

```ts
import starIcon from './svg/star.svg?icon'

export const YoIconStar = /* @__PURE__ */ createIcon('star', starIcon)
```

组件名、class（`yo-icon yo-icon-star`）、`yoIcons` 映射表全部自动带上，无需改任何其它文件。

svg 的解析在构建时完成（`scripts/vite-plugin-yo-icon.mjs`）：`?icon` 导入会返回
`{ viewBox, inner }` —— 剥掉外层 `<svg>`、去 `<?xml?>` / DOCTYPE / 编辑器残留属性 / 写死的颜色 fill，
内部内容直接 inner 进组件渲染的 `<svg>`。**源 svg 文件保持原样，不会被改写**。

所有图标组件共用同一份 props 声明（`src/components/yo-icon/icon-props.ts`），
由 `createIcon()` 工厂统一继承，生成脚本不会为单个图标写 props。

## 动态取用

需要按名字动态渲染时用全量图标表：

```ts
import { yoIcons } from '@voyo/yo-ui'

const component = yoIcons['star']
```

> `yoIcons` 引用了全部图标，只有动态场景才用它；按需引用单个组件仍可被 tree-shake 摇掉。

## Props

| Prop | 类型 | 默认值 | 说明 |
|---|---|---|---|
| `size` | `'mini' \| 'small' \| 'now' \| 'medium' \| 'strong' \| 'large'` | - | 尺寸套系，与 `yo-btn` / `yo-input` 对齐 |

## Events

无。

## Slots

无。

## 颜色

图标颜色由 CSS 变量 `--yo-icon-color` 控制，默认 `currentColor`（跟随文字色）：

```css
.my-toolbar {
  --yo-icon-color: #ee0a24;
}
```

也可以直接用 `color` 间接控制（因为默认是 `currentColor`），或用 `style="fill: red"` 覆盖单个图标。

## 尺寸

`size` 属性映射到 `__size-*` 类，实际字号取自 `--size-mini` … `--size-large`；图标宽高为 `1em`，跟随字号缩放。

不传 `size` 时按父级 `font-size` 渲染。

## 类型

```ts
import type { IconProps, IconSize } from '@voyo/yo-ui'
```

## 特性

- 纯 SVG，无字体下载、无图标闪烁
- 颜色跟随主题变量，多色/换色自由
- 每个图标独立模块，消费方不用到的会被 tree-shake 摇掉
- 组件由脚本批量生成，新增图标只加 svg 资源
