# YoBadge 角标组件

包裹任意元素显示数量角标或红点。

## 使用方式

```vue
<yo-badge :value="6"><yo-btn type="outline">消息</yo-btn></yo-badge>
<yo-badge :value="120" :max="99"><yo-btn type="outline">通知</yo-btn></yo-badge>
<yo-badge dot><yo-btn type="outline">红点</yo-btn></yo-badge>
```

独立使用（不包裹内容）时直接展示角标：

```vue
<yo-badge :value="5" />
```

## Props

| Prop | 类型 | 默认值 | 说明 |
|---|---|---|---|
| `value` | `number` | `0` | 角标数值，`0` 时不显示 |
| `max` | `number` | `99` | 最大显示值，超出显示为 `{max}+` |
| `dot` | `boolean` | `false` | 红点模式，只显示一个小圆点 |

## Slots

| Slot | 说明 |
|---|---|
| `default` | 被包裹的元素（图标、按钮等） |

## 特性

- 角标绝对定位在包裹元素右上角
- 独立使用（无包裹内容）时不做角标定位，改为常规流内展示
- 药丸形圆角，数字超长时横向自适应
