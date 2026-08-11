# YoCheckbox 复选框组件

复选框组件，支持 v-model 双向绑定。

## 使用方式

```vue
<yo-checkbox v-model="checked">选项</yo-checkbox>
<yo-checkbox v-model="checked" color="success">成功色</yo-checkbox>
<yo-checkbox v-model="checked" disabled>禁用</yo-checkbox>
```

## Props

| Prop | 类型 | 默认值 | 说明 |
|---|---|---|---|
| `modelValue` | `boolean` | - | v-model 双向绑定 |
| `color` | `string` | `"primary"` | 颜色主题 |
| `disabled` | `boolean` | `false` | 禁用状态 |

## Events

| Event | 说明 |
|---|---|
| `update:modelValue` | 值变化时触发 |

## Slots

| Slot | 说明 |
|---|---|
| `default` | 标签文字 |

## 特性

- 选中时显示 SVG 勾号
- 背景色随颜色主题变化
- 禁用状态样式
