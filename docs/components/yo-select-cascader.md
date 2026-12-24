# YoSelectCascader 级联选择器

单选级联选择器：通过 `options` 树形数据驱动多列父子联动，支持 `filterable` 关键字筛选完整路径。选中值 `modelValue` 为从根到叶子的 `value` 字符串数组。

## 使用方式

基础级联：

```vue
<template>
  <yo-select-cascader v-model="area" :options="options" placeholder="请选择省市区" />
</template>

<script setup lang="ts">
import { ref } from 'vue'
import type { YoSelectCascaderOption } from '@voyo/yo-ui'

const area = ref<string[]>([])
const options: YoSelectCascaderOption[] = [
  {
    value: 'zj',
    label: '浙江省',
    children: [
      {
        value: 'hz',
        label: '杭州市',
        children: [
          { value: 'xh', label: '西湖区' },
          { value: 'yh', label: '余杭区' },
        ],
      },
    ],
  },
  {
    value: 'gd',
    label: '广东省',
    children: [
      { value: 'gz', label: '广州市' },
      { value: 'sz', label: '深圳市', disabled: true },
    ],
  },
]
</script>
```

筛选、清空与尺寸：

```vue
<yo-select-cascader
  v-model="area"
  :options="options"
  label="所在地区"
  filterable
  size="small"
  separator=" / "
  empty-text="无匹配数据"
/>
```

## Props

| Prop | 类型 | 默认值 | 说明 |
|---|---|---|---|
| `modelValue` | `string[]` | `[]` | v-model，从根到叶子的 `value` 路径数组；空数组表示未选中 |
| `options` | `YoSelectCascaderOption[]` | `[]` | 树形数据源 |
| `placeholder` | `string` | - | 未选中时的占位文案 |
| `label` | `string` | - | 顶部标签文字，展示方式同 yo-select |
| `disabled` | `boolean` | `false` | 禁用整个选择器 |
| `clear` | `boolean` | `true` | 有值且（悬浮或展开）时显示清空按钮 |
| `filterable` | `boolean` | `false` | 是否支持输入关键字筛选叶子路径 |
| `separator` | `string` | `' / '` | 回显与筛选结果中路径 label 的连接符 |
| `size` | `'mini'\|'small'\|'now'\|'medium'\|'strong'\|'large'` | - | 尺寸档位，作用于触发器与弹层 |
| `emptyText` | `string` | `'无匹配数据'` | 筛选无匹配结果时的提示文案 |
| `showAllLevels` | `boolean` | `true` | 触发器回显是否显示完整路径；设为 `false` 时只显示最后一级 label（`modelValue` 与筛选结果路径不变） |

## Events

| Event | 参数 | 说明 |
|---|---|---|
| `update:modelValue` | `string[]` | 选中叶子/筛选项时发出完整路径数组；点击清空时发出 `[]` |
| `open` | - | 弹层展开时触发（重复调用 `open()` 不重复触发） |
| `close` | - | 弹层收起时触发（重复调用 `close()` 不重复触发） |

## 类型定义

```ts
interface YoSelectCascaderOption {
  value: string
  label: string
  disabled?: boolean
  children?: YoSelectCascaderOption[]
}
```

按需引入组件与类型：

```ts
import { YoSelectCascader } from '@voyo/yo-ui'
import type { YoSelectCascaderOption } from '@voyo/yo-ui'
```

## 方法（Expose）

通过 ref 可调用公开方法：

```vue
<yo-select-cascader ref="cascaderRef" v-model="area" :options="options" />
```

```ts
cascaderRef.value.open()   // 展开弹层（disabled 时不生效）
cascaderRef.value.close()  // 收起弹层并清空筛选关键字
```

同时暴露 `state` 与只读计算属性 `selectedLabel`（当前选中路径的回显文本）。

## 特性与边界

- 固定单选，仅叶子节点可选中；父节点点击仅用于展开/联动下一级子列，不改变 `modelValue`
- `modelValue` 回显优先按当前 `options` 树逐级匹配 label 并以 `separator` 连接；树中暂时找不到时回退到已选缓存 label，再找不到时显示原始 value 路径；`showAllLevels: false` 时只显示最后一级 label
- 打开弹层时若 `modelValue` 在树中有效，自动展开对应父级列并高亮选中叶子（`__active` 表示展开链路，`__selected` 表示选中叶子）；否则只显示第一列
- 节点 `disabled: true` 时点击无效；筛选模式下任一祖先节点禁用都会使对应叶子路径不可选
- 筛选模式将所有叶子连同完整祖先路径打平，按 `separator` 拼接后的完整路径做不区分大小写包含匹配
- 点击弹层外部自动收起；清空按钮点击后发出 `[]` 且不切换弹层开关状态
- 不支持多选、父子勾选关联（半选态/`checkStrictly`）、任意层级可选、字段名映射（`fieldNames`）、插槽自定义选项、远程懒加载、虚拟滚动与键盘导航
