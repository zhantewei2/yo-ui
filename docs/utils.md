# 命令式工具函数

yo-ui 提供一组命令式 API，无需模板挂载组件即可触发反馈 UI。

> 所有命令式函数都依赖 `YoToast` / `YoSnack` / `YoConfirm` 组件的全局实例。请在 App 根模板挂载：

```vue
<template>
  <yo-toast />
  <yo-snack />
  <yo-confirm />
</template>
```

## toast

```ts
toast(msg: string, duration?: number): void
toastSuccess(msg: string, duration?: number): void
```

| 名称 | 默认 duration | 说明 |
|---|---|---|
| `toast` | 2000 | 普通轻提示，支持 HTML |
| `toastSuccess` | 2000 | 内置成功图标的轻提示 |

## snack

```ts
snack(message: string | SnackParams): void
```

字符串简写：`snack('已保存')` 等价于 `snack({ message: '已保存' })`。

`SnackParams`：

| 字段 | 类型 | 默认 | 说明 |
|---|---|---|---|
| `message` | `string` | 必填 | 文本 |
| `type` | `'warn' \| 'info' \| 'error'` | `'warn'` | 图标 |
| `duration` | `number` | `3500` | 持续毫秒 |

## yoConfirm

```ts
yoConfirm(params: ConfirmParams): void
```

`ConfirmParams`：

| 字段 | 类型 | 默认 | 说明 |
|---|---|---|---|
| `html` | `string` | 必填 | 内容 HTML |
| `title` | `string` | 必填 | 标题 |
| `confirmText` | `string` | `'确认'` | 确认按钮文本 |
| `cancelText` | `string` | `'取消'` | 取消按钮文本 |
| `confirmType` | `ColorType` | `'primary'` | 确认按钮颜色 |
| `cb` | `(ok: boolean) => Promise<void>` | 必填 | 回调 |

## 类型导出

```ts
import type {
  SnackParams,
  SnackType,
  ConfirmParams,
  ColorType,
} from '@voyo/yo-ui'
```

`ColorType`：`'primary' | 'secondary' | 'warn' | 'error' | 'success' | 'gentle'`

## 工具函数子路径

`src/utils` 下的全部工具函数（`debounceTimeFactory`、`throttleTimeFactory`、`copyTextToClipboard`、`IsMobile`、`QueueRun`、`ScrollAn` 等）都可从 `@voyo/yo-ui/utils` 引入：

```ts
import { debounceTimeFactory, copyTextToClipboard } from '@voyo/yo-ui/utils'
```