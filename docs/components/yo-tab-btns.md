# YoTabBtns 分段按钮组

胶囊容器内的分段切换组件，激活项白底带阴影，未激活项灰色文字。由 `yo-tab-btns`（组）与 `yo-tab-btn`（项）两个组件组成。

## 使用方式

```vue
<yo-tab-btns v-model="tab">
  <yo-tab-btn value="qa">知识问答</yo-tab-btn>
  <yo-tab-btn value="search">知识检索</yo-tab-btn>
</yo-tab-btns>
```

## YoTabBtns Props

| Prop | 类型 | 默认值 | 说明 |
|---|---|---|---|
| `modelValue` | `string` | — | 当前选中项的 value，支持 `v-model` |

## YoTabBtns Slots

| Slot | 说明 |
|---|---|
| `default` | 放置多个 `yo-tab-btn` |

## YoTabBtn Props

| Prop | 类型 | 默认值 | 说明 |
|---|---|---|---|
| `value` | `string` | — | 分段值：选中时与组的 modelValue 相等 |

## YoTabBtn Slots

| Slot | 说明 |
|---|---|
| `default` | 分段文字 / 内容 |

## 样式类

- `.yo-tab-btns`: 胶囊容器（灰底，inline-flex）
- `.yo-tab-btns-indicator`: 白底滑动指示器，随选中项平滑移动（transition: transform/width）
- `.yo-tab-btn`: 分段按钮；`.__active` 仅切换文字颜色，背景由指示器承载

圆角、配色、阴影、尺寸等在 `styles/_theme-vars.scss` 的 `$yo-tab-btns` map 中调整，容器暴露 `--yo-tab-btns-radius / -bg / -active-bg / -active-shadow` 供运行时覆盖。

## 特性

- v-model 受控，点击分段自动更新
- 切换时白底指示器滑动过渡，而非按钮淡入淡出；窗口 resize 时自动重新定位
- `yo-tab-btn` 脱离 `yo-tab-btns` 单独使用会抛错（必须放在组内）
- 容器与按钮均为胶囊圆角，按钮文字不换行
