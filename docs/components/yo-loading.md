# YoLoading 加载组件

加载指示器，两种形态：inline 小 spinner（按钮级）与 block 区域加载（card 级）。

## 使用方式

```vue
<yo-loading />
<yo-loading block />
```

## Props

| Prop | 类型 | 默认值 | 说明 |
|---|---|---|---|
| `block` | `boolean` | `false` | 区域加载：撑满宽度并居中显示大号 spinner |

## 特性

- spinner 为圆环单边缺角，匀速旋转
- 尺寸以 em 表达，颜色取 `currentColor`
- `block` 模式最小高度 `8rem`，用于替换正在加载的区块内容
- yo-btn 的 `loading` prop 复用同一套 spinner 样式
