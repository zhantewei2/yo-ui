# YoDropdown 下拉菜单组件

下拉菜单组件，支持四个方向弹出。

## 使用方式

```vue
<yo-dropdown position="bottom">
  <yo-btn>点击展开</yo-btn>
  <template #content>
    <div class="yo-dropdown-item">选项一</div>
    <div class="yo-dropdown-item">选项二</div>
    <div class="yo-dropdown-item __err">删除</div>
  </template>
</yo-dropdown>
```

## Props

| Prop | 类型 | 默认值 | 说明 |
|---|---|---|---|
| `position` | `string` | `"bottom"` | 弹出方向：top, left, right, bottom |
| `preventContentClose` | `boolean` | `false` | 点击内容区不关闭 |
| `assignPos` | `{x?, y?}` | - | 手动偏移位置 |

## Events

| Event | 说明 |
|---|---|
| `open` | 打开时触发 |
| `close` | 关闭时触发 |

## Slots

| Slot | 说明 |
|---|---|
| `default` | 触发元素 |
| `content` | 下拉内容 |

## 特性

- 内容通过 `<teleport to="body">` 渲染
- 自动计算位置防止超出屏幕
- 移动端有全屏遮罩
- 进入/离开动画

## 样式类

- `.yo-dropdown-item`: 菜单项
  - `.__err`: 红色变体 (危险操作)
  - `disabled`: 禁用状态
