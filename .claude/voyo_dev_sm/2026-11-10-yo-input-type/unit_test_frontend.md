# yo-input 原生 type 属性透传 — 前端单元测试文档

## 实现顺序说明

按依赖顺序：

1. **type 属性透传**（组件实现）：`src/components/input.vue` 新增 `type` prop 并绑定到原生 `<input>`，同时给该 input 补 `data-test="input-native"` 标记 —— 后续所有测试用例都依赖此 DOM 标记定位。
2. **单元测试编写**（追加到现有 `unit-tests/yo-input.spec.ts`）：不建新文件；`unit-tests/vitest.config.ts` 的 `test.include` 已包含 `yo-input.spec.ts`，无需改动。

## 需求说明（提取自 plan_frontend.md）

- `src/components/input.vue` props 新增 `type?: string`，`withDefaults` 默认值 `"text"`；类型声明用 `string`，不用原生类型子集 union（纯透传，非法值由浏览器按 HTML 标准回退为 `text`，组件不校验）。
- 现有原生 `<input>` 上加 `:type="props.type"`，仅此一处；不封装任何数字格式化/过滤逻辑。
- 顺带给该 `<input>` 加 `data-test="input-native"`（可测试性规范要求表单控件带 data-test；测试断言 `type` 属性也依赖它）。
- `modelValue` 仍为 `string`：`update` 事件继续发 `e.target.value`，`emits` 签名不变，不做 `Number()` 转换；`type="number"` 时浏览器拦截非法字符属原生行为，组件不感知。
- `clear` 按钮行为不变，与 type 无关。
- `asBtn` 模式（span 展示，无原生 input）：`type` 不产生任何效果，模板 input 本就 `v-if="!props.asBtn"`，无需额外分支。
- 不做 min/max/step 等其余原生属性透传；不改样式体系、不引入新依赖、不改 `vitest.config.ts`。
- 测试约定：只断言用户可见结果（DOM 的 `type` attribute、元素显隐），不检查内部实现，用例短小直接。

## type 属性透传

用例追加进 `unit-tests/yo-input.spec.ts`（写法对齐现有用例：`mount` 组件后 `find` 定位、断言 attributes/classes）。

- [x] **用例 1：默认 type 为 "text"**

  - 测试目标：不传 `type` prop 时，原生 input 的 `type` 属性为默认值 `text`。
  - 操作步骤：`mount(Input, { props: { modelValue: '' } })`，通过 `find('[data-test="input-native"]')` 定位原生 input，读取其 `attributes('type')`。
  - 预期结果：`attributes('type')` 为 `'text'`。

- [x] **用例 2：传入 type="number" 后 DOM type 属性生效**

  - 测试目标：`type` prop 透传到原生 input 的 `type` 属性（覆盖 number 与 password 两种场景）。
  - 操作步骤：
    1. `mount(Input, { props: { modelValue: '', type: 'number' } })`，定位 `[data-test="input-native"]`，断言 `attributes('type')` 为 `'number'`；
    2. `mount(Input, { props: { modelValue: '', type: 'password' } })`，同样断言 `attributes('type')` 为 `'password'`。
  - 预期结果：两种场景下 DOM 上的 `type` attribute 均与传入值一致，组件不做任何转换或过滤。

- [x] **用例 3：asBtn 模式下不渲染原生 input**

  - 测试目标：`asBtn` 为真时组件以 span 展示，`type` prop 不产生任何效果、不渲染原生 input。
  - 操作步骤：`mount(Input, { props: { modelValue: 'abc', asBtn: true, type: 'number' } })`，断言 `find('input').exists()` 为 `false`（`[data-test="input-native"]` 亦不存在）。
  - 预期结果：页面无原生 input 元素，type 不产生任何副作用。
