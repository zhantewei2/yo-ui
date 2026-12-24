# yo-select-cascader 前端开发计划

参照现有 `yo-select`（`src/components/select.vue`），新增单选级联选择器 `yo-select-cascader`，支持父子级联联动与 `filterable` 筛选。本期仅支持单选（single），`modelValue` 为从根到叶子的 `value` 路径数组。

## 功能范围（做什么）

### 组件文件、命名与导出类型

- 组件文件：`src/components/selectCascader.vue`，组件标签 `<yo-select-cascader>`，组件名 `YoSelectCascader`。
- 根元素：`<div ref="rootEl" class="yo-select-cascader yo-input-wrapper" :class="{ '__disabled': props.disabled }">`，顶部 `label` 复用 `<div class="_label" v-if="props.label">{{ props.label }}</div>`。
- 触发器复用 `yo-input` 外观体系：`._label`、`.yo-input-appear`（ref 所在外层容器记为 `boxEl`，如 `.yo-select-cascader-box`）、`._input`、`._input-suffix`；图标从 `./yo-icon` 导入 `YoIconArrowDown`、`YoIconClose`（二者已存在，无需新增 svg）。
- 在 `selectCascader.vue` 的 `<script lang="ts" setup>` 中导出类型（写法参照 `src/components/new/tabBtns.vue` 的 `export type` / `export interface`）：

```ts
export interface YoSelectCascaderOption {
  value: string
  label: string
  disabled?: boolean
  children?: YoSelectCascaderOption[]
}
```

- 所有 `value`、`modelValue` 元素、路径值一律为 `string`，禁止 `Number()` / `parseInt()` 转换。
- 数据源固定走 `options` 树 prop，不使用 `yo-option` / `selectContext.ts` 的 `provide` / `register` 插槽注册模式，不修改 `selectContext.ts`。

### Props、Events 与 Expose

Props（`withDefaults(defineProps<{...}>(), {...})`）：

| Prop | 类型 | 默认值 | 说明 |
|---|---|---|---|
| `modelValue` | `string[]` | `() => []` | v-model，根到叶子的 value 路径数组；空数组表示未选中 |
| `options` | `YoSelectCascaderOption[]` | `() => []` | 树形数据源 |
| `placeholder` | `string` | 不设默认（同 `yo-select`） | 未选中时的占位文案 |
| `label` | `string` | 不设默认 | 顶部标签文字，同 `yo-select` |
| `disabled` | `boolean` | `false` | 禁用整个选择器（根加 `__disabled`，触发器设 `aria-disabled`，input 设 `disabled`） |
| `clear` | `boolean` | `true` | 是否允许显示清空按钮 |
| `filterable` | `boolean` | `false` | 是否支持输入关键字筛选 |
| `separator` | `string` | `' / '` | 回显与筛选结果中路径 label 的连接符 |
| `size` | `'mini' \| 'small' \| 'now' \| 'medium' \| 'strong' \| 'large'` | 不设默认 | 尺寸档位，映射 `__size-${size}` 到触发器 `.yo-input-appear` 与弹层根节点 |
| `emptyText` | `string` | `'无匹配数据'` | 筛选无匹配结果时的空态文案 |

Events（`defineEmits`）：

| Event | 签名 | 触发时机 |
|---|---|---|
| `update:modelValue` | `[val: string[]]` | 点击可选叶子节点或筛选结果项时发出完整路径 values（新数组）；点击清空按钮时发出 `[]`；点击父节点展开不发出 |
| `open` | `[]` | 弹层由关闭变为展开时触发一次（幂等，重复 `open()` 不重复触发） |
| `close` | `[]` | 弹层由展开变为关闭时触发一次（幂等，重复 `close()` 不重复触发） |

方法与状态暴露（`defineExpose({ state, open, close, selectedLabel })`，对齐 `select.vue`）：

- `state`：`reactive` 状态对象，字段建议为 `show: boolean`、`hover: boolean`、`keyword: string`、`expanded: string[]`（当前展开链路上的各级父节点 value，长度为已展开父级列数）、`cached: null | { values: string[]; label: string }`（或存 `labels: string[]` 后 join，保持一种即可，推荐 `{ values: string[]; labels: string[] }`）。
- `open()`：若 `props.disabled || state.show` 直接返回；否则清空 `state.keyword`，根据当前 `props.modelValue` 计算 `state.expanded` 初始展开路径，`state.show = true`，`nextTick` 中执行 `updatePosition()` 并在 `props.filterable` 时聚焦 `filterEl`，发出 `open`。
- `close()`：若 `!state.show` 直接返回；否则置 `state.show = false`、清空 `state.keyword`，发出 `close`。
- `selectedLabel`：`computed<string>`，选中路径的回显文本（未选中时为 `''`）。

### 内部纯函数与通用计算（组件内实现，不新增 util 文件）

- `isSamePath(a: string[], b: string[]): boolean`：`a.length === b.length && a.every((v, i) => v === b[i])`。
- `findOptionPath(options: YoSelectCascaderOption[], values: string[]): YoSelectCascaderOption[] | null`：从根层开始按 `values[i]` 逐级用 `node.value === values[i]` 严格查找子节点；任一级别找不到则返回 `null`，全部找到则返回匹配节点数组（长度等于 `values.length`）。
  - 外部传入的 `modelValue` 在树中查不到属于业务上合法的分支，用 `null` 走回退逻辑，不抛错、不静默给假 label。
  - 内部点击当前已渲染选项后计算 label 时，路径必然来自当前 `props.options`；若查不到说明树数据在渲染期间异常变化，显式 `throw new Error('[yo-select-cascader] 选中路径不在 options 中')`，不写兜底默认值。
- `isLeaf(item: YoSelectCascaderOption)`：`!item.children || item.children.length === 0`（`children` 为 `undefined`、空数组或有子节点只分这两种业务形态）。

### 触发器与回显契约

- 非 `filterable`：使用 `<span class="_input" :class="{ '__placeholder': !selectedLabel }">`，结构对齐 `select.vue`（无值时内部 `<span class="_input-placeholder">{{ props.placeholder }}</span>`，有值时直接渲染 `selectedLabel`）。`selectedLabel` 为解析出的路径 labels 用 `props.separator` 连接。
- `filterable`：使用 `<input ref="filterEl" class="_input" type="text" :readonly="!state.show" :disabled="props.disabled" :placeholder="state.show && selectedLabel ? selectedLabel : props.placeholder" autocomplete="off">`：
  - `filterValue` computed（同 `select.vue`）：get 为 `state.show ? state.keyword : selectedLabel.value`，set 写入 `state.keyword`。
  - 展开时 input 值为 `keyword`（初始为空、可直接输入筛选），placeholder 优先显示已选路径文本 `selectedLabel`（无选中则显示 `props.placeholder`）。
  - 收起时 input 值为已选路径文本 `selectedLabel`，未选中为空并显示 `placeholder`；input 样式加 `text-overflow: ellipsis`（可用 `dep.Ellipsis()`）。
- `selectedLabel` 计算优先级：
  - `props.modelValue.length === 0` → 返回 `''`（视为未选中）。
  - 用 `findOptionPath(props.options, props.modelValue)` 在树中完整命中当前 `modelValue` → 返回各节点 `label` 以 `props.separator` 拼接的结果（始终优先反映 `options` 中最新 label 与当前 `separator`）。
  - 树中查不到但 `state.cached` 存在且 `isSamePath(state.cached.values, props.modelValue)` → 返回缓存 labels 以 `props.separator` 拼接的结果。
  - 以上均不满足 → 返回 `props.modelValue.join(props.separator)`（原始 value 兜底展示属于需求指定的业务回显规则）。
- 回显 ellipsis 样式（必须写在 `selectCascader.scss` 的 `.yo-select-cascader` 作用域内，因为 `select.scss` 中 `min-width: 0` + Ellipsis 只挂在 `.yo-select` 下，不能复用到 cascader）：
  - `.yo-select-cascader { min-width: 0; cursor: pointer; }`。
  - `.yo-select-cascader .yo-input-appear ._input { min-width: 0; @include dep.Ellipsis(); }`（覆盖 `input.scss` 中 `%base-input` 的 `min-width: 40px`）。
  - `.yo-select-cascader ._input-suffix { flex-shrink: 0; }`。
- suffix 区域 `<span class="_input-suffix flex-center">`：
  - 未满足清空条件时显示 `<yo-icon-arrow-down>`（展开态通过 `.yo-input-appear[aria-expanded="true"]` 选择器旋转 180deg，保持与 `yo-select` 一致的交互反馈）。
  - `showClear = computed(() => props.clear && props.modelValue.length > 0 && !props.disabled && (state.show || state.hover))`；为 true 时显示 `<yo-icon-close>`，带 `data-test="clear"`、`aria-label="clear"`、`@mousedown.prevent`、`@click.stop="clearValue"`。hover 状态由 `boxEl` 上的 `@mouseenter="state.hover = true"` / `@mouseleave="state.hover = false"` 维护（同 `select.vue`）。
  - `clearValue()`：`props.disabled` 时直接返回；否则清空 `state.cached = null`、`state.keyword = ''`，emit `update:modelValue` 为 `[]`；**不改变 `state.show`**（不展开也不收起弹层，不触发 `open`/`close` 事件）。
  - 后缀 holder/icon 的宽高、绝对定位居中样式在 `selectCascader.scss` 中按自身类名与 `$yo-select-cascader` 的 `suffix-size` 编写，不依赖 `select.scss` 的全局 `.yo-select-clear-*` 规则。
- 触发器结构与属性：`.yo-input-appear` 带 `data-test="trigger"`、`role="combobox"`、`:aria-expanded="state.show"`、`:aria-disabled="props.disabled || undefined"`、`:class="{ '__focus': state.show, [sizeCls]: !!sizeCls }"`。
  - 点击触发器非 input 区域 `onTriggerClick`：`props.disabled` 时返回；否则 `state.show ? close() : open()`。
  - `filterable` 的 input 上 `@click.stop="onFilterClick"`：`!state.show` 时调用 `open()`；已展开时保持展开（方便点击输入框聚焦输入，不因为点 input 而误收起）。

### 弹层与定位契约

- 弹层通过 `<teleport to="body">` 渲染到 body，外包 `<transition name="yo-select">`（直接复用 `select.scss` 已有的全局过渡类，不重复写动画样式），内容根元素：
  - `v-show="state.show"`、`ref="dropdownEl"`、`class="yo-select-cascader-dropdown"`、`:class="{ [sizeCls]: !!sizeCls }"`、`data-test="dropdown"`、`@click.stop`（阻止冒泡到 document 的 click 监听导致误关闭）。
  - CSS `position: fixed`，`box-sizing: border-box`，宽度由内部列内容决定（不在 `updatePosition` 里把宽度写死成 `box.offsetWidth`，与 `yo-select` 同宽逻辑不同）。
- `updatePosition()`（在 `open()` 的 `nextTick` 中调用；筛选态 `keyword` 变化导致弹层宽度变化时，也通过 `watch(() => state.keyword, ...)` 在 `state.show` 时 `nextTick(updatePosition)` 重新校正一次）：
  - 取 `boxEl.value`、`dropdownEl.value`（模板 DOM ref 为 `null` 时返回，同 `select.vue` 写法）。
  - `const boxRect = box.getBoundingClientRect()`，`const screenW = document.documentElement.clientWidth`。
  - `top = boxRect.bottom`，间距由 SCSS `margin-top: map.get(vars.$yo-select-cascader, "popup-gap")` 提供（与 `select.vue` 的 `decideRect(..., 0)` + SCSS `popup-gap` 机制一致）。
  - 左边缘优先对齐触发器左边缘 `boxRect.left`，并夹在视口左右边界内：`left = Math.max(0, Math.min(boxRect.left, screenW - dropdown.offsetWidth))`。不要直接套 `decideRect` 的居中对齐（多列总宽大于触发器宽时 `left` 会向左偏移甚至越界）。
  - 写入 `dropdown.style.top` / `dropdown.style.left`（或用 `assignStyle(dropdown, { top, left, right: undefined, bottom: undefined })` 满足 `PosRect` 全键类型），并设置 `dropdown.style.transformOrigin = decideTransformOrigin('bottom', dropdown)`。
  - 不依赖非零 `offsetWidth` / `clientWidth` 才能成立：jsdom 中全为 0 时计算结果仍为有限数值（`0`），不得产生 `NaN` 或报错。

### 级联联动模式（非筛选态：`isFiltering === false`）

- `isFiltering = computed(() => props.filterable && state.show && state.keyword.trim() !== '')`。
- 弹层内容外层容器 `.yo-select-cascader-columns`（`display: flex`），内部按 `columns` 渲染多列 `<div class="yo-select-cascader-column" data-test="column" :key="colIndex">`：
  - `columns` computed：第 0 列为 `props.options`；依次遍历 `state.expanded` 中的 value，在当前最后一列找到该 value 对应的节点，仅当该节点有非空 `children` 时把 `node.children` 追加为下一列，否则停止。因此第 N 列就是第 N-1 列当前展开项的 `children`，且只有展开项有非空 `children` 才产生下一列。
- 打开弹层时的初始展开路径：
  - 先置 `state.keyword = ''`。
  - 若 `props.modelValue.length > 0` 且 `findOptionPath(props.options, props.modelValue)` 完整命中树中路径：`state.expanded` 取这条路径上**有非空 `children` 的节点**的 `value` 序列（即各级父节点；若 modelValue 指向叶子，叶子自身不进 `expanded`，其所在列自然被渲染并高亮）。
  - 否则（`modelValue` 为空或路径在树中无效）：`state.expanded = []`，只显示第一列。
- 列内项 `<div class="yo-select-cascader-item" data-test="cascader-item" :key="item.value">`：
  - 子元素：`<span class="yo-select-cascader-label">{{ item.label }}</span>`；有非空 `children` 时追加 `<span class="yo-select-cascader-arrow" aria-hidden="true"></span>`（label 容器 `min-width: 0` + Ellipsis，箭头 `flex-shrink: 0`）。
  - class 规则（对第 `colIndex` 列中的 `item`）：
    - `__disabled`：`!!item.disabled`（或 `item.disabled === true`），加 `:aria-disabled="item.disabled || undefined"`。
    - `__active`：当前展开链路上的项，判定为 `state.expanded[colIndex] === item.value`（仅父级展开链会命中）。
    - `__selected`：当前已选中的叶子项，判定为 `isLeaf(item)` 且该项在当前列中的完整路径 `state.expanded.slice(0, colIndex).concat(item.value)` 与 `props.modelValue` 满足 `isSamePath`。选中色 `color: var(--color-primary)`，字重取 map 的 `selected-weight`。
  - 点击 `onCascaderItemClick(item, colIndex)`：
    - `props.disabled || item.disabled` → 直接返回，无任何效果（不展开、不选中、不发事件）。
    - 有非空 `children`（父级节点）→ `state.expanded = [...state.expanded.slice(0, colIndex), item.value]`（截断该层之后的路径并替换当前层），右侧子列随 computed 自动联动刷新；弹层保持打开，**不** emit `update:modelValue`。
    - 叶子节点（无 `children` 或 `children` 为空数组）→ 完整路径 `pathValues = [...state.expanded.slice(0, colIndex), item.value]`；由 `findOptionPath` 取得节点 labels（缺失则按前述规则 throw），写入 `state.cached`，emit `update:modelValue` 为 `[...pathValues]`，调用 `close()` 关闭弹层并触发一次 `close`。
- 展开箭头视觉：用 CSS `border-top` / `border-right` 画 chevron，`transform: rotate(45deg)`，尺寸、border 宽度、颜色均取自 `$yo-select-cascader` map；不新增 svg、不改 `yo-icon.ts`、不执行 `npm run icons`。
- 视觉区分：普通项 hover（非 `__disabled`）背景 `var(--color-bg-hover)`；`__active` 使用 `var(--color-bg-hover)` 背景表示展开链路；`__selected` 使用 `color: var(--color-primary)` 加粗表示已选叶子；`__disabled` 使用 `color: var(--color-disabled-font)`、`cursor: not-allowed` 且 hover 背景不变。三者在颜色/字重/背景上清晰区分。

### filter 筛选模式（`isFiltering === true`）

- 叶子打平（computed，依赖 `props.options`）：DFS 遍历整棵树，递归参数携带 `parentValues: string[]`、`parentLabels: string[]`、`parentDisabled: boolean`：
  - 当前节点路径 `values = [...parentValues, node.value]`、`labels = [...parentLabels, node.label]`，路径禁用标记 `disabled = parentDisabled || node.disabled === true`（**任一层祖先 `disabled: true` 则该叶子路径 `disabled` 为 true，不可选**）。
  - 有非空 `children` 的节点只继续向下递归，**本身不进入结果集**；叶子节点推入 `{ values, labels, disabled }`。
- 匹配规则（computed `filterItems`，依赖 `flatLeaves`、`state.keyword`、`props.separator`）：取 `keyword = state.keyword.trim().toLowerCase()`，保留满足 `item.labels.join(props.separator).toLowerCase().includes(keyword)` 的项（完整路径 label 拼接串做不区分大小写包含匹配，简单直接）。
- 渲染：单列扁平结果列表（容器类名可用 `.yo-select-cascader-filter-list`，宽度 `min-width` 取 `column-width`、`max-width` 取 `filter-max-width`，使短结果自适应、长路径超出显示 ellipsis）：
  - 每项使用 `.yo-select-cascader-item` 基础样式与 `.yo-select-cascader-label`（Ellipsis 省略），`data-test="filter-item"`，文本为 `item.labels.join(props.separator)`，不显示展开箭头。
  - class：`__disabled` 对应 `item.disabled`；`__selected` 对应 `isSamePath(item.values, props.modelValue)`（不加 `__active`）。
  - 点击 `onFilterItemClick(item)`：`item.disabled` 时直接返回（无效果）；否则写 `state.cached = { values: [...item.values], labels: [...item.labels] }`，emit `update:modelValue` 为 `[...item.values]`，调用 `close()`（`close()` 内清空 `keyword`、关闭弹层、emit `close`）。
  - 无匹配结果（`filterItems.length === 0`）时渲染空态节点 `.yo-select-cascader-empty`（`data-test="empty"`），文本为 `props.emptyText`。

### 外部点击、事件幂等与无障碍细节

- `onMounted` 注册 `document.addEventListener('click', onDocClick)`，`onUnmounted` 移除同一引用（同 `select.vue`）。
- `onDocClick(e: MouseEvent)`：`if (!rootEl.value?.contains(e.target as Node)) close()`。因为弹层 teleport 到 body 不在 `rootEl` 内，弹层根节点必须保留 `@click.stop`，保证点击列/选项区域不会冒泡到 document 误触发 `close`（点击父级展开因此不会被 document 关掉）。
- 幂等保证：`open()` 开头拦截 `props.disabled || state.show`，`close()` 开头拦截 `!state.show`；选中叶子、选中筛选结果只通过调用 `close()` 收口 `close` 事件与 `keyword` 清理，不手动重复 emit。

### 关键 `data-test` 标记汇总

| 节点 | `data-test` |
|---|---|
| 触发器 `.yo-input-appear` | `trigger` |
| filterable 输入框 `input._input` | `filter-input` |
| 清空图标 `YoIconClose` | `clear` |
| 弹层根 `.yo-select-cascader-dropdown` | `dropdown` |
| 级联列 `.yo-select-cascader-column` | `column` |
| 级联节点项 | `cascader-item` |
| 筛选结果项 | `filter-item` |
| 筛选空态文案 | `empty` |

### 样式契约

- 样式文件：`styles/component/selectCascader.scss`，组件 SFC 内**不写 `<style>`**。
- 入口注册：在 `styles/index.scss` 中紧跟 `@use "component/select";` 之后添加 `@use "component/selectCascader";`。
- 组件 map：在 `styles/_theme-vars.scss` 的 `$yo-select` 附近新增 `$yo-select-cascader`，带 `!default`，键名 kebab-case。建议键值如下（实现时每个键都必须在 scss 中用到，不定义闲置键）：

| 键 | 默认值 | 用途 |
|---|---|---|
| `popup-gap` | `4px` | 弹层 `margin-top`（与触发器的间距） |
| `popup-padding` | `.5rem` | 弹层内边距 |
| `popup-shadow` | `0 2px 17px -8px var(--shadow-color-tabbar)` | 弹层阴影 |
| `column-width` | `160px` | 每列宽度（列 `box-sizing: border-box`、`flex-shrink: 0`）及筛选列表 `min-width` |
| `column-max-height` | `260px` | 每列最大高度，超出列内 `overflow-y: auto` 独立滚动 |
| `filter-max-width` | `360px` | 筛选单列结果列表最大宽度（超出 ellipsis） |
| `item-padding` | `.5em .8em` | 选项内边距（em 随弹层 font-size 缩放） |
| `item-gap` | `.5em` | 选项 label 与右侧箭头间距 |
| `item-radius` | `var(--radius-base)` | 选项圆角 |
| `selected-weight` | `600` | `__selected` 字重 |
| `arrow-size` | `5px` | chevron 盒尺寸（`width`/`height`） |
| `arrow-border-width` | `1px` | chevron border 宽度 |
| `arrow-color` | `var(--color-font-des)` | chevron 颜色 |
| `suffix-size` | `10px` | suffix 内箭头/清空图标定位容器宽高 |
| `empty-padding` | `.5em .8em` | 筛选空态内边距 |
| `duration` | `.15s` | 选项背景/颜色或箭头过渡时长 |

- 弹层尺寸联动：在 `.yo-select-cascader-dropdown` 内写 `@each $name, $size in vars.$yo-sizes { &.__size-#{$name} { font-size: $size; } }`，选项字号用 `1em`（padding 也用 em），使弹层 item 随 `size` 的 em 缩放（同 `select.scss`）。触发器 `__size-*` 已由 `input.scss` 的 `.yo-input-appear` 规则处理，只需挂 class。
- 弹层基础外观：`background: var(--color-bg)`、`border: 1px solid var(--color-after-border)`、`border-radius: var(--radius-large)`、`z-index: map.get(vars.$yo-indexes, "dropdown")`、`box-shadow` 取自 map。
- 列分隔线：相邻列之间统一 `1px solid var(--color-after-border)`（如列 `border-right: 1px solid var(--color-after-border)`，最后一列 `:last-child { border-right: none; }`）。
- SCSS 引用方式：`@use "sass:map";`、`@use "@voyo/new-core-style/lib/components-dep" as dep;`、`@use "../_vars" as vars;`，取值统一写 `map.get(vars.$yo-select-cascader, "key")`。
- 所有颜色引用 `var(--color-*)` / `var(--radius-*)` / `var(--shadow-color-tabbar)` 等已存在主题变量（已在 `styles/_css-vars.scss` 核对存在），**CSS 变量一律不写兜底值**，不在组件作用域覆盖全局 CSS 变量。

### 全局注册与命名导出

- `src/components/index.ts`：`import SelectCascader from './selectCascader.vue'`，在 `useComponents` 内追加 `app.component('yo-select-cascader', SelectCascader)`。
- `src/index.ts`：在 `YoSelect` 导出附近追加：
  - `export { default as YoSelectCascader } from './components/selectCascader.vue'`
  - `export type { YoSelectCascaderOption } from './components/selectCascader.vue'`

### 演示页与文档登记

演示页 `test/src/pages/YoSelectCascaderPage.vue`：

- 页面骨架参考 `test/src/pages/YoSelectPage.vue`：`.page` + `h1.page-title` + `p.lead` + 多个 `<yo-card>`（`<yo-card-header>` 标题 + `<div class="yo-card-body">` 内容 + `.output` 展示当前 `modelValue` 数组与回显文本）；演示数据用局部常量，交互状态收敛在 `reactive` 的 `state` 中（如 `state.baseValue: string[]`、`state.lastEvent: string` 等，`v-model="state.xxx"`）。
- 演示区块覆盖：
  - 基础级联：省 / 市 / 区 3 级 `YoSelectCascaderOption` 示例数据（至少包含一个父级 `disabled: true` 和一个叶子 `disabled: true`，演示禁用不展开、不选中），展示当前选中的 `modelValue` 路径数组。
  - 默认 `modelValue` 回显：给定有效初始路径（如省市区三级 value），带 `label` 与 `placeholder`，展示收起回显与展开自动定位到对应各级列及高亮。
  - `filterable` 筛选：开启 `filterable`（可另配一组自定义 `separator` 或 `emptyText` 示例），演示输入关键字匹配完整路径并选中。
  - `clear` 清空：有初始值的实例演示 hover/展开出现清空按钮，点击清空为 `[]`；可附 `:clear="false"` 对照。
  - `size` 尺寸：展示 `mini` / `small` / `now` / `medium` / `strong` / `large` 档位（至少覆盖 mini、small、now、strong、large 代表档位）。
  - 禁用整框：`disabled` 传入后不可展开、不显示清空按钮。
  - open/close 事件观测：`@open` / `@close` 更新 `state.lastEvent` 并在页面上展示。

路由与导航：

- `test/src/router.ts`：在 `/yo-select` 路由后追加 `{ path: '/yo-select-cascader', name: 'yo-select-cascader', component: () => import('./pages/YoSelectCascaderPage.vue') }`。
- `test/src/App.vue`：在 `YoSelect` 的 `<RouterLink>` 后插入指向 `/yo-select-cascader` 的 `<RouterLink>`（沿用 `class="nav-item" active-class="active"`，图标用已全局引入的 Font Awesome solid 类如 `fa-solid fa-sitemap`，文案 `YoSelectCascader`）。
- `test/src/pages/Home.vue`：`components` 数组中在 `YoSelect` 项后追加 `{ path: '/yo-select-cascader', name: 'YoSelectCascader', icon: 'fa-solid fa-sitemap', desc: '级联选择器（单选、支持筛选）' }`。

文档与 MCP：

- 新建 `docs/components/yo-select-cascader.md`（结构对齐 `docs/components/yo-select.md`）：标题与简介、基础用法与 `filterable` 用法示例（`v-model` 为 string 数组）、Props 表格（含全部 props 与默认值）、Events 表格、类型定义小节（`YoSelectCascaderOption` 代码块与 `import type { YoSelectCascaderOption } from '@voyo/yo-ui'`）、Expose 方法小节（`open` / `close` / `state` / `selectedLabel`）、特性与约束说明（仅叶子可选中、单选、回显优先级与缓存回退、`modelValue` 无效时只展开第一列、无插槽）。
- `docs/component-guide.md`：
  - 「快速导航 → 组件」列表在 `- [YoSelect 选择器](./components/yo-select.md)` 后追加 `- [YoSelectCascader 级联选择器](./components/yo-select-cascader.md)`。
  - 「提供的能力概览 → 表单组件」行改为在 `YoSelect (选择器)` 后包含 `YoSelectCascader (级联选择器)`。
- `docs/installation.md`：「完整注册」全局组件表在 `yo-select` 行后、`yo-option` 行前插入 `| \`yo-select-cascader\` | component | YoSelectCascader |`。
- `README.md`：「Components」组件表在 `YoSelect` 行后插入 `| YoSelectCascader | \`<yo-select-cascader>\` | Single-select cascader picker with optional filtering |`（保持英文描述风格）。
- `mcp/server.ts`：
  - `DOC_INDEX` 中在 `"select": "components/yo-select.md"` 后追加 `"yo-select-cascader": "components/yo-select-cascader.md",` 与 `"select-cascader": "components/yo-select-cascader.md",`。
  - `get_component_doc` 的 description 文本「组件:」列表中在 `- yo-select / select: YoSelect 选择器` 后追加一行 `- yo-select-cascader / select-cascader: YoSelectCascader 级联选择器 (单选、支持筛选)`。
- `mcp/README.md`：主题对照表在 `yo-select / select` 行后同步追加 `| \`yo-select-cascader\` / \`select-cascader\` | YoSelectCascader 级联选择器组件 |`，保持 MCP 文档自洽。

## 功能边界（不做什么 / 约定）

### 功能边界（本期不做）

- 不支持多选（无 `multiple` prop、无多选勾选框、不 emit 多个路径）。
- 不支持父子勾选关联、半选态（indeterminate）、`checkStrictly` 或任何「任意层级可选」能力：固定只有叶子节点可被选为值，父节点仅用于展开下一级联动。
- 不支持自定义字段映射（无 `fieldNames` / `props` 映射配置），字段名固定为 `value` / `label` / `children` / `disabled`。
- 不支持插槽自定义选项内容（不使用默认插槽渲染选项），不支持 `yo-option` 子组件写法。
- 不做远程懒加载（无 `lazyload` / 异步加载子节点回调），不做虚拟滚动，不做键盘上下键 / Enter 导航或 Esc 关闭交互（关闭方式为：选中叶子/筛选项、点击外部、调用 `close()`、弹层展开时点击触发器非 input 区域；清空按钮不关闭弹层）。
- 不修改 `yo-select`（`src/components/select.vue`）、`yo-option`（`src/components/option.vue`）、`selectContext.ts` 的现有行为与 API；不改 `src/components/yo-icon/yo-icon.ts`，不新增/删除 svg，不运行 `npm run icons`。
- `styles/component/select.scss` 当前存在未提交修改（`.yo-select` 的 ellipsis 规则），本次**不改动、不回滚该文件**；cascader 所需的 ellipsis / suffix 样式全部写在自己的 `selectCascader.scss` 中。
- 共享文件仅做追加式修改：`styles/_theme-vars.scss`（追加 `$yo-select-cascader` map）、`styles/index.scss`（追加一行 `@use`）、`src/index.ts`（追加导出）、`src/components/index.ts`（追加 import 与注册）、`unit-tests/vitest.config.ts`（`include` 数组追加测试文件名），以及指定的演示/文档登记点；不重构无关代码，不升级版本号，不新增 npm 依赖。

### 代码与样式硬性约定

- 状态管理：业务状态统一收敛在 `reactive` 的 `state` 中（演示页同理），不用 `ref` 管理业务变量，不引入 Pinia / Vuex。模板 DOM 引用沿用 `select.vue` 的 `ref<HTMLElement | null>(null)`（`rootEl` / `boxEl` / `dropdownEl` / `filterEl`）用于定位与事件判断。
- TypeScript：不写 `any`；不滥用类型断言；对外类型完整导出。
- 禁止防御式代码与无意义兜底：
  - CSS 变量引用一律写 `var(--xxx)`，禁止 `var(--xxx, fallback)`。
  - 不在组件作用域覆盖全局 CSS 变量（如 `--radius-base`、`--color-primary`）。
  - 解析/路径查询失败按前述「业务合法回退 vs 内部异常显式 throw」区分处理，不写 `?? 默认值` 掩盖异常，不新增无意义 `try/catch`。
- SCSS 数值：所有可量化尺寸、间距、圆角、时长、阴影等抽入 `$yo-select-cascader` map 或引用既有主题变量，不在 `selectCascader.scss` 散落魔法值；遵守边框约定（`1px solid var(--color-after-border)`）与 chevron 45deg 几何旋转。
- 代码注释简短，单段注释不超过 3 行，只写必要说明。

### 测试约定（供后续 unit_test 步骤遵守）

- 测试文件：`unit-tests/yo-select-cascader.spec.ts`；必须把 `'yo-select-cascader.spec.ts'` 加入 `unit-tests/vitest.config.ts` 的 `test.include` 数组（当前是显式文件白名单，不加不会被跑到）。
- 只断言用户可见行为：DOM 文本、`style.display`（`'none'` 与非 `'none'`）、显隐状态、class（`__active` / `__selected` / `__disabled` / `__size-*`）、`w.emitted('update:modelValue' / 'open' / 'close')` 或 `onUpdate:modelValue` 回调收到的参数、props 渲染结果。禁止检查 `typeof`、实例类型、内部函数实现或组件内部 `state` 字段细节。
- 用例规模控制在 **5~7 个核心用例以内**（上限 7 个），代码简短直接，单个用例尽量十几行内完成，不堆复杂 setup 辅助函数。建议覆盖的行为面（仅为覆盖面参考，不规定开发先后顺序）：
  - 初始 `modelValue` 回显路径 label 与空值 placeholder；打开后按有效路径展开对应列并标记 `__active` / `__selected`。
  - 点击父节点追加子列且不 emit `update:modelValue`、弹层保持展开；点击叶子 emit 完整路径数组并收起弹层（`style.display` 变为 `none`）且触发 `close`。
  - `disabled` 父节点不展开、`disabled` 叶子不选中（含祖先 disabled 的级联影响）。
  - `filterable` 下输入关键字只显示匹配的叶子扁平结果（`filter-item` 文本为完整路径 label），点击结果 emit 路径 values 并收起清空关键字；无匹配显示 `emptyText`。
  - 清空按钮在 hover 或有展开且非禁用时出现，点击 emit `[]`、不触发 `open`/`close` 显隐切换；`disabled` 整框点击不展开。
  - 点击外部关闭弹层、`open` / `close` 事件幂等、`size` 同步映射到触发器与弹层 class（可合并进上述用例，总数不超 7）。
- jsdom 环境注意：
  - 弹层 teleport 到 `document.body`，弹层与选项查询用 `document.querySelector` / `document.querySelectorAll`（推荐按 `.yo-select-cascader-dropdown` 或 `[data-test="..."]` 查），不要只用 `w.find` 查弹层内部。
  - `mount` 时传 `attachTo: document.body`，每个用例末尾调用 `w.unmount()`；`vitest.setup.ts` 的 `afterEach` 只清 `document.body.innerHTML`，不能替代组件卸载移除 document 监听。
  - `settle()` 沿用 `unit-tests/yo-select.spec.ts` 的写法：`await nextTick()` → `await new Promise<void>((r) => setTimeout(r, 0))` → `await nextTick()`（等待 `v-show`、nextTick 定位与 Transition 更新稳定）。
  - 模拟受控 `modelValue` 更新时可在 props 中传 `'onUpdate:modelValue': (v: string[]) => void w.setProps({ modelValue: v })`（参考 `yo-select.spec.ts`），或直接断言 `w.emitted('update:modelValue')` 的载荷。
  - jsdom 中 `offsetWidth`、`clientWidth` 默认是 0、`getBoundingClientRect` 全 0：实现中的定位计算不得因此报错或产生 `NaN`；测试默认断言显隐与 class/事件即可，**不要断言非零像素定位**（除非用例自行 mock `getBoundingClientRect`）。
- 运行与校验命令（在项目根目录 `D:\workspace\voyo\yo-ui` 执行）：
  - 只跑本次单测：`npx vitest run --config unit-tests/vitest.config.ts yo-select-cascader`。
  - 类型检查：`npx vue-tsc --noEmit`（确认本次新增/修改文件不引入新的类型错误；若仓库存在历史类型报错，在结果中记录说明即可，不强行修改无关文件）。
  - 不执行 `npm run build`，不执行 `npm run icons`。如需验证 SCSS 编译，可用内存编译（不落盘 dist）：
    `node -e "import('sass-embedded').then(s=>{s.compile('styles/index.scss',{loadPaths:['styles','node_modules']});console.log('scss ok')})"`。
