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
```

## Props

| Prop | 类型 | 说明 |
|---|---|---|
| `modelValue` | `string` | v-model 双向绑定 |
| `label` | `string` | 标签文字 |
| `placeholder` | `string` | 占位符 |
| `asBtn` | `boolean` | 显示为按钮样式 |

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
