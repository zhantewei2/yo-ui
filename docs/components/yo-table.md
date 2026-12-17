# YoTable 表格组件

由 `yo-table`、`yo-table-column` 和 `yo-table-row` 组成，支持横向滚动及左右固定列。

## 使用方式

`yo-table` 的 `columns` 插槽放置列定义，默认插槽放置数据行。`yo-table-row` 根据列的 `prop` 从 `data` 中取值并生成单元格。

```vue
<template>
  <yo-table>
    <template #columns>
      <yo-table-column prop="name" label="姓名" />
      <yo-table-column prop="department" label="部门" />
      <yo-table-column prop="status" label="状态" />
    </template>

    <yo-table-row v-for="row in rows" :key="row.id" :data="row" />
  </yo-table>
</template>

<script setup lang="ts">
const rows = [
  { id: 1, name: '张明', department: '产品部', status: '在职' },
  { id: 2, name: '李华', department: '研发部', status: '在职' },
]
</script>
```

## 固定列

给最左侧或最右侧的列设置 `fixed="left"` 或 `fixed="right"`。固定列使用 `sticky` 定位，表格主体横向滚动时保持可见。

```vue
<yo-table>
  <template #columns>
    <yo-table-column prop="id" label="ID" :width="80" fixed="left" />
    <yo-table-column prop="name" label="姓名" :width="140" fixed="left" />
    <yo-table-column prop="department" label="部门" :width="180" />
    <yo-table-column prop="email" label="邮箱" :width="240" />
    <yo-table-column prop="address" label="地址" :width="280" />
    <yo-table-column prop="status" label="状态" :width="120" fixed="right" />
  </template>

  <yo-table-row v-for="row in rows" :key="row.id" :data="row" />
</yo-table>
```

- 同一侧可以固定多列，组件会根据实际列宽累计偏移量。
- 建议为固定列设置 `width`，让固定区域宽度更稳定。
- 向右滚动后，左固定列显示右侧阴影；右侧仍有内容时，右固定列显示左侧阴影。
- 滚动到最左或最右后，对应阴影自动消失。
- 固定列使用不透明背景，行 hover 时不会透出下方单元格内容。

## YoTable Slots

| Slot | 说明 |
|---|---|
| `columns` | 放置多个 `yo-table-column` |
| `default` | 放置多个 `yo-table-row` |

## YoTableColumn Props

| Prop | 类型 | 默认值 | 说明 |
|---|---|---|---|
| `prop` | `string` | — | 必填，数据行对象中对应字段的 key |
| `label` | `string` | — | 表头文字 |
| `width` | `string \| number` | — | 列宽；数字按 px 处理，字符串可直接传入 CSS 宽度 |
| `fixed` | `'left' \| 'right'` | — | 将列固定在表格左侧或右侧 |

## YoTableColumn Slots

| Slot | 说明 |
|---|---|
| `default` | 自定义表头内容；不传时显示 `label` |

## YoTableRow Props

| Prop | 类型 | 默认值 | 说明 |
|---|---|---|---|
| `data` | `Record<string, unknown>` | — | 必填，当前行的数据对象 |

`yo-table-column` 和 `yo-table-row` 必须放在 `yo-table` 内使用，否则会抛出错误。

## 样式配置

表格默认字号为 `var(--size-small)`。单元格间距、固定列层级及滚动阴影可在 `styles/_theme-vars.scss` 的 `$yo-table` map 中调整：

| 配置项 | 说明 |
|---|---|
| `cell-padding` | 表头与单元格内边距 |
| `header-font-weight` | 表头字重 |
| `fixed-z-index` | 固定单元格层级 |
| `fixed-header-z-index` | 固定表头层级 |
| `fixed-shadow-width` | 固定列滚动阴影宽度 |
| `fixed-shadow-opacity` | 固定列滚动阴影透明度 |
