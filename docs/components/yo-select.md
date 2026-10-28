# YoSelect 选择器组件

单选选择器，替代原生下拉框：触发器复用 yo-input 的外观，弹层内放置 yo-option。

## 使用方式

```vue
<yo-select v-model="city" placeholder="请选择城市">
  <yo-option value="bj" label="北京" />
  <yo-option value="sh" label="上海" />
  <yo-option value="sz" label="深圳" disabled />
</yo-select>
```

带 label 与尺寸：

```vue
<yo-select v-model="city" label="城市" size="small" placeholder="请选择" />
```

不传 `label` 时用默认插槽自定义选项内容：

```vue
<yo-select v-model="role">
  <yo-option value="admin">
    <span>管理员</span>
    <span style="color: var(--color-font-des)">admin</span>
  </yo-option>
</yo-select>
```

## Props

| Prop | 类型 | 默认值 | 说明 |
|---|---|---|---|
| `modelValue` | `string` | `""` | v-model 双向绑定，值为选项的 `value`（字符串，不做数字转换） |
| `placeholder` | `string` | - | 未选中时的占位文案 |
| `label` | `string` | - | 顶部标签文字，展示方式同 yo-input |
| `disabled` | `boolean` | `false` | 禁用整个选择器 |
| `clear` | `boolean` | `true` | 有值时显示一键清空按钮 |
| `size` | `'mini'\|'small'\|'now'\|'medium'\|'strong'\|'large'` | - | 尺寸档位，与 yo-input / yo-btn 对齐 |

## Events

| Event | 说明 |
|---|---|
| `update:modelValue` | 选中或清空时触发，参数为选项 value |
| `open` | 弹层展开时触发 |
| `close` | 弹层收起时触发 |

## Slots

| Slot | 说明 |
|---|---|
| `default` | 选项列表（yo-option） |

## 方法

通过 ref 可调用：

```vue
<yo-select ref="selectRef" v-model="value" />

<script setup>
const selectRef = ref()
selectRef.value.open()   // 展开
selectRef.value.close()  // 收起
</script>
```

## 特性

- 触发器外观复用 yo-input 体系（`yo-input-wrapper` / `yo-input-appear`），含聚焦态、选中值回显、suffix 箭头
- 弹层与触发器同宽，相对定位，展开/收起带过渡动画
- 点击外部区域自动收起
- 选中选项后自动收起弹层
- 清空按钮仅在有值且（悬浮或展开）时出现
