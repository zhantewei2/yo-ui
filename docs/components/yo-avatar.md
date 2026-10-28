# YoAvatar 头像组件

圆形头像，支持图片加载失败时回退到插槽内容。

## 使用方式

```vue
<yo-avatar src="https://example.com/a.png" alt="头像" />
<yo-avatar>yo</yo-avatar>
<yo-avatar src="https://example.com/a.png" size="large" />
```

## Props

| Prop | 类型 | 默认值 | 说明 |
|---|---|---|---|
| `src` | `string` | `""` | 图片地址 |
| `alt` | `string` | `""` | 图片 alt 文本 |
| `size` | `'mini'\|'small'\|'now'\|'medium'\|'strong'\|'large'` | `"now"` | 尺寸档位，与 yo-btn 的 size 对齐 |

## Slots

| Slot | 说明 |
|---|---|
| `default` | 图片加载失败时的兜底内容（文字或图标） |

## 特性

- 圆形裁切，图片 `object-fit: cover`
- 图片加载失败自动隐藏图片并回退到默认插槽
- 尺寸以 em 表达，跟随 `size` 对应的 font-size 整体缩放
