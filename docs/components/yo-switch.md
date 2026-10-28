# YoSwitch 开关组件

开关，支持 v-model 双向绑定。

## 使用方式

```vue
<yo-switch v-model="on" />
<yo-switch v-model="on" color="success" />
<yo-switch :model-value="true" disabled />
```

## Props

| Prop | 类型 | 默认值 | 说明 |
|---|---|---|---|
| `modelValue` | `boolean` | `false` | v-model 双向绑定 |
| `color` | `'primary'\|'secondary'\|'success'\|'warn'\|'error'` | `"primary"` | 开启时的颜色主题 |
| `disabled` | `boolean` | `false` | 禁用状态 |

## Events

| Event | 说明 |
|---|---|
| `update:modelValue` | 状态切换时触发 |

## Slots

无。

## 特性

- 药丸形轨道 + 圆形滑块，开启时滑块右移并切换轨道颜色
- 尺寸以 em 表达，跟随所在容器的 font-size 缩放
- 禁用态半透明且不可点击
