# YoDivider 分割线组件

水平 / 垂直分割线，支持带文字的分割。

## 使用方式

```vue
<yo-divider />

<yo-divider>章节一</yo-divider>

<yo-divider vertical />
```

## Props

| Prop | 类型 | 默认值 | 说明 |
|---|---|---|---|
| `vertical` | `boolean` | `false` | 垂直分割线 |

## Slots

| Slot | 说明 |
|---|---|
| `default` | 分割线中间的文字，传入后渲染为带文字的分割线 |

## 特性

- 水平分割线为一条 1px 线，颜色取自 `var(--color-after-border)`
- 带文字时两侧各一段线，中间文字两侧留出固定间距
- 垂直分割线高度为 `1.2em`，随所在行文字大小自适应
