# YoToast 轻提示

底部轻量提示，通常通过命令式 `toast()` 调用显示。

## 使用方式

模板直接挂载组件即可，**实际显示由 `toast()` 函数触发**：

```vue
<template>
  <yo-toast />
</template>
```

```ts
import { toast } from '@voyo/yo-ui'

toast('操作成功')
toast('<strong>支持 HTML</strong>', 3000)
```

## 命令式 API

| 函数 | 签名 | 说明 |
|---|---|---|
| `toast(msg, duration?)` | `(string, number?) => void` | 显示轻提示，支持 HTML，`duration` 默认 2000ms |
| `toastSuccess(msg, duration?)` | `(string, number?) => void` | 预设成功图标，HTML 包裹 msg |

## Props

无 Props，组件仅渲染来自 `toastSubject` 的消息队列。

## 特性

- 多条消息堆叠 + 渐入渐出
- 内容支持 HTML（`v-html`）
- 队列自动按 `duration` 清理
- 不需要 slot