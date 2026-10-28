# YoTag 标签组件

轻量标签，用于状态、分类等短文本标记。

## 使用方式

```vue
<yo-tag>默认</yo-tag>
<yo-tag color="success">已完成</yo-tag>
<yo-tag color="error" closable @close="remove">可关闭</yo-tag>
```

## Props

| Prop | 类型 | 默认值 | 说明 |
|---|---|---|---|
| `color` | `'primary'\|'secondary'\|'success'\|'warn'\|'error'\|'gentle'` | `"primary"` | 颜色主题 |
| `closable` | `boolean` | `false` | 是否显示关闭按钮 |

## Events

| Event | 说明 |
|---|---|
| `close` | 点击关闭按钮时触发 |

## Slots

| Slot | 说明 |
|---|---|
| `default` | 标签文本 |

## 特性

- 药丸形圆角，文本不换行
- 各色为「浅底 + 同色文字」，颜色取自 `--color-{name}-gentle` / `--color-{name}`
- 关闭按钮点击不会冒泡到标签外部
