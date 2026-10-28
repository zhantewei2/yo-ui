# YoSnack 通知条

顶部横条通知，含图标 / 文本，命令式 `snack()` 触发。

## 使用方式

```vue
<template>
  <yo-snack />
</template>
```

```ts
import { snack } from '@voyo/yo-ui'

snack('已保存')                          // 默认 warn 图标
snack({ message: '加载完成', type: 'info', duration: 2500 })
```

## 命令式 API

```ts
snack(message: string | SnackParams): void
```

`SnackParams`:

| 字段 | 类型 | 默认 | 说明 |
|---|---|---|---|
| `message` | `string` | 必填 | 通知文本 |
| `type` | `'warn' \| 'info'` | `'warn'` | 图标类型 |
| `duration` | `number` | `3500` | 持续时间（ms） |

## Props

无 Props，由 `snackSubject` 驱动。

## 特性

- 顶栏位置（`voyo-snackbar-bg`），单条覆盖式
- 类型切换 warn / info 图标
- duration 到期自动收起