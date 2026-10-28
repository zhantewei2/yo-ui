# YoInput 输入框组件

输入框组件，支持 v-model 双向绑定。

## 使用方式

```vue
<yo-input v-model="value" label="姓名" placeholder="请输入" />

<yo-input v-model="value" label="搜索">
  <template #suffix>
    <yo-btn size="small">搜索</yo-btn>
  </template>
</yo-input>

<yo-input v-model="value" clear placeholder="支持一键清空" />
```

## Props

| Prop | 类型 | 说明 |
|---|---|---|
| `modelValue` | `string` | v-model 双向绑定 |
| `label` | `string` | 标签文字 |
| `placeholder` | `string` | 占位符 |
| `asBtn` | `boolean` | 显示为按钮样式 |
| `clear` | `boolean` | 是否显示一键清空按钮，默认 `false` |
| `size` | `'mini'\|'small'\|'now'\|'medium'\|'strong'\|'large'` | 尺寸，与 yo-btn 的 size 对齐；不传为默认尺寸 |

### size 尺寸

高度/行高基于 em，通过 font-size 控制整档尺寸，取值与 yo-btn 一致（`mini` → `large`）：

```vue
<yo-input v-model="v" size="mini" placeholder="mini" />
<yo-input v-model="v" size="large" placeholder="large" />
```

尺寸档位定义在 `styles/_theme-vars.scss` 的 `$yo-sizes` map 中，`$yo-input` 的 `height`、`font-size` 可单独调整。

### clear 一键清空

传入 `clear` 后，当输入框有值（非空）时右侧会出现一个无背景的 close 图标按钮：

- 点击清空输入框的值，`v-model` 同步为 `""`，并触发 `update:modelValue`
- 清空后输入框重新获得焦点，图标按钮随值为空而消失
- 清空按钮位于后缀（`suffix` 插槽）之前，不会破坏原有前后缀布局

## Events

| Event | 说明 |
|---|---|
| `update:modelValue` | 值变化时触发 |

## Slots

| Slot | 说明 |
|---|---|
| `suffix` | 后缀区域 |

## 方法

通过 ref 可调用：

```vue
<yo-input ref="inputRef" v-model="value" />

<script setup>
const inputRef = ref()
inputRef.value.toFocus()  // 聚焦
</script>
```
