# v-yo-throttle-click 节流点击

为 `click` 事件添加节流：连续点击时，只在节流窗口结束后执行一次回调。

## 使用方式

```vue
<button v-yo-throttle-click="{ time: 500, handler: onTap }">提交</button>
```

完整注册：

```ts
import YoUI from '@voyo/yo-ui'
app.use(YoUI)  // 自动注册 v-yo-throttle-click
```

按需：

```ts
import { vThrottleClick } from '@voyo/yo-ui'
app.directive('yo-throttle-click', vThrottleClick)
```

## 指令参数

```ts
type ThrottleTimeParams = {
  time?: number        // 节流窗口，默认 300ms
  handler: (e: Event) => void
}
```

## 特性

- 仅在 `mounted` 时绑定 `click` 监听
- 适用移动端 + PC 统一处理
- 与原生 `@click` 不冲突，可同时使用