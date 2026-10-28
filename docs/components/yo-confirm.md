# YoConfirm 确认框

确认对话框，由 `yoConfirm()` 命令式函数触发。

## 使用方式

```vue
<template>
  <yo-confirm />
</template>
```

```ts
import { yoConfirm } from '@voyo/yo-ui'

yoConfirm({
  html: '确定删除这条记录？',
  title: '提示',
  confirmText: '删除',
  cancelText: '取消',
  confirmType: 'error',
  cb: async (ok) => {
    if (ok) await doDelete()
  }
})
```

## Props

无 Props，组件监听 `confirmSubject` 渲染内容。

## 命令式 API

```ts
yoConfirm(params: ConfirmParams): void
```

`ConfirmParams`:

| 字段 | 类型 | 默认 | 说明 |
|---|---|---|---|
| `html` | `string` | 必填 | 提示内容（支持 HTML） |
| `title` | `string` | 必填 | 标题 |
| `confirmText` | `string` | `'确认'` | 确认按钮文本 |
| `cancelText` | `string` | `'取消'` | 取消按钮文本 |
| `confirmType` | `ColorType` | `'primary'` | 确认按钮颜色 |
| `cb` | `(ok: boolean) => Promise<void>` | 必填 | 回调，`ok=true` 表示确认 |

`ColorType`：`'primary' | 'secondary' | 'warn' | 'error' | 'success' | 'gentle'`

## 特性

- 基于 `YoModal` 实现
- 内部 `loading` 状态保护，等待 `cb` 完成
- 一个全局实例即可