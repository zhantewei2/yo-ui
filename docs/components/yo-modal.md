# YoModal 模态框组件

模态框组件，支持 v-model 控制显示隐藏。

## 使用方式

```vue
<yo-modal v-model:visible="showModal" title="提示">
  <p>模态框内容</p>
</yo-modal>

<yo-modal v-model:visible="showModal" title="自定义宽度" width="600px">
  <p>宽模态框</p>
</yo-modal>
```

## Props

| Prop | 类型 | 默认值 | 说明 |
|---|---|---|---|
| `visible` | `boolean` | `false` | v-model:visible 控制显示 |
| `title` | `string` | `""` | 标题文字 |
| `width` | `string` | - | 模态框宽度 |
| `showClose` | `boolean` | `true` | 是否显示右上角关闭按钮 |
| `closeOnClickModal` | `boolean` | `true` | 是否允许点击遮罩背景关闭 |
| `closeOnEsc` | `boolean` | `true` | 是否允许 ESC 键关闭；受全局 overlay 栈调度，后打开的先关闭 |

## Events

| Event | 说明 |
|---|---|
| `update:visible` | 显示状态变化时触发 |

## Slots

| Slot | 说明 |
|---|---|
| `default` | 模态框内容 |

## 特性

- 半透明遮罩 + 毛玻璃效果
- 默认右上角显示 pure 关闭按钮（可用 `:show-close="false"` 关闭）
- 默认点击遮罩背景关闭（可用 `:close-on-click-modal="false"` 关闭）
- 进入/离开动画
