# v-voyo-ripple 波纹指令

点击波纹效果指令。

## 使用方式

```vue
<button v-voyo-ripple>默认波纹</button>
<button v-voyo-ripple="{ deep: true }">深色波纹</button>
<button v-voyo-ripple="{ disabled: true }">禁用波纹</button>
```

## 参数

| 参数 | 类型 | 默认值 | 说明 |
|---|---|---|---|
| `deep` | `boolean` | `false` | 深色/浅色模式 |
| `size` | `number` | - | 波纹尺寸 |
| `autoSize` | `boolean` | `false` | 自动根据元素宽度计算 |
| `disabled` | `boolean` | `false` | 禁用 |

## 特性

- 点击时在点击位置生成圆形波纹
- 支持 touchstart (移动端) 和 mousedown (桌面端)
- 波纹自动在 400ms 后移除
