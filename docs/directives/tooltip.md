# v-yo-tooltip 提示气泡指令

提示气泡指令。

## 使用方式

```vue
<button v-yo-tooltip="{ message: '点击提交', pos: 'top' }">按钮</button>
<div v-yo-tooltip="{ message: '详细信息', pos: 'bottom' }">内容</div>
```

## 参数

| 参数 | 类型 | 默认值 | 说明 |
|---|---|---|---|
| `message` | `string` | - | 提示文字 |
| `pos` | `string` | `"top"` | 位置：top, left, right, bottom |
| `onlyPc` | `boolean` | `true` | 仅 PC 端生效 |

## 特性

- 鼠标 hover 时显示
- 自动计算位置防止超出屏幕
- 进入/离开动画
- 鼠标离开后自动移除
