# yo-select-cascader 前端单元测试文档

依据 `plan_frontend.md` 编写。本文同时给出后续开发/测试需遵守的需求契约基线与分组测试用例：运行时 DOM 单测共 **6 个 `it` 用例**（分布在 大功能1 ~ 大功能4，满足 5~7 个且不超 7 个的限制）；「工程接入与文档配套验证」（大功能5）为非运行时核对项，不计入这 6 个 `it`。

## 实现顺序说明

按「无依赖的基础契约在前、依赖前序行为的上层契约在后」排列，各大功能依赖顺序如下：

1. 大功能1 基础触发器契约（回显、清空、禁用与 size class）——`依赖: 无依赖`。组件挂载、触发器回显、清空、整框禁用与 `size` class 是最底层行为，不依赖列联动或筛选；测试文件与 `vitest.config.ts` 的 `include` 登记作为本步可运行基础一并就位。
2. 大功能2 级联列联动与叶子选中契约——`依赖: 依赖大功能1`。在大功能1 的触发器可打开、路径回显与 `update:modelValue` 基础语义之上，验证多列展开链路、高亮 class、叶子选中与缓存回显。
3. 大功能3 可选性守卫、弹层开关幂等与外部点击关闭——`依赖: 依赖大功能2`。基于已能渲染多列并选中的弹层，验证节点 `disabled`、公开 `open()`/`close()` 幂等与 document 外部点击关闭。
4. 大功能4 filterable 筛选契约——`依赖: 依赖大功能3`。复用前序已验证的弹层开关、回显、`close` 收口与 emit 语义，验证筛选模式切换、扁平匹配、祖先禁用与空态。
5. 大功能5 工程接入与文档配套验证——`依赖: 依赖大功能4`。在全部运行时行为与 DOM 单测就绪后，统一核对全局/命名/类型导出、SCSS 编译与入口、演示页路由导航、文档与 MCP 登记、`vue-tsc` 及独立单测命令。

> 大功能之间的依赖顺序用于组织实现与验证节奏；每个大功能内部的 checkbox 列出该组全部用例/核对项，同组内条目之间不强制先后。

## 公共需求契约与测试环境约定（提取自 plan_frontend.md）

### 文件、导出与类型契约

- 组件文件固定为 `src/components/selectCascader.vue`；标签 `<yo-select-cascader>`；命名导出组件 `YoSelectCascader`；类型导出 `YoSelectCascaderOption`。
- 根元素类名固定为 `yo-select-cascader yo-input-wrapper`，整框禁用时额外挂 `__disabled`；顶部 label 为 `._label`（仅 `props.label` 非空时渲染）。
- 触发器外层定位/hover 容器类名统一为 `yo-select-cascader-box`（对应组件内 `ref="boxEl"`，本测试文档以该类名定位 hover 区域；实现时保持该类名一致）；可点击触发器主体为 `.yo-input-appear`，同时挂 `data-test="trigger"`、`role="combobox"`、`:aria-expanded="state.show"`、`:aria-disabled="props.disabled || undefined"` 与 `:class="{ '__focus': state.show, [sizeCls]: !!sizeCls }"`。
- `YoSelectCascaderOption` 字段契约：`value: string`（必填）、`label: string`（必填）、`disabled?: boolean`、`children?: YoSelectCascaderOption[]`。所有 `value` 与路径值均为 `string`，禁止 `Number()` / `parseInt()` 转换。数据约定：同一 `children` 数组内兄弟节点 `value` 唯一；不同父节点下的 `children` 允许出现相同 `value`，选中路径由完整 `modelValue` 数组区分（测试数据利用这一点验证按完整路径匹配而非单 value 匹配）。
- 数据源固定走 `options` prop 树，不使用 `yo-option` 插槽注册；不修改 `select.vue`、`option.vue`、`selectContext.ts`。

### Props 默认值契约

| Prop | 类型 | 默认值 | 测试关注点 |
|---|---|---|---|
| `modelValue` | `string[]` | `() => []` | 空数组视为未选中，显示 placeholder |
| `options` | `YoSelectCascaderOption[]` | `() => []` | 第 0 列数据源 |
| `placeholder` | `string` | 无强制默认（同 `yo-select`） | 未选中且无路径文本时展示 |
| `label` | `string` | 无默认 | 顶部 `._label` 文案 |
| `disabled` | `boolean` | `false` | 整框禁用不可展开、无清空按钮 |
| `clear` | `boolean` | `true` | 是否允许出现清空按钮 |
| `filterable` | `boolean` | `false` | 默认非筛选 input（`span._input`） |
| `separator` | `string` | `' / '` | 路径 label 拼接与筛选匹配串连接符 |
| `size` | `'mini' \| 'small' \| 'now' \| 'medium' \| 'strong' \| 'large'` | 无默认 | `__size-${size}` 挂到触发器 `.yo-input-appear` 与弹层根 |
| `emptyText` | `string` | `'无匹配数据'` | 筛选无匹配时的文案 |

### Events、Expose 与显隐契约

- Events：
  - `update:modelValue`：参数为 `[val: string[]]`。点击叶子/可用筛选项发完整路径 values 新数组；点击清空按钮发 `[]`；点击父级节点、`disabled` 节点不发出。
  - `open`：仅在弹层从关闭变为展开时触发 1 次（`open()` 幂等；`props.disabled` 时不触发）。
  - `close`：仅在弹层从展开变为关闭时触发 1 次（`close()` 幂等；`close()` 内同时清空 `keyword`）。
- `defineExpose({ state, open, close, selectedLabel })`：公开 `open()` / `close()` 可通过组件 ref（测试中 `w.vm.open()` / `w.vm.close()`）调用；测试只断言调用后的 DOM、`style.display` 与 `emitted` 事件，不读取 `state` 字段或 `selectedLabel` 内部计算值。
- 弹层使用 `teleport to="body"` + `<transition name="yo-select">` + `v-show="state.show"`：
  - 弹层根类名 `yo-select-cascader-dropdown`，带 `data-test="dropdown"`、`@click.stop`、`:class="{ [sizeCls]: !!sizeCls }"`。
  - 因为使用 `v-show`，弹层**始终在 DOM 中**：隐藏时 `el.style.display === 'none'`，展开时 `el.style.display` 为非 `'none'`（通常为 `''`）。尺寸类 `__size-*` 即使未展开也可直接在弹层根节点上断言。
  - 弹层挂在外层 `body` 下而非组件根元素内（`document.body.contains(dropdown)` 为 true、`wrapper.element.contains(dropdown)` 为 false）。

### `data-test` 选择器契约

| 节点 | `data-test` 值 | 备注 |
|---|---|---|
| 触发器 `.yo-input-appear` | `trigger` | 非 input 区域点击切换开关 |
| filterable 的 `input._input` | `filter-input` | 非 filterable 时是 `span._input`，无此 test 标记 |
| 清空图标 `YoIconClose` | `clear` | 另有 `aria-label="clear"`、`@mousedown.prevent`、`@click.stop` |
| 弹层根 `.yo-select-cascader-dropdown` | `dropdown` | teleport 到 body |
| 级联列 `.yo-select-cascader-column` | `column` | 非筛选态渲染 |
| 级联节点项 `.yo-select-cascader-item` | `cascader-item` | 非筛选态列内项 |
| 筛选结果项 `.yo-select-cascader-item` | `filter-item` | 筛选态扁平结果项 |
| 筛选空态 `.yo-select-cascader-empty` | `empty` | 文本为 `emptyText` |

补充 class 契约：触发器 `span._input` 未选中时带 `__placeholder`（内部 placeholder 文案元素类为 `._input-placeholder`）；级联项 class 含 `__active`（当前展开链路项）、`__selected`（完整路径匹配 `modelValue` 的叶子项，选中色 `var(--color-primary)`）、`__disabled`（禁用项）。

### 样式与非运行时契约（不在 DOM 单测中断言计算样式）

- 样式文件 `styles/component/selectCascader.scss`，在 `styles/index.scss` 中紧跟 `@use "component/select";` 之后 `@use "component/selectCascader";`；组件 SFC 不写 `<style>`。
- `$yo-select-cascader` map 定义在 `styles/_theme-vars.scss` 且带 `!default`、键名 kebab-case；组件 scss 通过 `@use "../_vars" as vars` + `map.get(vars.$yo-select-cascader, "key")` 取值；CSS 变量不写兜底值、不覆盖全局 CSS 变量。
- `selectCascader.scss` 自身 `.yo-select-cascader` 作用域内必须有：`.yo-input-appear ._input` 的 `min-width: 0` 与 Ellipsis（`dep.Ellipsis()`）、`._input-suffix { flex-shrink: 0 }`；弹层 `margin-top` 取 `popup-gap`，列间分隔与边框统一 `1px solid var(--color-after-border)`，箭头用 CSS `border-top`/`border-right` 旋转 `45deg`（不新增 svg）。
- 定位 `updatePosition()`：在 `nextTick` 执行，`top` 取触发器 `bottom`（间距靠 SCSS `popup-gap`），`left` 对齐触发器 `left` 并夹在 `[0, screenW - dropdownWidth]`（下拉比屏幕宽时取 0），不写死弹层宽度等于触发器宽度，不用 `decideRect` 的水平居中。

### jsdom + vitest 测试纪律与工具约定

- 测试文件固定：`unit-tests/yo-select-cascader.spec.ts`，直接 `import SelectCascader from '../src/components/selectCascader.vue'`（组件内部已直接 import 图标，且 `vitest.config.ts` 已配 `vue()` 与 `yoIconRawPlugin`，无需额外全局注册图标）。参考写法对照 `unit-tests/yo-select.spec.ts`。
- `unit-tests/vitest.config.ts` 当前 `test.include` 是显式白名单数组：`['yo-select.spec.ts', 'yo-input.spec.ts', 'yo-drawer.spec.ts', 'yo-icon.spec.ts', 'yo-esc-close.spec.ts']`；必须追加 `'yo-select-cascader.spec.ts'`，否则文件不会被识别执行。
- **真实 teleport，不 stub**：`unit-tests/vitest.setup.ts` 只有 `afterEach` 清空 `document.body.innerHTML`，没有 stub teleport，也不会移除组件挂在 document 上的监听。因此：
  - 查询弹层、列、选项、筛选项、空态必须用 `document.querySelector` / `document.querySelectorAll`（例如按 `.yo-select-cascader-dropdown`、`[data-test="column"]`、`[data-test="cascader-item"]`、`[data-test="filter-item"]` 查询），不要只用 `wrapper.find` 查弹层内部；触发器、input、clear 在根元素内，可用 `wrapper.find`。
  - `mount` 传 `attachTo: document.body`；每个 `it` 末尾必须显式 `w.unmount()`（即使断言中途失败也靠良好用例隔离保证清理，`vitest.setup.ts` 清 innerHTML 不能代替 `unmount()` 移除 document click 监听）。
  - 为防历史 `teleport` stub 全局残留，本文件不修改全局 `config.global.stubs`，保持默认真实 teleport。
- `settle()` 等待节奏（文字描述，参照 `yo-select.spec.ts` 第 7~11 行）：先 `await nextTick()`，再等待一个宏任务 `setTimeout`（时长 `0`ms，用 `new Promise` 包装 resolve），最后再 `await nextTick()`。触发器点击、input `setValue`、选项原生 `.click()`、外部 document click 之后都 `await settle()` 再做断言。
- 触发事件方式：
  - 触发器展开/收起：`w.find('[data-test="trigger"]').trigger('click')` 后 `settle()`。
  - 弹层内选项点击：用 `document.querySelectorAll('[data-test="cascader-item"]')`（或 `filter-item`）取 `HTMLElement` 后调用原生 `.click()` 再 `settle()`（原生 click 冒泡，可真实检验弹层根 `@click.stop` 是否阻止 document 误关）。
  - hover 清空按钮：对 `w.find('.yo-select-cascader-box')` 执行 `trigger('mouseenter')` / `trigger('mouseleave')` 后 `settle()`。
  - 筛选输入：`w.find('input._input').setValue('关键字')` 后 `settle()`（触发 v-model setter 写 `keyword`）。
  - 外部点击：`document.documentElement.dispatchEvent(new MouseEvent('click', { bubbles: true }))`（必须 `bubbles: true` 才会冒泡到 document 监听）后 `settle()`。
- `modelValue` 受控同步两种写法按场景选用：
  - 单次交互：先断言 `w.emitted('update:modelValue')` 的载荷（如最后一次 emit 的第一个参数 `toEqual` 预期数组），再 `await w.setProps({ modelValue: ... })` 驱动回显更新。
  - 连续多次选中/清空交互：mount props 中传 `'onUpdate:modelValue'` 回调，在回调里调用 `w.setProps({ modelValue: v })`（同 `yo-select.spec.ts` 第 71 行），模拟真实 `v-model`。
- 「未 emit」断言：比较目标操作前后 `w.emitted('update:modelValue')` 的次数（未触发过按 0 次计），而不是盲目假设整个用例从未 emit 过。
- 只断言用户可见结果：DOM 文本、`input` 元素的 `.value` 与 `placeholder` / `readOnly` 属性、`el.style.display`、class、`aria-*` 属性、`w.emitted(...)` 参数。禁止 `typeof`/`instanceof` 检查，禁止读取 `w.vm.state` 内部字段，禁止对内部函数做 spy。TS 不写 `any`（必要时用 `as HTMLElement` / `as HTMLInputElement`）。
- **jsdom 样式与尺寸限制**：vitest 只编译 SFC，不引入 `styles/index.scss`，因此**不要断言外部 SCSS 提供的 computed style**（如 `position: fixed`、背景色、`var(--color-primary)`、ellipsis、`flex-shrink`），这类契约由「大功能5」的 SCSS 源码检查与内存编译验证。`v-show` 的显隐只看内联 `el.style.display`。jsdom 默认 `offsetWidth` / `clientWidth` 为 0、`getBoundingClientRect` 全 0：断言不依赖非零像素定位（如需补充定位检查，仅断言 `el.style.top`/`el.style.left` 已被赋值且不含 `'NaN'`），实现需保证 0 尺寸下不报错。
- 运行与检查命令（在项目根目录 `D:\workspace\voyo\yo-ui` 执行）：
  - 独立只跑本次单测：`npx vitest run --config unit-tests/vitest.config.ts yo-select-cascader`
  - 类型检查：`npx vue-tsc --noEmit`（只要求不引入新增错误；历史报错记录说明即可，不改无关文件）
  - 不跑 `npm run build`、不跑 `npm run icons`。

---

## 大功能1 基础触发器契约（回显、清空、禁用与 size class）
依赖: 无依赖

本大功能需求点（来自 plan_frontend.md）：

- 非 `filterable` 触发器为 `<span class="_input">`（带 `__placeholder` 状态与 `._input-placeholder` 子节点），不是 `input`；`label` prop 非空时渲染顶部 `._label`。
- `selectedLabel` 回显优先级：① `modelValue` 为空数组 → `''`（显示 placeholder）；② `findOptionPath(options, modelValue)` 在当前 `options` 树完整命中 → 用 `separator` 连接各级 `label`；③ 树中未完整命中但 `state.cached` 的 values 与当前 `modelValue` 满足 `isSamePath` → 用缓存 labels 与当前 `separator` 连接；④ 其余 → `modelValue.join(separator)` 原始 value 连接。
- `size` 映射为 `__size-${size}`，同时挂到触发器 `.yo-input-appear` 与弹层 `.yo-select-cascader-dropdown`（弹层由 `v-show` 控制，未展开也在 DOM 中可直接断言 class）。
- `showClear = props.clear && props.modelValue.length > 0 && !props.disabled && (state.show || state.hover)`。满足时渲染 `data-test="clear"`，否则显示下拉箭头 `YoIconArrowDown`。
- `clearValue()`：禁用时不执行；否则清空缓存与 `keyword`，emit `update:modelValue` 为 `[]`（空数组，不是空字符串），**不改变弹层 `state.show`**（不 emit `open`/`close`）。清空图标带 `@mousedown.prevent` 与 `@click.stop`（点击清空不会冒泡触发触发器开关切换）。
- `props.disabled` 为 true 时：根挂 `__disabled`，点击触发器不展开、不 emit `open`，不显示清空按钮。
- 本组测试前置：新建 `unit-tests/yo-select-cascader.spec.ts` 并把 `'yo-select-cascader.spec.ts'` 加入 `unit-tests/vitest.config.ts` 的 `test.include` 数组（独立运行命令能识别到该文件）。

- [x] 用例 1：初始回显优先级、空值 placeholder、原始 value 回退与 label/separator 展示
  - 测试目标：验证非 filterable 触发器结构、`modelValue` 回显优先级中的「空数组 → 树中完整命中 → 原始 value 回退」分支，以及 `placeholder` / `label` / `separator` 生效。覆盖断言点：根类、`span._input` 类型与 `__placeholder`、`.text()` 文本、`._label` 文本、`data-test="filter-input"` 不存在。
  - 操作步骤：
    - 准备 2 级 `options`（如 `p1` label `'浙江省'`，其 children 含 `c1` label `'杭州市'`；`p2` label `'北京市'`），以 `modelValue: ['p1', 'c1']`、`placeholder: '请选择地区'`、`label: '所在地区'` 挂载（`attachTo: document.body`），`settle()`。
    - 断言回显后，用 `w.setProps({ modelValue: [] })` 切换为空数组并 `settle()`。
    - 再 `setProps({ modelValue: ['not-in-tree', 'leaf-x'] })`（树中找不到）并 `settle()`。
    - 再 `setProps({ modelValue: ['p1', 'c1'], separator: ' > ' })` 并 `settle()`。
    - 结束 `w.unmount()`。
  - 预期结果：
    - 初始：根同时含 `yo-select-cascader`、`yo-input-wrapper`；存在 `._label` 且文本为 `'所在地区'`；触发器内是 `span._input`（不是 `input`），`.yo-input-appear` 文本含 `'浙江省 / 杭州市'`，不含 placeholder；弹层 `style.display` 为 `'none'`；不存在 `[data-test="filter-input"]`。
    - `modelValue` 为 `[]` 时：`span._input` 带 `__placeholder` class，触发器文本含 `'请选择地区'`。
    - 树中查不到的 `modelValue`：触发器文本含 `'not-in-tree / leaf-x'`（原始 value 用默认 `' / '` 拼接）。
    - 自定义 `separator` 后：触发器文本含 `'浙江省 > 杭州市'`，不再含 `'浙江省 / 杭州市'`。

- [x] 用例 2：清空按钮显隐与 emit、清空不改弹层显隐、整框禁用与 size class
  - 测试目标：验证 `clear`/`modelValue`/`disabled`/`hover`/`show` 共同决定清空按钮显隐，清空发出 `[]` 且不切换弹层、不发 `open`/`close`，以及整框禁用与 `size` class 同步。覆盖断言点：`[data-test="clear"]` 存在性、`w.emitted` 参数与次数、根 `__disabled`、根与触发器及弹层的 class、`style.display`。
  - 操作步骤：
    - 用 `modelValue: ['p1']`、`options`（`p1` 为带 children 的节点）挂载（`clear` 与 `disabled` 走默认值），`attachTo: document.body`；先断言未 hover 未展开时无清空按钮。
    - 对 `.yo-select-cascader-box` `trigger('mouseenter')` 后 `settle()`，点击出现的 `[data-test="clear"]` 后 `settle()`；再 `trigger('mouseleave')` 后 `settle()`。
    - `setProps({ clear: false, modelValue: ['p1'] })` 并 hover 后 `settle()`，检查清空按钮，然后恢复 `clear: true`。
    - 让弹层保持收起，直接 `setProps({ size: 'mini' })` 检查触发器与弹层 class；再点击 `[data-test="trigger"]` 打开弹层，`setProps({ modelValue: ['p1'] })` 后 `settle()`，点击展开态下的 `[data-test="clear"]` 后 `settle()`。
    - 另挂载一个 `disabled: true` 且带 `modelValue` 的实例（或 `setProps({ disabled: true, modelValue: ['p1'] })`），hover 后点击触发器并 `settle()`，断言结束 `w.unmount()`。
  - 预期结果：
    - 未 hover 且未展开时：`[data-test="clear"]` 不存在；mouseenter 后 `[data-test="clear"]` 出现。
    - hover 点击清空：最后一次 `update:modelValue` 的事件参数数组第一个元素为 `[]`（长度 0 的数组，非 `''`）；受控同步 `modelValue: []` 后触发器恢复 placeholder；弹层 `style.display` 始终为 `'none'`（未被打开），`open` 与 `close` 事件均未触发（次数为 0）；mouseleave 后 `modelValue` 已空则清空按钮消失。
    - `clear: false` 且有值、hover 时：`[data-test="clear"]` 仍不存在。
    - `size="mini"`：`.yo-input-appear` 含 `__size-mini`，`.yo-select-cascader-dropdown` 也含 `__size-mini`（未展开即可断言）。
    - 弹层展开且有值时点击清空：弹层保持展开（弹层 `style.display` 仍不是 `'none'`），`open` 次数保持 1、`close` 次数保持 0（点击清空未冒泡切换弹层）；最后一次 `update:modelValue` 首参仍为 `[]`（未开受控同步时 `modelValue` prop 保持原值不影响这些断言）。
    - `disabled: true`：根 `.yo-select-cascader` 含 `__disabled`；即使 hover 也没有 `[data-test="clear"]`；点击触发器后弹层 `style.display` 仍为 `'none'`，没有新增 `open` 事件。

## 大功能2 级联列联动与叶子选中契约
依赖: 依赖大功能1

本大功能需求点（来自 plan_frontend.md）：

- 非筛选态（`isFiltering` 为 false，即 `!props.filterable || !state.show || keyword.trim() === ''`）：弹层内多列 `.yo-select-cascader-column` 横向排列，列节点 `data-test="column"`，列内项 `.yo-select-cascader-item` 且 `data-test="cascader-item"`。
- `columns` 规则（列下标 `colIndex` 从 0 开始，第 0 列为根节点列）：第 0 列为 `props.options`；第 N 列（`colIndex = N`）为第 N-1 列当前展开项的非空 `children`（只有展开项存在且 `children` 非空才产生下一列）。下文统一直写 `colIndex`，避免「第 1 列」的 0/1 基歧义。
- `state.expanded` 为当前展开链路上的各级父节点 `value` 数组。打开弹层 `open()` 时：先清空 `keyword`；若当前 `modelValue` 非空且 `findOptionPath` 在树中完整命中，则 `expanded` 取命中路径上有非空 `children` 的节点 value（各级父节点）；否则 `expanded = []`，只显示第 0 列。
- 点击列内项（`colIndex` 为列下标，从 0 开始）：
  - `item.disabled` → 直接返回，无任何效果。
  - 有非空 `children` → `state.expanded` 变为 `state.expanded.slice(0, colIndex)` 追加 `item.value`（截断该层之后并替换当前层），后续列联动刷新，弹层保持打开，**不** emit `update:modelValue`。
  - 叶子（无 `children` 或空数组）→ 完整路径 values 为 `state.expanded.slice(0, colIndex)` 拼接 `item.value`，缓存 label 路径后 emit `update:modelValue` 为该完整路径数组，调用 `close()` 关闭弹层并触发一次 `close`（`close()` 清空 `keyword`）。
- 高亮 class 公式（用户可见 class）：
  - `__active`：`state.expanded[colIndex] === item.value`（展开链路上的父级项）。
  - `__selected`：`isLeaf(item)` 且该项在当前列中的完整路径 `state.expanded.slice(0, colIndex).concat(item.value)` 与 `props.modelValue` 满足 `isSamePath`（长度相等且逐位相等）。
  - `__disabled`：级联列中取节点自身 `item.disabled`（与筛选态的祖先或值规则区分开）。
- 有非空 `children` 的项右侧渲染展开箭头元素（类 `.yo-select-cascader-arrow`，CSS border chevron），叶子项不渲染该箭头。

- [x] 用例 3：打开初始展开路径、`__active`/`__selected` 路径高亮与父节点切换联动（不 emit、不误关）
  - 测试目标：验证有效 `modelValue` 打开时自动展开各级父列并高亮选中叶子、无效 `modelValue` 只显示第一列、点击父节点截断并刷新子列且不 emit `update:modelValue`，以及弹层 teleport 位置、根 `@click.stop` 与 `aria-expanded`。覆盖断言点：`[data-test="column"]` 数量、`[data-test="cascader-item"]` 文本与 `__active`/`__selected`/`__disabled` 分布、箭头存在性、`style.display`、`w.emitted`、弹层 DOM 归属与 `aria-expanded`。
  - 操作步骤：
    - 准备 3 级树：`p1`（label `'浙江省'`）→ `c1`（label `'杭州市'`）→ 叶子 `x`（label `'东湖'`）；另一父分支 `p2`（label `'江苏省'`）→ `c2`（label `'南京市'`）→ 同样 `value: 'x'` 的叶子（label `'栖霞'`），另可在根列或子列放一个 `disabled: true` 的项。
    - 用 `modelValue: ['p1', 'c1', 'x']`、`size: 'small'` 挂载（`attachTo: document.body`），初始先断言弹层隐藏；点击 `[data-test="trigger"]` 展开并 `settle()`，检查弹层 DOM 归属、`aria-expanded`、列数与各列高亮、箭头与 `__disabled`。
    - 在 `colIndex = 0` 的根列中点击 `p2` 对应项（原生 `.click()`）并 `settle()`，检查列截断、`__active` 变化与事件次数。
    - 再在此时 `colIndex = 1` 的列中点击 `c2` 并 `settle()`，检查新渲染出的第 3 列中 `value` 同为 `'x'` 的 `'栖霞'` 项是否带 `__selected`。
    - 另挂载 `modelValue: ['missing-a', 'missing-b']` 的实例并点击 trigger 打开，`settle()` 后检查列数，最后全部 `unmount()`。
  - 预期结果：
    - 初始未打开：弹层 `style.display === 'none'`，触发器 `aria-expanded` 为 `'false'`。
    - 首次打开后：弹层存在于 `document.body` 内但不在 `wrapper.element` 内；弹层 `style.display` 不是 `'none'`，触发器 `aria-expanded` 为 `'true'`；emit 了 1 次 `open`；弹层根含 `__size-small`。
    - 首次打开的列与高亮：`column` 数量为 3（`colIndex = 0, 1, 2`）；`colIndex = 0` 列中 `p1` 有 `__active`、`colIndex = 1` 列中 `c1` 有 `__active`（每列各 1 个 `__active`）；`colIndex = 2` 列中 `'东湖'`（value `'x'`）有 `__selected`；有非空 `children` 的项含 `.yo-select-cascader-arrow`、叶子项不含；`disabled: true` 的项带 `__disabled`。
    - 点击 `colIndex = 0` 的父节点 `p2` 后：`state.expanded` 截断为 `['p2']`，`column` 数量由 3 变为 2（原 `c1` 列与叶子列被截掉，只余根列和 `p2` 的子列）；`__active` 只在 `colIndex = 0` 的 `p2` 上，根列的 `p1` 不再有 `__active`；`update:modelValue` 次数仍为 0（父级展开不 emit）；弹层 `style.display` 仍不是 `'none'`（原生 click 冒泡到弹层被 `@click.stop` 拦截，未触发 document 外部关闭）；`open` 次数仍为 1。
    - 再点击 `colIndex = 1` 的 `c2` 后：`column` 数量变为 3；新叶子列里 `'栖霞'` 的 `value` 虽也是 `'x'`，但其完整路径为 `['p2', 'c2', 'x']` 不等于 `modelValue` `['p1', 'c1', 'x']`，因此 `'栖霞'` 项**不带 `__selected`**（证明 `__selected` 按完整路径匹配而非只比 value）；`update:modelValue` 次数仍保持 0，弹层仍展开。
    - 无效 `modelValue: ['missing-a', 'missing-b']` 打开时：`column` 数量仅为 1（只显示第 0 列），且不报错。

- [x] 用例 4：叶子点击选中完整路径 emit、关闭与 `close` 事件，以及 options 变更后的 label 优先级与缓存回显
  - 测试目标：验证从任意父分支点击叶子时 emit 根到叶的完整 `value` 数组（而非仅叶子 value、也非叠加旧分支 value），选中后关闭弹层并缓存 label，以及 `selectedLabel` 的「options 树最新 label 优先于 cached 缓存、cached 优先于原始 value」回退链。覆盖断言点：`w.emitted('update:modelValue')` 载荷、`close` 次数、弹层 `style.display`、触发器文本。
  - 操作步骤：
    - 准备 `options`：分支 `p1`（value `'p1'`，label `'甲省'`）→ `c1`（value `'c1'`，label `'乙市'`）→ 叶子 `x`（value `'x'`，label `'丙区'`）；另一分支 `p2`（value `'p2'`，label `'丁省'`）→ 叶子 `y`（value `'y'`，label `'戊县'`）。初始 `modelValue: []` 挂载（`attachTo: document.body`）。
    - 点击触发器打开并 `settle()`，依次点击 `colIndex = 0` 列的 `p2` 项、再点击出现的 `colIndex = 1` 列中 `y`（label `'戊县'`）项（每次点击后 `settle()`）；断言 emitted 后，将 `update:modelValue` 最后载荷通过 `w.setProps({ modelValue: ... })` 同步并 `settle()`，记录触发器文本。
    - 再次点击触发器打开并 `settle()`，依次点击 `p1` → `c1` → `x`（每层点击后 `settle()`），断言最后一次 emit 后 `setProps` 同步 `modelValue` 并 `settle()`（此时选中缓存已由这次叶子点击写入，缓存 labels 为 `['甲省', '乙市', '丙区']`）。
    - 缓存与树 label 优先级验证（保持当前 `modelValue` 不变，用 `setProps` 改 `options`）：① 将 `options` 中叶子 `x` 的 label 改为 `'丙区新名'`（路径 `['p1', 'c1', 'x']` 仍在树中）并 `settle()`；② 将 `options` 整体替换为只含 `p2` 分支的新树（路径不在 `options` 中）并 `settle()`；③ 再将 `modelValue` 改为既无缓存又不在树中的 `['other', 'zzz']` 并 `settle()`。最后 `w.unmount()`。
  - 预期结果：
    - 初始打开时只显示 1 个 `column`；点击父节点 `p2` 后 `column` 变为 2 个且不 emit `update:modelValue`。
    - 点击叶子 `y`：最后一次 `update:modelValue` 的首个参数 `toEqual` `['p2', 'y']`（不是 `['y']`）；`close` 触发 1 次；弹层 `style.display` 变为 `'none'`；同步 `modelValue` 后触发器文本含 `'丁省 / 戊县'`。
    - 再次选中 `p1` → `c1` → `x` 时：最后一次 `update:modelValue` 载荷 `toEqual` `['p1', 'c1', 'x']`（完整根到叶路径，既不混入旧路径 `p2`/`y`，也不是累加 `['p2', 'y', ...]`）；同步后触发器文本含 `'甲省 / 乙市 / 丙区'`。
    - label 优先级三步断言：① `options` 中 label 改为 `'丙区新名'` 后，触发器文本变为 `'甲省 / 乙市 / 丙区新名'`（树中 label 优先于选择时缓存）；② `options` 移除该路径后，触发器回退显示缓存 labels `'甲省 / 乙市 / 丙区'`（缓存记录的是选中那一刻的 label，因此不含后来的改名 `'新名'`）；③ `modelValue` 改为无缓存且不存在的 `['other', 'zzz']` 时，触发器显示 `'other / zzz'`（原始 value 用 `separator` 拼接兜底）。

## 大功能3 可选性守卫、弹层开关幂等与外部点击关闭
依赖: 依赖大功能2

本大功能需求点（来自 plan_frontend.md）：

- 级联模式点击 `disabled` 节点（自身 `disabled: true`）：直接返回，不更新 `expanded`、不产生/刷新子列、不选中、不 emit `update:modelValue`，弹层保持原展开状态。
- `open()` 幂等与禁用守卫：`if (props.disabled || state.show) return`；成功打开时 `keyword` 清空、重算 `expanded`、`state.show = true`、`nextTick` 定位（filterable 时聚焦 input）、emit `open` 一次。
- `close()` 幂等：`if (!state.show) return`；执行时 `state.show = false`、`keyword = ''`、emit `close` 一次。重复 `close()` 不重复发 `close`。
- 外部点击关闭：组件挂载时 `document.addEventListener('click', onDocClick)`，卸载时移除；`onDocClick` 判断 `!rootEl.contains(e.target)` 时调用 `close()`。弹层 teleport 到 body 不在 `rootEl` 内，靠弹层根 `@click.stop` 保证点击弹层内部不被当作外部点击。
- 定位在 jsdom 全 0 尺寸下也必须正常执行不抛错、不生成 `NaNpx`。

- [x] 用例 5：disabled 节点点击无效、`open()`/`close()` 幂等、外部点击关闭与弹层内部点击不误关
  - 测试目标：验证节点级 disabled 守卫、公开 `open()`/`close()` 方法的幂等事件语义、document 外部点击关闭，以及点击弹层内部不触发外部关闭。覆盖断言点：`column` 数量与 `__active` 不变、弹层 `style.display`、`w.emitted('open')` / `w.emitted('close')` / `w.emitted('update:modelValue')` 精确次数、内联定位字符串无 `NaN`。
  - 操作步骤：
    - `mount` 时 `attachTo: document.body`（不传 `modelValue`），准备根级选项：`pd`（`disabled: true` 父节点，下有子节点 `'子项A'`）、`ld`（`disabled: true` 叶子，label `'根级禁用项'`）、`pn`（普通父节点，下有普通叶子）——三者都在 `colIndex = 0` 根列中始终可见。
    - 通过组件公开方法 `w.vm.open()` 打开后 `settle()`，紧接着再次 `w.vm.open()` 并 `settle()`，记录 `open` 次数与弹层 `style.top`/`style.left`。
    - 在根列点击 disabled 父节点 `pd` 对应 `[data-test="cascader-item"]`（原生 `.click()`）并 `settle()`；再直接点击根列的 disabled 叶子 `ld` 并 `settle()`。
    - 点击弹层内普通父节点 `pn` 后 `settle()`，确认弹层没有被 document 监听关掉。
    - 连续调用两次 `w.vm.close()` 并 `settle()`，记录 `close` 次数；再次调用 `w.vm.open()` 打开并 `settle()`，随后执行 `document.documentElement.dispatchEvent(new MouseEvent('click', { bubbles: true }))` 并 `settle()`。最后 `w.unmount()`。
  - 预期结果：
    - 两次 `w.vm.open()` 后：弹层 `style.display` 不是 `'none'`，`w.emitted('open')` 恰好 1 次；`el.style.top` 与 `el.style.left` 已被赋值且字符串中不含 `'NaN'`。
    - 点击 disabled 父节点 `pd`：它没有 `__active`，`column` 数量不增加（未展开 `'子项A'`），`update:modelValue` 次数为 0，弹层仍展开。
    - 点击 disabled 叶子 `ld`：它不带 `__selected`，`update:modelValue` 次数仍为 0，弹层仍保持展开（未因误关闭而消失）。
    - 点击弹层内部普通父节点 `pn` 后：弹层仍展开（证明点击弹层内部冒泡被 `@click.stop` 截住，document 的 `onDocClick` 没有把它关掉），`close` 次数为 0。
    - 连续两次 `w.vm.close()` 后：弹层 `style.display === 'none'`，`w.emitted('close')` 恰好 1 次。
    - 重新打开后从 `document.documentElement` 派发冒泡 click：弹层 `style.display` 变为 `'none'`，`close` 总次数变为 2（本次外部点击只触发 1 次关闭事件）；`unmount()` 后再次向 document 派发 click 不抛错（监听已移除）。

## 大功能4 filterable 筛选契约
依赖: 依赖大功能3

本大功能需求点（来自 plan_frontend.md）：

- `isFiltering = props.filterable && state.show && state.keyword.trim() !== ''`。仅当 `filterable` 为 true 且弹层展开且 `keyword.trim()` 非空时进入筛选态；否则渲染级联多列（`filterable` 但收起或 keyword 全为空白字符时也是级联列模式）。
- `filterable` 触发器渲染 `<input class="_input">`（本计划同时挂 `data-test="filter-input"`），`readonly` 为 `!state.show`（展开时可输入、收起时只读），`:disabled="props.disabled"`：
  - 收起时 input 的 `.value` 为 `selectedLabel`（已选路径文本），placeholder 为 `props.placeholder`。
  - 展开时 input 的 `.value` 为 `keyword`（打开时被清空为 `''`），placeholder 优先为已选路径文本 `selectedLabel`（无选中才为 `props.placeholder`）。
  - 已展开时点击 input（`onFilterClick`）保持弹层展开（`@click.stop` 防止冒泡触发触发器 toggle 关闭）。
- 筛选叶子打平：DFS 遍历 `props.options`，只把**叶子节点**收集进候选集（父节点不进入筛选结果）；路径 values 与 labels 为该叶子的全部祖先到自身的序列；候选 `disabled` 为「自身 `disabled` 或任一祖先节点 `disabled`」的逻辑或（任一祖先禁用则该叶子路径不可选）。
- 匹配规则：把候选的完整 labels 用 `separator` 拼成路径字符串，与 `keyword.trim().toLowerCase()` 分别 `toLowerCase()` 后做 `.includes(...)` 匹配（不区分大小写、可跨层级匹配拼接后的路径串）。
- 筛选态弹层渲染单列扁平结果列表：每项类 `.yo-select-cascader-item`、`data-test="filter-item"`，显示完整路径 label 文本，无展开箭头；`__selected` 对应 `item.values` 与 `props.modelValue` 满足 `isSamePath`，`__disabled` 对应候选 `disabled`；不渲染 `data-test="column"` / `data-test="cascader-item"`。
- 点击筛选结果项：`disabled` 时直接返回（不 emit、不收起）；非 disabled 时缓存 labels，emit `update:modelValue` 为该路径完整 values 新数组，调用 `close()`（关闭弹层、清空 `keyword`、emit `close`）。收起后再次打开时 `keyword` 已重置为空（回到级联列初始展开态）。
- 筛选无匹配时显示 `data-test="empty"` 节点，文本为 `props.emptyText`（默认 `'无匹配数据'`，支持自定义）。清空输入使 `keyword.trim()` 为空时切回级联列模式。

- [x] 用例 6：filterable 展开回显占位、扁平路径匹配、祖先禁用拦截、选中关闭与 emptyText
  - 测试目标：验证 `filterable` 下 input 的 readonly/value/placeholder 随开关与 keyword 切换、筛选只出叶子扁平完整路径且支持完整路径串匹配、任一祖先禁用使叶子不可选、点击可用筛选项 emit 完整路径并关闭清空 keyword、无匹配显示默认与自定义 `emptyText`。覆盖断言点：input `.value` / `.readOnly` / `.placeholder`、`[data-test="column"]` 与 `[data-test="filter-item"]` 数量及文本/class、`[data-test="empty"]` 文本、`w.emitted`、弹层 `style.display`。
  - 操作步骤：
    - 准备树（明确各节点 value 与 label）：`value: 'p1'`（label `'浙江'`）→ `value: 'c1'`（label `'杭州'`）→ 叶子 `value: 'z'`（label `'西湖'`），同级另有 `value: 'c2'`（label `'宁波'`）→ 叶子 `value: 't1'`（label `'天一'`）；另有 `value: 'pd'`（`disabled: true`，label `'禁用省'`）→ 叶子 `value: 'dz'`（label `'禁用市'`，自身未标 `disabled`）。
    - 以 `filterable: true`、初始 `modelValue: ['p1', 'c1', 'z']` 挂载（传 `'onUpdate:modelValue'` 回调同步 `setProps` 模拟受控 v-model，`attachTo: document.body`），传入明确 `placeholder`（如 `'请选择地区'`）。收起态先断言 input 的 `.value` 与 `.readOnly`。
    - 点击触发器打开并 `settle()`，检查打开态 input 属性与级联列；再点击一次已展开的 input（`[data-test="filter-input"]`）并 `settle()` 确认弹层未关闭。
    - 在 `[data-test="filter-input"]` 上依次 `setValue('浙江')` → `settle()`（检查扁平叶子结果与 `__selected`）；`setValue('禁用省')` → `settle()`（点击该项检查祖先禁用拦截）；`setValue('浙江 / 杭州')` → `settle()`（检查 separator 拼接串跨层匹配只剩 1 条）。
    - 再 `setValue('天一')` → `settle()`，点击唯一非 disabled 的筛选项并 `settle()`，检查 emit 载荷、弹层关闭与收起后 input 的 `.value`。
    - 重新点击触发器打开并 `settle()`（验证 `keyword` 已被 `close` 清空），`setValue('绝对不存在的词xyz')` 后 `settle()` 检查默认 `empty`；再 `setValue('')` 后 `settle()` 检查切回级联列；随后 `setProps({ emptyText: '暂无结果' })` 并再次 `setValue('绝对不存在的词xyz')` 后 `settle()` 验证自定义空态。最后 `w.unmount()`。
  - 预期结果：
    - 收起态：`input._input` 存在（非 `span._input`），`.readOnly` 为 true，`.value` 为 `'浙江 / 杭州 / 西湖'`，`.placeholder` 为传入的 `placeholder`。
    - 刚展开（keyword 为空）：input `.readOnly` 为 false，`.value` 为 `''`，`.placeholder` 为已选路径文本 `'浙江 / 杭州 / 西湖'`；渲染级联 `[data-test="column"]`（初始按 modelValue 展开为对应多列），`[data-test="filter-item"]` 数量为 0；点击已展开状态的 input 后弹层 `style.display` 仍不是 `'none'`（没有冒泡误触发 toggle 关闭）。
    - 输入 `'浙江'` 后：不渲染级联列项（`[data-test="cascader-item"]` 数量为 0，`[data-test="column"]` 数量为 0），只渲染 `[data-test="filter-item"]`；结果项数量等于 `'浙江'` 下叶子总数（父节点 `'浙江'`、`'杭州'` 本身不作为结果出现），每项文本为完整路径（如 `'浙江 / 杭州 / 西湖'`），其中完整路径匹配当前 `modelValue` 的项带 `__selected`。
    - 输入 `'禁用省'` 后：筛出 `'禁用省 / 禁用市'` 一项且该项带 `__disabled`（祖先 `disabled` 传递到叶子路径）；点击它后 `update:modelValue` 事件次数未增加，弹层保持展开，空态不出现。
    - 输入 `'浙江 / 杭州'` 后：只剩 `'浙江 / 杭州 / 西湖'` 这 1 条 `filter-item`（证明匹配串用的是 `separator` 拼接后的完整路径而非仅叶子 label）；随后改输 `'天一'` 后点击该项：最后一次 `update:modelValue` 载荷首参 `toEqual` `['p1', 'c2', 't1']`（完整路径 values，且与初始值不同），弹层 `style.display` 变为 `'none'`，`close` 触发；因受控同步了新 `modelValue` 且 `keyword` 已在 `close` 时清空，收起后 input 的 `.value` 变为 `'浙江 / 宁波 / 天一'`（不是关键字 `'天一'`，也不是旧的 `'西湖'` 路径）。
    - 重新打开时：因 `close` 已清空 `keyword`，弹层回到级联列模式（存在 `[data-test="column"]` 且无 `filter-item`）。
    - 输入无匹配关键字时：`filter-item` 数量为 0，`document.querySelector('[data-test="empty"]')` 存在且文本严格等于 `'无匹配数据'`（同时弹层 `style.display` 不是 `'none'`）；`setValue('')` 清空后 `document.querySelector('[data-test="empty"]')` 为 `null`（节点被 `v-if` 移除）并重新出现 `column`；改成自定义 `emptyText: '暂无结果'` 后再次输入无匹配词时，`empty` 文本为 `'暂无结果'`。

## 大功能5 工程接入与文档配套验证
依赖: 依赖大功能4

说明：本大功能为非运行时工程核对项，**全部不计入前面 6 个运行时 DOM `it` 用例数，也不要求为文档/导出/演示页编写测试断言代码**。以下 checkbox 写清验证方式与通过标准，在前 4 个大功能的组件行为与单测就绪后统一执行核对。

- [x] 核对项 E1：组件注册、命名导出与类型导出（含 `vue-tsc` 类型检查）
  - 验证目标：确认组件已按全局组件与按需导入两种方式暴露，且类型导出与本次源码无新增类型错误。
  - 验证方式：
    - 文本检查 `src/components/index.ts`：存在 `import SelectCascader from './selectCascader.vue'`（或等价默认导入）及 `app.component('yo-select-cascader', SelectCascader)`，位于 `useComponents` 内。
    - 文本检查 `src/index.ts`：存在 `export { default as YoSelectCascader } from './components/selectCascader.vue'` 与 `export type { YoSelectCascaderOption } from './components/selectCascader.vue'`。
    - 在项目根目录执行 `npx vue-tsc --noEmit`。
  - 预期结果：上述导出/注册语句均存在；`npx vue-tsc --noEmit` 输出中不涉及本次新增/修改文件（`src/components/selectCascader.vue`、`src/index.ts`、`src/components/index.ts`、`unit-tests/yo-select-cascader.spec.ts`、`test/src/pages/YoSelectCascaderPage.vue`、`test/src/router.ts`、`test/src/App.vue`、`test/src/pages/Home.vue` 等）的新类型错误；若仓库存在历史报错，列出并说明为既有报错，不修改无关文件。

- [x] 核对项 E2：SCSS map、样式入口注册与内存编译（不跑 `npm run build`）
  - 验证目标：确认 `selectCascader.scss` 符合 SCSS 变量/边框/无兜底约定并正确挂入全局样式入口，且整个 `styles/index.scss` 能编译通过。
  - 验证方式：
    - 文本检查 `styles/_theme-vars.scss`：存在带 `!default` 的 `$yo-select-cascader` map，键名为 kebab-case，覆盖 plan 中列出的 `popup-gap`、`popup-padding`、`popup-shadow`、`column-width`、`column-max-height`、`filter-max-width`、`item-padding`、`item-gap`、`item-radius`、`selected-weight`、`arrow-size`、`arrow-border-width`、`arrow-color`、`suffix-size`、`empty-padding`、`duration`。
    - 文本检查 `styles/index.scss`：`@use "component/selectCascader";` 紧跟在 `@use "component/select";` 之后。
    - 阅读检查 `styles/component/selectCascader.scss`：通过 `@use "../_vars" as vars` + `map.get(vars.$yo-select-cascader, ...)` 取值；不含 `var(--xxx, 默认值)` 兜底写法；未覆盖全局 CSS 变量；边框使用 `1px solid var(--color-after-border)`；`.yo-select-cascader` 作用域内有 `._input` 的 `min-width: 0` + `dep.Ellipsis()`、`._input-suffix` 的 `flex-shrink: 0`；有 `__size-*` 的 em 尺寸映射、`__active` / `__selected`（`color: var(--color-primary)`）/ `__disabled`（`var(--color-disabled-font)`）区分样式与 CSS border chevron（`45deg`）；确认 `selectCascader.vue` 内没有 `<style>` 块。
    - 在项目根目录执行内存编译命令（只编译到内存、不写 dist）：`node -e "import('sass-embedded').then(s=>{s.compile('styles/index.scss',{loadPaths:['styles','node_modules']});console.log('scss ok')})"`。
  - 预期结果：源码检查项全部满足；内存编译命令退出码为 0 并输出 `scss ok`，无 Sass 报错或 `undefined` 变量报错；未生成/改动 `dist/` 产物。

- [x] 核对项 E3：演示页、路由与导航入口（含 `data-test` 与运行时无关的页面结构检查）
  - 验证目标：确认 `test/` 下演示页存在且入口可达、演示内容覆盖 plan 要求的全部场景。
  - 验证方式：
    - 检查 `test/src/pages/YoSelectCascaderPage.vue` 存在，使用 `yo-card` + `yo-card-header` + `.yo-card-body` 结构（参考 `YoSelectPage.vue`），页面状态用 `reactive` 管理；文本/阅读核对包含 7 类演示：基础省市区 3 级数据（含 `disabled: true` 父级或叶子节点）、默认 `modelValue` 回显（含 `label`/`placeholder`）、`filterable`、`clear`（含清空对照）、`size` 多档位、`disabled` 整框、`@open`/`@close` 事件观测展示。
    - 检查 `test/src/router.ts` 含 `/yo-select-cascader` 路由且懒加载 `YoSelectCascaderPage.vue`。
    - 检查 `test/src/App.vue` 侧边栏在 `YoSelect` 的 `RouterLink` 之后有指向 `/yo-select-cascader` 的 `RouterLink`（文案 `YoSelectCascader`）。
    - 检查 `test/src/pages/Home.vue` 的 `components` 数组在 `YoSelect` 项后有 `/yo-select-cascader` 入口。
  - 预期结果：4 个文件的条目均存在且位置正确（路由 path/name 为 `yo-select-cascader`），演示页模板引用的变量与方法均在 `<script setup lang="ts">` 中定义（与 E1 的 `vue-tsc` 结果互相印证）。不要求为此编写 spec 断言；如需人工预览可运行 `npm run dev` 访问 `/#/yo-select-cascader`，非强制。

- [x] 核对项 E4：组件文档、总指南、安装文档、README 与 MCP 登记
  - 验证目标：确认使用方与 AI MCP 查询链路都能查到 `YoSelectCascader` 的文档。
  - 验证方式：
    - 检查 `docs/components/yo-select-cascader.md` 存在且包含：基础与 `filterable` 用法示例、Props 表（含 `modelValue`/`options`/`placeholder`/`label`/`disabled`/`clear`/`filterable`/`separator`/`size`/`emptyText` 及默认值）、Events 表（`update:modelValue`/`open`/`close`）、`YoSelectCascaderOption` 类型代码块与类型 import 说明、Expose `open`/`close` 方法说明、「仅叶子可选中/单选/回显规则」约束说明。
    - 文本检索核对以下条目均存在：
      - `docs/component-guide.md`：快速导航含 `./components/yo-select-cascader.md` 链接，「表单组件」行含 `YoSelectCascader`。
      - `docs/installation.md`：全局注册组件表含 `` `yo-select-cascader` | component | YoSelectCascader `` 行。
      - `README.md`：Components 表含 `YoSelectCascader` 与 `<yo-select-cascader>` 行。
      - `mcp/server.ts`：`DOC_INDEX` 同时含 `"yo-select-cascader"` 与 `"select-cascader"` 两个键并指向 `components/yo-select-cascader.md`；`get_component_doc` 描述文本的「组件:」列表含 `yo-select-cascader / select-cascader` 行。
      - `mcp/README.md`：主题表含 `yo-select-cascader` / `select-cascader` 行。
  - 预期结果：以上文件与条目全部检索命中，Props 默认值与 plan 契约一致（`modelValue` `[]`、`options` `[]`、`clear` `true`、`filterable` `false`、`separator` `' / '`、`disabled` `false`、`emptyText` `'无匹配数据'`）。不为文档编写代码断言。

- [x] 核对项 E5：`vitest.config.ts` include 登记与独立单测命令全绿（且不误跑其他 spec）
  - 验证目标：确认本次测试文件被 vitest 配置显式包含，独立命令只执行本组件测试并全部通过。
  - 验证方式：
    - 读取 `unit-tests/vitest.config.ts`，确认 `test.include` 数组在原 5 个文件之外追加了 `'yo-select-cascader.spec.ts'`（共 6 个条目，未误删原有条目）。
    - 在项目根目录执行：`npx vitest run --config unit-tests/vitest.config.ts yo-select-cascader`。
  - 预期结果：命令退出码为 0；vitest 仅运行 `yo-select-cascader.spec.ts` 一个测试文件（不连带运行 `yo-select.spec.ts` 等其他白名单文件）；文件内 `it` 用例总数为 **6 个**（在 5~7 范围内）且全部 `passed`、`failed` 为 0；无未卸载导致的跨用例 DOM/事件残留报错、无 `NaN` 定位报错。

- [x] 核对项 E6：改动范围与项目禁改约束审计
  - 验证目标：确认未越界修改现有组件行为、未重生成图标、未跑全量库构建。
  - 验证方式：
    - 执行 `git status --short` 与 `git diff --name-only` 查看变更文件清单，对照允许清单核对。
    - 确认 `src/components/select.vue`、`src/components/option.vue`、`src/components/selectContext.ts` 不在修改列表中；`styles/component/select.scss` 保留原有未提交修改且未被本次编辑（其 diff 与本次任务开始前一致，仅为 `.yo-select` 的 ellipsis 相关规则）。
    - 确认 `src/components/yo-icon/yo-icon.ts` 与 `src/components/yo-icon/svg/` 未改动、未新增 svg；未生成或修改 `dist/` 构建产物。
  - 预期结果：变更仅涉及本计划允许的新增文件与追加式注册/文档文件（外加 `unit-tests/vitest.config.ts` 的 `include` 追加）；无 `yo-select` / `yo-option` / `selectContext` 改动，无图标表重生成，无构建产物混入提交。
