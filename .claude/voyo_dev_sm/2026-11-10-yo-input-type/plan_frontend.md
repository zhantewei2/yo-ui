# yo-input 原生 type 属性透传开发计划（前端）

> 范围与边界文档，不使用 checkbox（开发顺序由后续 unit_test 环节决定）。改动很小：只给 `src/components/input.vue` 加一个 `type` prop 并透传到内部原生 `<input>`。

## 一、功能范围（做什么）

### 1. 新增 `type` prop

`src/components/input.vue`：

- props 增加 `type?: string`，`withDefaults` 中设默认值 `"text"`；
- **类型声明决定：用 `string`，不用原生类型子集 union**（`"text" | "number" | "password" | ...`）。理由：
  - 这是纯透传，原生 input 的合法值由 HTML 标准定义且随浏览器演进（`date` / `color` / `search` 等），子集 union 会把库的版本卡死在使用方的类型系统上；
  - 非法值由浏览器按标准回退为 `text`，这是 HTML 的既有语义，不属于组件需要校验的范畴；组件层做 union 收窄反而迫使使用方写 `as any` 或放弃冷门类型；
- 绑定方式：现有原生 `<input>` 元素上加 `:type="props.type"`，仅此一处，不额外封装任何格式化/过滤逻辑；
- 顺带给该 `<input>` 加 `data-test="input-native"`（项目可测试性规范要求表单控件带 data-test 标记，现有组件缺失，本需求补上；测试断言 `type` 属性也依赖它）。

### 2. number 等类型下的行为说明（不改现有逻辑）

- `modelValue` **仍为 `string`**：`update` 事件继续发 `e.target.value`（原生 input.value 本就是 string），`emits` 签名 `[val: string]` 不变，不做 `Number()` 转换（项目数据规范 + 本需求明确不做格式化）；
- `clear` 按钮行为不变：有值时显示、点击发 `""`，与 type 无关（`type="number"` 下同样可用）；
- `type="number"` 时浏览器自身会拦截非法字符 / 置空 value，属原生行为，组件不感知、不处理；
- `asBtn` 模式（span 展示，无原生 input）：`type` 不产生任何效果，模板中 input 元素本就 `v-if="!props.asBtn"`，无需额外分支。

### 3. 单元测试落点

- **决定：追加到现有 `unit-tests/yo-input.spec.ts`**，不建新文件（改动仅一个 prop，两个用例以内，符合「测试只写最简行为测试」）；
- 用例（2 个）：
  - 传 `type="number"` 时，`find('[data-test="input-native"]').attributes('type')` 为 `'number'`；
  - 不传时 attributes('type') 为默认值 `'text'`；
- `unit-tests/vitest.config.ts` **无需改动**：`test.include` 已包含 `'yo-input.spec.ts'`。

### 4. test 演示页

`test/src/pages/YoInputPage.vue` 追加一张「type 原生类型」卡片：

- `type="number"`（配 `clear` 一并展示）、`type="password"` 各一行，`state` 增加 `typeNum` / `typePwd` 字段，展示绑定值输出；
- 不改路由 / 侧栏 / Home 卡片（页面已存在）。

### 5. 文档同步

`docs/components/yo-input.md`：

- Props 表增加 `type` 行（`string`，默认 `"text"`，透传原生 input，非法值由浏览器回退）；
- 使用方式代码块补 `type="number"` / `type="password"` 示例；
- 补一句行为说明：`asBtn` 模式下 type 无效；`v-model` 始终为 string。

## 二、功能边界（不做什么 / 约定）

### 不做的事

- **不做数字格式化**：不校验、不补零、不处理精度，输入产出完全交给原生行为与使用方；
- **不做 min / max / step 等其余原生属性透传**（成本评估结论：不做）——技术上可用 `defineOptions({ inheritAttrs: false })` + 内部 input 上 `v-bind="$attrs"` 低成本实现全量透传，但会**改变现有 attrs 落点**（当前 `class` / `data-test` 等落在外层 `.yo-input-wrapper`，属既有对外行为），且波及 asBtn 模式与现有用法，风险大于收益；只保留显式 `type` prop，attrs 全量透传留待独立需求再评估；
- **不改 `modelValue` 类型**：保持 `string`，不因 `type="number"` 变成 `number`，也不做可选泛型；
- **asBtn 模式不支持 type**：span 展示无输入语义，不做伪实现；
- **不改动样式体系**：`styles/component/input.scss` 与 `styles/_theme-vars.scss` 的 `$yo-input` map 均不动，type 不产生任何样式分支（number 的 spinner 样式属浏览器原生表现，不处理）；
- **不引入新依赖**，不改构建脚本与 `vitest.config.ts`；
- **不改其他 props 现有行为**（`asBtn?: false` 的既有类型标注等历史问题不在本需求范围）。

### 约定

- 组件代码：state 用 `reactive`，类型完整声明、无 `any`，不做防御式兜底（不校验 type 合法性，非法值交给浏览器标准行为）；
- 测试：只断言 DOM 属性（input 的 `type` attribute）这类用户可见结果，2 个用例，短小直接；
- 文档与演示页与实现同步更新，保持现有结构风格。
