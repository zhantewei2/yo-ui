# YoBtn 按钮组件

按钮组件，自带波纹效果。

## 使用方式

```vue
<yo-btn>默认按钮</yo-btn>
<yo-btn color="success">成功按钮</yo-btn>
<yo-btn type="outline" color="error">错误描边</yo-btn>
<yo-btn type="candy" size="large">大号糖果按钮</yo-btn>
<yo-btn :block="true" type="pure">块级纯按钮</yo-btn>
<yo-btn disabled>禁用</yo-btn>
<yo-btn icon><i class="yui-icon yui-icon-car"></i></yo-btn>
<yo-btn :loading="saving">提交</yo-btn>
```

## Props

| Prop | 类型 | 默认值 | 说明 |
|---|---|---|---|
| `size` | `string` | `"now"` | 尺寸：mini, small, now, medium, strong, large |
| `color` | `string` | `"dark"` | 颜色：dark (默认中性黑), primary, secondary, success, warn, error, gentle |
| `type` | `string` | `"appear"` | 样式：appear (实心), outline (描边), candy (淡色), pure (透明) |
| `block` | `boolean` | `false` | 是否占满宽度 |
| `icon` | `boolean` | `false` | 图标按钮：固定宽高圆形（border-radius 50%），内容居中，size 走 `voyo-btn-icon-size-*` |
| `round` | `boolean` | `false` | 大圆角按钮（border-radius 取 `--radius-large`） |
| `loading` | `boolean` | `false` | 加载状态：显示 spinner 并禁用按钮 |
| `disabled` | `boolean` | `false` | 禁用状态 |

## Slots

| Slot | 说明 |
|---|---|
| `default` | 按钮内容 |

## 特性

- 自带 `v-voyo-ripple` 波纹效果
- 支持 6 种尺寸、6 种颜色、4 种样式
- `loading` 状态复用 yo-loading 的 spinner 样式，同时禁用按钮
