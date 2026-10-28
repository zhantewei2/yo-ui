# yo-select / yo-option 开发计划（前端）

> 范围与边界文档。开发顺序（是否先行单测等）由后续 unit_test 环节决定，本计划不涉及 checkbox 相关改动。

## 一、功能范围（做什么）

### 1. yo-select 核心交互
- 新建 `src/components/select.vue`，作为替代原生下拉选择框的单选选择器：
  - `v-model`（`modelValue` + `update:modelValue`），值类型按 `string` 处理（遵循项目数据 ID 规范，禁止 `Number()` / `parseInt()` 转换）；
  - `placeholder`、`disabled`、`label`（复用 yo-input 的 label 展示方式）等基础属性；
  - 触发器外观复用 yo-input 的样式风格（`yo-input-wrapper` / `yo-input-appear` 体系，或与之等价的类结构），呈现为一个输入框，含聚焦态、选中值/占位符展示、展开箭头（suffix 区域）；
  - 弹层复用 yo-dropdown：选项列表放在其 content 插槽中，展开/收起、弹层定位（`decideRect` 定位、移动端背景遮罩、外部点击关闭、`open`/`close` 事件）均由 dropdown 提供；
  - 选中交互：点击 yo-option 更新 `modelValue` 并收起弹层；再次展开时高亮当前选中项；
  - 关键交互节点添加 `data-test` 标记（触发器、选项等）。
- 若 dropdown 当前未对外暴露 `open()` / `close()` 控制能力，允许对 `src/components/dropdown.vue` 做**最小增强**（如 `defineExpose`），不改变其既有行为与对外 API。
- 状态统一收敛在组件内 `reactive` state 中，方法可被测试直接调用；类型完整、无 `any`。

### 2. yo-option
- 新建 `src/components/option.vue`，作为 yo-select 的选项：
  - 属性：`value`（`string`）、`label?`（缺省时展示默认插槽文本）、`disabled?`；
  - 通过 provide/inject（或等价父子通信）注册到最近的 yo-select，并回传选中/禁用状态；
  - 样式复用 dropdown 中 item 的风格（`.yo-dropdown-item` 体系），含 hover、选中高亮、禁用态；
  - 不被 yo-select 包裹时不报错（无注入时降级为普通展示）。
- 关键节点添加 `data-test` 标记。

### 3. 样式
- 新建 `styles/component/select.scss`、`styles/component/option.scss`（参考 `styles/component/footerPlate.scss` 的组织方式）：
  - 所有量化样式值（尺寸、间距、圆角、颜色、时长等）抽成变量，禁止写死魔法值；
  - 组件级配置用组件 map `$yo-select` / `$yo-option`，统一定义在 `styles/_theme-vars.scss` 并带 `!default`；
  - 组件 scss 通过 `@use "../_vars" as vars` + `map.get(vars.$yo-select, "key")` 取值（`_vars` 已 forward `_theme-vars`）；
  - 颜色等尽量走 `var(--xxx)` CSS 变量；非必要不写 component 级 scoped 样式；
  - 在 `styles/index.scss` 中 `@use "component/select"`、`@use "component/option"` 注册，保证 `scripts/build-styles.mjs` 构建产物包含新样式。

### 4. 导出与构建
- `src/components/index.ts`：注册 `yo-select`、`yo-option` 全局组件；
- `src/index.ts`：命名导出 `YoSelect`、`YoOption`；
- 样式经现有 `scripts/build-styles.mjs`（编译 `styles/index.scss` → `dist/style.css` / `dist/yo-ui.css`）正常产出，无需改动构建脚本。

### 5. test 展示页
- 新建 `test/src/pages/YoSelectPage.vue`（参考 `YoDropdownPage.vue` / `YoInputPage.vue` 的页面结构与卡片风格），演示：
  - 基础单选（v-model + placeholder）；
  - label、禁用项 / 禁用整框；
  - 选中态回显与 open/close 事件观测；
- 在 `test/src/router.ts` 注册 `/yo-select` 路由，并在 `test/src/pages/Home.vue` 组件导航列表中补充入口；
- 文档：若遵循现有惯例，可补 `docs/components/yo-select.md`（可选）。

## 二、功能边界（不做什么 / 约定）

- **不做多选**（multiple / tags / 最多可选数等），仅单选。
- **不做搜索过滤 / 远程加载**（filterable、autocomplete、分页等），不是原生 select 语义必需项。
- **不做**键盘导航增强（方向键/回车选中等）、虚拟滚动、分组选项（option-group）、异步数据源——除非实现过程中发现原生下拉语义必须，否则留待后续迭代。
- **不改动 checkbox**，不使用 checkbox 拼装选项；开发顺序由后续 unit_test 决定。
- **复用方式约定**：
  - 弹层能力一律复用 yo-dropdown（teleport 定位、开合动画、外部点击关闭），不复制 `posUtils` 逻辑到 select；
  - 触发器外观复用 yo-input 的样式体系（类结构 / 占位符 / label / suffix 模式），但 select 不强行挂 `<input>` 编辑——它是选择器不是文本输入框（必要时参考 `asBtn` 展示模式）；
  - 对 dropdown 的改动仅限最小、向后兼容的能力暴露，不重写其定位与事件机制。
- **样式约定**：遵循项目 SCSS 约定（`_theme-vars.scss` 组件 map + `!default`、`map.get` 取值、CSS 变量优先、复用 `styles/` 公共类），不引入新的全局魔法值。
- **代码约定**：状态用 `reactive` 不用 `ref`；数据 ID 一律 `string`；无 `any`；关键交互节点带 `data-test`；图标按需懒加载（Font Awesome / yui-icon 现有方式）。
