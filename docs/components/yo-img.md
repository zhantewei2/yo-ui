# YoImg 图片组件

懒加载图片组件，基于 IntersectionObserver。

## 使用方式

```vue
<yo-img :src="imageUrl" mode="cover" />

<yo-img :src="imageUrl" :no-intersection="true" />
```

## Props

| Prop | 类型 | 默认值 | 说明 |
|---|---|---|---|
| `src` | `string` | - | 图片地址 |
| `mode` | `string` | `"fill"` | 填充模式：cover, contain, fill, none, scale-down |
| `noIntersection` | `boolean` | `false` | 跳过懒加载 |
| `intersectionOperateShow` | `boolean` | `false` | 尺寸在加载完成后确定 |

## 特性

- 基于 IntersectionObserver 懒加载
- 加载中显示旋转 loading
- 加载失败显示错误占位
- 支持响应式尺寸计算
