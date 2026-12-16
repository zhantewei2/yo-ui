# YoRippleRadio 波纹单选圈

带波纹扩散动画的单选圈，`YoCheckbox` 内部使用，一般无需直接使用。

## 使用方式

```vue
<yo-ripple-radio color="primary">
  <!-- 自定义内容（可选） -->
</yo-ripple-radio>
```

## Props

| Prop | 类型 | 默认值 | 说明 |
|---|---|---|---|
| `color` | `string` | `'primary'` | 波纹颜色，对应 `__color-{color}` 修饰类 |
| `disabled` | `boolean` | `false` | 禁用 |
| `disableTrigger` | `boolean` | `false` | 禁用触发波纹（保留选中态切换） |

## Events

| Event | 说明 |
|---|---|
| `rippleTap` | 点击时触发 |

## Slots

| Slot | 说明 |
|---|---|
| `default` | 圈内的自定义内容 |

## 特性

- 点击时从中心扩散的水波纹动画
- 支持多色（`color`）与禁用态
