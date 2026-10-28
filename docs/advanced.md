# 高级能力

非通用 UI 的能力合集：Markdown 流式渲染、Swiper 控制器、手势监听。

## MdRender — Markdown 渲染

支持流式输出的 Markdown 渲染组件，基于 `marked` + `posthtml-parser`。

```vue
<md-render :md="content" :chatting="streaming" :think="thinking" />
```

### Props

| Prop | 类型 | 说明 |
|---|---|---|
| `md` | `string` | Markdown 源文本 |
| `chatting` | `boolean` | 是否处于流式输出中（驱动最后块动画） |
| `think` | `boolean` | 渲染思考态样式（`render-think` 类） |

### 特性

- HTML → VNode 直转，绕过 `v-html`
- `chatting` 模式按"最后块"标记并允许替换
- 内部 `provide` 注入图片信息收集容器

## Swiper — 轮播控制器

横向轮播控制器，**非组件**，是控制类。绑定容器与子元素后提供手势 / 动效 / 索引回调。

```ts
import { Swiper } from '@voyo/yo-ui'

const swiper = new Swiper({
  onIndexChange: (i) => console.log('index ->', i),
  onScrollChange: (pos) => {},
  containerVwWidth: undefined, // 用 vw 作为单位时传入
})

swiper.boundContainer(containerEl)
swiper.boundChildren([
  { el: el1 },
  { el: el2 },
  { el: el3, preventAnimate: true },
])

swiper.scrollToIndex(2)   // 动效滚动到第 2 个
swiper.toIndex(1)          // 直接跳到第 1 个（无动画）
swiper.stop()
```

### `SwiperParams`

| 字段 | 类型 | 说明 |
|---|---|---|
| `onIndexChange` | `(i: number) => void` | 索引变化回调 |
| `onScrollChange` | `(pos: number) => void` | 滚动位置回调 |
| `containerVwWidth` | `number` | 使用 vw 单位时容器宽度 |

### 主要方法

| 方法 | 说明 |
|---|---|
| `boundContainer(el)` | 绑定容器并挂载横向手势 |
| `boundChildren(list)` | 绑定子项并计算坐标 |
| `scroll(pos, forbidTransition?)` | 直接滚动到位置 |
| `scrollToIndex(i)` | 动效滚动到第 i 项 |
| `toIndex(i, scroll?, restorePreventScroll?)` | 直接跳索引（可选滚动） |
| `preventScroll()` / `clearAndPreventScroll()` / `initAndShouldScroll()` | 滚动控制 |
| `watchContainerResize()` | 容器尺寸监听（vw 模式自动开启） |

## 手势监听

底层基于 `touch.ts` 的指针事件封装，独立导出。

```ts
import { horizontalTouch, verticalTouch, touch } from '@voyo/yo-ui'

horizontalTouch({
  element: el,
  moment: true,
  forbidPointFine: true,
  begin: (o) => {},
  move: (o) => { /* o.disX / o.perX */ },
  end: (o) => { /* o.momentSpeed */ },
})
```

| 名称 | 用途 |
|---|---|
| `touch(opts)` | 通用触摸：begin / move / end |
| `horizontalTouch(opts)` | 横向手势封装 |
| `verticalTouch(opts)` | 纵向手势封装 |
| `forwardTouch(...)` | 透传转发 |
| `Moment` | 速度采样类型 |

`opts.moment = true` 时会在 `end` 阶段附带 `momentSpeed`，用于惯性滑动判断。