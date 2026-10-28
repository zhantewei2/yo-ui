# YoOption 选项组件

yo-select 的选项，需放在 yo-select 内使用。

## 使用方式

```vue
<yo-select v-model="city" placeholder="请选择城市">
  <yo-option value="bj" label="北京" />
  <yo-option value="sh" label="上海" />
  <yo-option value="sz" label="深圳" disabled />
</yo-select>
```

不传 `label` 时取默认插槽文本：

```vue
<yo-option value="user">普通用户</yo-option>
```

## Props

| Prop | 类型 | 默认值 | 说明 |
|---|---|---|---|
| `value` | `string` | - | 选项值，选中后回写到 yo-select 的 `modelValue` |
| `label` | `string` | - | 展示文案，缺省时取默认插槽文本 |
| `disabled` | `boolean` | `false` | 禁用该选项 |

## Slots

| Slot | 说明 |
|---|---|
| `default` | 选项内容，未传 `label` 时同时作为回显文案 |

## 特性

- 通过 provide/inject 注册到最近的 yo-select，选中后自动更新 `modelValue` 并收起弹层
- 复用 `.yo-dropdown-item` 的行高、悬浮态样式
- 当前选中项高亮（`.__selected`），禁用项置灰且不可点击（`.__disabled`）
- 未被 yo-select 包裹时降级为普通展示，不报错
