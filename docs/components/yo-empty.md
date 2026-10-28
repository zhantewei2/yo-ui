# YoEmpty 空状态组件

卡片级空状态 / 错误状态插画。

## 使用方式

```vue
<yo-empty />
<yo-empty type="error" description="网络连接失败">
  <template #action>
    <yo-btn size="small" @click="reload">重新加载</yo-btn>
  </template>
</yo-empty>
```

## Props

| Prop | 类型 | 默认值 | 说明 |
|---|---|---|---|
| `type` | `'empty'\|'error'` | `"empty"` | 状态类型，决定默认插画与默认文案 |
| `description` | `string` | `""` | 描述文案，缺省时 `empty` 显示「暂无内容」、`error` 显示「加载失败」 |

## Slots

| Slot | 说明 |
|---|---|
| `default` | 自定义描述文案，覆盖 `description` |
| `action` | 底部操作区（按钮等） |

## 特性

- 默认插画来自 `yoGlobal.emptyImg` / `yoGlobal.errorImg`，以 SVG 源码内联渲染，颜色随主题 CSS 变量变化
- 插画也支持直接传图片 URL，此时以 `<img>` 渲染
- 使用方可在安装后覆盖 `yoGlobal.emptyImg / errorImg` 换成自定义插画：

```js
import { yoGlobal } from '@voyo/yo-ui'

yoGlobal.emptyImg = '<svg>...</svg>'   // 或 'https://example.com/empty.png'
yoGlobal.errorImg = 'https://example.com/error.png'
```
