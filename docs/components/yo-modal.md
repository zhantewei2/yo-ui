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

| Prop | 类型 | 说明 |
|---|---|---|
| `visible` | `boolean` | v-model:visible 控制显示 |
| `title` | `string` | 标题文字 |
| `width` | `string` | 模态框宽度 |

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
- 标题栏右侧关闭按钮
- 进入/离开动画
