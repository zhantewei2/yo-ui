# yo-icon 组件化重构 · 前端单元测试用例文档

> 依据：`plan_frontend.md`（yo-icon 从「每个图标一个 .vue SFC」重构为「svg 资源目录 + 批量生成函数式组件」）
> 目标：把计划中的全部大功能拆成可执行的用例，供后续 agent 直接落测试代码。

---

## 实现顺序说明

按依赖顺序，下面 4 个大功能需要依次完成/验证；后一个功能依赖前一个功能的产物。

| 顺序 | 大功能 | 内容 | 依赖 |
|---|---|---|---|
| 1 | **大功能1 生成脚本与 svg 规范化** | 新增 `scripts/build-icons.mjs`，扫描 `src/components/yo-icon/svg/*.svg` → 规范化（去 `<?xml?>`/`<!DOCTYPE>`/编辑器残留属性/根节点宽高/子节点写死颜色 fill）→ 写回 svg（幂等）→ 生成 `src/components/yo-icon/yo-icon.ts`（批量 import `?raw` + 批量导出组件 + `yoIcons` map） | 无依赖 |
| 2 | **大功能2 组件对外行为** | 组件从「引用 .vue 文件」改为「引用生成的 `yo-icon.ts`」，对外行为必须保持不变：根节点 `svg` + `yo-icon yo-icon-{name}`、`size` → `__size-{size}`、`viewBox="0 0 1024 1024"`、path 无 fill、svg 无 width/height、`aria-hidden="true"`、class/style/事件透传根节点 | 依赖 **大功能1** |
| 3 | **大功能3 库内集成** | 删除 5 个图标 .vue 与 `use-icon-size.ts`；6 个内部使用方（checkbox / input / modal / select / new-tag / new-drawer）改具名导入；`src/components/yo-icon/index.ts`、`src/index.ts` 出口齐全；演示页 `YoIconPage.vue` 用 `yoIcons` map 渲染；`docs/components/yo-icon.md` 更新新增图标流程 | 依赖 **大功能2** |
| 4 | **大功能4 tree-shaking** | `/* @__PURE__ */` 注解 + `sideEffects` 配置，保证「只 import 单个图标」的构建产物不含其它图标 path | 依赖 **大功能1**、**大功能2**、**大功能3** |

---

## 测试文件与配置约定

### 文件分布

| 测试文件 | 覆盖大功能 | 说明 |
|---|---|---|
| `unit-tests/yo-icon-build.spec.ts`（新增） | 大功能1 | 跑生成脚本 + 校验产物/幂等/新增 svg |
| `unit-tests/yo-icon.spec.ts`（改写） | 大功能2、大功能3 | 组件对外行为 + 库内集成 + 对外导出 + 演示页 |
| `unit-tests/yo-icon-treeshake.spec.ts`（新增） | 大功能4 | 构建级用例，只 import 单个图标后产物不含其它图标 path |

### vitest 配置（必须改）

`unit-tests/vitest.config.ts` 的 `include` 是**白名单**，新增测试文件必须加进去，否则不会被执行：

```ts
include: [
  'yo-select.spec.ts',
  'yo-input.spec.ts',
  'yo-drawer.spec.ts',
  'yo-icon.spec.ts',
  'yo-icon-build.spec.ts',      // 新增
  'yo-icon-treeshake.spec.ts',  // 新增
],
```

- vitest `root` = `unit-tests/`，所以测试内路径以 `unit-tests/` 为基准：`../src/...`、`../scripts/...`、`../test/...`。
- 执行方式（仓库根目录）：`npx vitest run --config unit-tests/vitest.config.ts`。
- 需要 node 能力（跑脚本、跑 vite build）的用例需 `environment: 'node'` 或用 `// @vitest-environment node` 注释单独声明；组件用例沿用全局 `jsdom` + `vitest.setup.ts`。

### 项目测试约定（务必遵守）

- 只写最简单、最直接的行为测试；**不检查类型**（`typeof`、实例类型等）、**不检查代码结构与内部实现**（不 grep 源码断言函数存在）。
- 只断言用户可见结果：DOM 文本、显隐、样式 class、组件对外事件与 props、构建产物内容。
- 用例数量宁少勿多：一个组件 3~5 个核心行为用例即可。
- 测试代码要短：辅助函数能省则省，单个用例十几行内写完。

---

## 大功能1 生成脚本与 svg 规范化

**依赖:** 无依赖

### 需求要点（plan_frontend.md 原文保留）

> ### 生成脚本 scripts/build-icons.mjs
> 1. 扫描 `src/components/yo-icon/svg/*.svg`
> 2. 规范化：去掉 `<?xml?>`、`<!DOCTYPE>`、编辑器残留属性（class / t / p-id / version / xmlns:xlink）、根节点 width/height、子节点写死的颜色 fill（保留 `fill="none"` 等语义值），只保留 viewBox 与 xmlns
> 3. 规范化结果写回 svg 文件（幂等，重复执行不产生 diff）
> 4. 生成 `src/components/yo-icon/yo-icon.ts`：
>
> ```ts
> // 本文件由 scripts/build-icons.mjs 生成，请勿手动修改
> import { createIcon } from './create-icon'
> import arrowDownSvg from './svg/arrow-down.svg?raw'
> export const YoIconArrowDown = /* @__PURE__ */ createIcon('arrow-down', arrowDownSvg)
> export const yoIcons = { 'arrow-down': YoIconArrowDown, ... }
> ```
>
> `package.json` 增加 `"icons": "node scripts/build-icons.mjs"`，`build` 前置执行。

### 用例 1.1 脚本产出 `yo-icon.ts`

- **测试目标**: `npm run icons`（`node scripts/build-icons.mjs`）能生成 `src/components/yo-icon/yo-icon.ts`，且内容包含全部 5 个图标组件与 `yoIcons` map。
- **操作步骤**:
  1. 在测试中以子进程执行脚本：`execFileSync('node', ['scripts/build-icons.mjs'], { cwd: <仓库根> })`。
  2. 读取 `src/components/yo-icon/yo-icon.ts` 文本。
- **预期结果**:
  - 文件存在且内容包含 `export const YoIconArrowDown` / `YoIconCar` / `YoIconCheck` / `YoIconClose` / `YoIconHome` 五个导出。
  - 每个导出对应的图标名正确（`createIcon('arrow-down', ...)`、`createIcon('car', ...)`、`createIcon('check', ...)`、`createIcon('close', ...)`、`createIcon('home', ...)`）。
  - 包含 `import ... from './svg/arrow-down.svg?raw'` 这类 `?raw` 导入（5 个 svg 各一条）。
  - 包含 `export const yoIcons = {` 且 map 内含 5 个键：`'arrow-down'`、`'car'`、`'check'`、`'close'`、`'home'`。
  - 每个组件导出语句带 `/* @__PURE__ */` 注解。
- [ ] 用例 1.1 通过

### 用例 1.2 svg 被规范化

- **测试目标**: 脚本把 iconfont 导出的原始 svg 规范化后写回 `src/components/yo-icon/svg/*.svg`。
- **操作步骤**:
  1. 执行生成脚本（用例 1.1 的前置动作）。
  2. 读取 `src/components/yo-icon/svg/` 下 5 个 svg 文件的文本。
- **预期结果**（对每个 svg 文件）:
  - 不含 `<?xml`、不含 `<!DOCTYPE`。
  - 不含编辑器残留属性：`class=`、` t="`、`p-id=`、`version=`、`xmlns:xlink`。
  - 根 `<svg>` 标签上不含 `width=` / `height=`。
  - 子节点不含写死的颜色 fill（不存在 `fill="#`、`fill="rgb` 等）；语义值 `fill="none"` 允许保留。
  - 保留 `viewBox="0 0 1024 1024"` 与 `xmlns="http://www.w3.org/2000/svg"`。
- [ ] 用例 1.2 通过

### 用例 1.3 重复执行幂等

- **测试目标**: 脚本重复执行不产生 diff。
- **操作步骤**:
  1. 执行一次脚本，记录 5 个 svg 与 `yo-icon.ts` 的内容。
  2. 再执行一次脚本。
  3. 比对两次执行后的文件内容。
- **预期结果**: 第二轮执行后 5 个 svg 与 `yo-icon.ts` 内容与第一轮**完全一致**（`git status` 无新增修改）。
- [ ] 用例 1.3 通过

### 用例 1.4 新增 svg 后能批量生成

- **测试目标**: 新增图标只需「丢 svg + 跑一次脚本」，无需改任何源码。
- **操作步骤**:
  1. 往 `src/components/yo-icon/svg/` 写入临时文件 `heart.svg`（内容为一个合法的 1024 viewBox svg）。
  2. 执行生成脚本。
  3. 读取 `src/components/yo-icon/yo-icon.ts`。
  4. 清理：删除 `heart.svg`，再次执行脚本恢复仓库状态。
- **预期结果**:
  - 第 3 步生成的 `yo-icon.ts` 中新增 `export const YoIconHeart`，且 `yoIcons` 中新增键 `'heart'`。
  - 原有 5 个图标导出仍然存在（未被覆盖/丢失）。
  - 第 4 步清理后 `yo-icon.ts` 回到原内容（不含 `YoIconHeart`）。
- [ ] 用例 1.4 通过

---

## 大功能2 组件对外行为

**依赖:** 大功能1

### 需求要点（plan_frontend.md 原文保留）

> ### 对外行为保持不变
> 组件名 `YoIconArrowDown / YoIconCar / YoIconCheck / YoIconClose / YoIconHome`；prop 仅 `size`；根节点 `class="yo-icon yo-icon-{name}"`，传 size 追加 `__size-{size}`；`viewBox="0 0 1024 1024"`；path 无 fill；svg 无 width/height；`aria-hidden="true"`；class / style / 事件等属性照旧透传根节点。
>
> ### props 继承
> props 只在 `icon-props.ts` 定义一次，所有图标共用；生成脚本不为任何图标单独写 props。
> ```ts
> export type IconSize = 'mini' | 'small' | 'now' | 'medium' | 'strong' | 'large'
> export interface IconProps { size?: IconSize }
> export const iconProps = { size: { type: String as PropType<IconSize>, default: undefined } }
> export const iconSizeClass = (size?: IconSize) => (size ? `__size-${size}` : '')
> ```

### 用例 2.1 根节点为 svg 且带约定类名与属性

- **测试目标**: 图标组件渲染出的根节点是 `svg`，类名/属性与重构前一致。
- **操作步骤**: `mount(YoIconClose)`，取 `w.find('svg')`。
- **预期结果**:
  - `svg` 存在，且 `w.element.tagName` 为 `svg`（即根节点就是 svg 本身）。
  - `svg.classes()` 同时包含 `yo-icon` 与 `yo-icon-close`。
  - `svg.attributes('viewBox')` 为 `'0 0 1024 1024'`。
  - `svg.attributes('aria-hidden')` 为 `'true'`。
- [ ] 用例 2.1 通过

### 用例 2.2 `size` 映射为尺寸类，未传时无尺寸类

- **测试目标**: `size` prop 映射到 `__size-{size}` 类，尺寸套系与 btn / input 对齐。
- **操作步骤**: 分别以 `mini / small / now / medium / strong / large` 挂载 `YoIconClose`；再不带 `size` 挂载一次。
- **预期结果**:
  - 传 `size="large"` 时 `svg.classes()` 包含 `__size-large`；其余 5 个取值同样得到 `__size-{取值}`。
  - 不传 `size` 时，`svg.classes()` 中不存在任何以 `__size-` 开头的类。
- [ ] 用例 2.2 通过

### 用例 2.3 path 不写死颜色，svg 不写死宽高

- **测试目标**: 颜色由 `--yo-icon-color` 统一控制，尺寸由 css 控制。
- **操作步骤**: `mount(YoIconClose)`，取 `w.findAll('path')` 与 `w.find('svg')`。
- **预期结果**:
  - `path` 数量大于 0，且每个 `path` 的 `fill` 属性均为 `undefined`。
  - `svg.attributes('width')` 与 `svg.attributes('height')` 均为 `undefined`。
- [ ] 用例 2.3 通过

### 用例 2.4 属性与事件透传到根节点

- **测试目标**: class / style / 自定义属性 / 事件都落在根 svg 上。
- **操作步骤**: `mount(YoIconClose, { attrs: { class: 'my-icon', style: 'color: red', 'data-test': 'icon' } })`，并绑定 `onClick` 监听。
- **预期结果**:
  - `svg.classes()` 同时包含 `my-icon` 与 `yo-icon`（自定义 class 与内置 class 共存）。
  - `svg.attributes('style')` 包含 `red`。
  - `svg.attributes('data-test')` 为 `'icon'`。
  - `await svg.trigger('click')` 后 click 监听被调用 1 次。
- [ ] 用例 2.4 通过

### 用例 2.5 五个图标各自渲染出对应名字类

- **测试目标**: 五个导出组件都可用，且根节点类名里的图标名正确。
- **操作步骤**: 依次挂载 `YoIconArrowDown` / `YoIconCar` / `YoIconCheck` / `YoIconClose` / `YoIconHome`。
- **预期结果**: 根 svg 的类名分别包含 `yo-icon-arrow-down` / `yo-icon-car` / `yo-icon-check` / `yo-icon-close` / `yo-icon-home`，且都包含 `yo-icon`。
- [ ] 用例 2.5 通过

---

## 大功能3 库内集成

**依赖:** 大功能2

### 需求要点（plan_frontend.md 原文保留）

> ### 组件库内部调整
> - 删除五个图标 .vue 与 `use-icon-size.ts`
> - `src/components/yo-icon/index.ts` → `export * from './yo-icon'` + `export type { IconSize } from './icon-props'`
> - `src/index.ts` 保持 `export * from './components/yo-icon'`
> - 内部使用方（checkbox / input / modal / select / new-tag / new-drawer）改为从 `./yo-icon` 具名导入
> - `package.json` 增加 `"icons": "node scripts/build-icons.mjs"`，`build` 前置执行
> - `unit-tests/yo-icon.spec.ts` 改从新入口导入
> - `docs/components/yo-icon.md` 更新新增图标流程
> - `test/src/pages/YoIconPage.vue` 改用 `yoIcons` map 渲染全部图标

### 用例 3.1 库内组件仍渲染出对应图标

- **测试目标**: 6 个内部使用方改用新入口后，图标仍正常渲染、行为不变。
- **操作步骤**: 分别挂载以下组件并按触发条件渲染：
  - `Checkbox`：`modelValue: true` → 出现 `yo-icon-check`。
  - `Input`：`clear: true, modelValue: 'x'` → 出现 `yo-icon-close`。
  - `Modal`：`visible: true` → 出现 `yo-icon-close`。
  - `Select`（未选中/无值）→ 出现 `yo-icon-arrow-down`。
- **预期结果**: 上述四种情况下，对应的 `.yo-icon-{name}` 元素均存在于 DOM 中，且元素 tagName 为 `svg`。
- [ ] 用例 3.1 通过

### 用例 3.2 new-tag / new-drawer 仍渲染出关闭图标

- **测试目标**: `new/tag.vue` 与 `new/drawer.vue` 的关闭图标不因重构丢失。
- **操作步骤**:
  - `mount(Tag, { props: { closable: true } })`。
  - `mount(Drawer, { attachTo: document.body, props: { visible: true } })`。
- **预期结果**:
  - Tag 内存在 `.yo-icon-close`（且位于 `.yo-tag-close` 上）。
  - Drawer 内（teleport 到 body）存在 `.yo-icon-close`（位于 `.yo-drawer-close` 按钮内）。
- [ ] 用例 3.2 通过

### 用例 3.3 对外导出齐全

- **测试目标**: 消费方从包入口能拿到全部图标与 `yoIcons` map、类型。
- **操作步骤**: 从 `../src`（包根出口）导入并断言。
- **预期结果**:
  - `YoIconArrowDown` / `YoIconCar` / `YoIconCheck` / `YoIconClose` / `YoIconHome` 均可导入且为可用组件（挂载任意一个能渲染出 `svg.yo-icon`）。
  - `yoIcons` 可导入，且包含 5 个键 `'arrow-down'` / `'car'` / `'check'` / `'close'` / `'home'`。
  - `type IconSize` 可从 `../src` 与 `../src/components/yo-icon` 两处导入（类型项走 `import type` 编译检查即可，不做运行时断言）。
- [ ] 用例 3.3 通过

### 用例 3.4 演示页渲染全部图标

- **测试目标**: `test/src/pages/YoIconPage.vue` 改用 `yoIcons` map 后仍能渲染出全部图标。
- **操作步骤**: `mount(YoIconPage, { global: { components: { 'yo-card': Card, 'yo-card-header': CardHeader } } })`（演示页里的 `yo-card` / `yo-card-header` 是全局注册组件，测试里需手动注册）。
- **预期结果**:
  - 页面渲染出的 `.yo-icon` 元素数量 ≥ 5。
  - 分别存在 `yo-icon-arrow-down`、`yo-icon-car`、`yo-icon-check`、`yo-icon-close`、`yo-icon-home` 这 5 个类名。
- [ ] 用例 3.4 通过

### 用例 3.5 文档与脚本入口更新（文档项，非自动化断言）

- **测试目标**: 新增图标的流程被文档化，npm 脚本可用。
- **操作步骤**: 人工核对 `docs/components/yo-icon.md` 与 `package.json`。
- **预期结果**:
  - `docs/components/yo-icon.md` 中说明「把 svg 丢进 `src/components/yo-icon/svg/` 并执行 `npm run icons` 即可新增图标」，且 Props / 尺寸 / 颜色 / 导出方式等对外说明与重构前一致。
  - `package.json` 中存在 `"icons": "node scripts/build-icons.mjs"`，且 `build` 脚本前置执行了 `npm run icons`。
- [ ] 用例 3.5 通过

---

## 大功能4 tree-shaking

**依赖:** 大功能1、大功能2、大功能3

### 需求要点（plan_frontend.md 原文保留）

> ### tree-shaking
> - `/* @__PURE__ */` 注解使未引用的图标连同其 svg 字符串一起摇掉
> - `package.json` 已有 `sideEffects: ["*.scss", "*.css"]`，JS 模块无副作用
> - 每个 svg 字符串只被自己那个组件引用
> - 验收：只 import 单个图标的构建产物中不含其它图标 path
>
> ### 功能边界（不做）
> - `yoIcons` 全量 map 只用于动态场景，消费方按需导入单个组件仍可摇树

### 用例 4.1 只 import 单个图标时产物不含其它图标 path

- **测试目标**: 消费方只 import 一个图标时，构建产物里不包含其它图标的 path 数据。
- **操作步骤**:
  1. 准备临时入口文件（例如 `unit-tests/fixtures/only-close.ts`），内容为从 `../../src`（包根出口）具名导入 `YoIconClose` 并引用它。
  2. 用 vite 的 `build()` API 以 lib 模式（`formats: ['es']`、`minify: false`、`write: false`）打包，外部依赖 `vue`（必要时 `marked` / `posthtml-parser`）。
  3. 取出产物代码文本；同时读取 `src/components/yo-icon/svg/` 下每个 svg 的第一个 `<path d="...">`，取 `d` 值前 30 个字符作为该图标的「特征串」。
- **预期结果**:
  - 产物文本包含 `close.svg` 的特征串。
  - 产物文本**不包含** `car.svg` / `home.svg` / `check.svg` / `arrow-down.svg` 的特征串。
  - 产物文本不包含 `yo-icon-car`、`yo-icon-home`、`yo-icon-check`、`yo-icon-arrow-down` 这些其它图标的类名。
- [ ] 用例 4.1 通过

### 用例 4.2 引用 `yoIcons` 全量 map 时产物包含全部图标

- **测试目标**: 反向验证摇树没有「过度摇掉」——动态场景使用 `yoIcons` 全量 map 时，5 个图标都还在产物里。
- **操作步骤**:
  1. 准备临时入口文件，内容为从 `../../src` 导入 `yoIcons` 并引用它（如 `Object.values(yoIcons)`）。
  2. 用 vite `build()` API 以 lib 模式打包（同用例 4.1 的参数）。
  3. 取出产物代码文本。
- **预期结果**:
  - 产物文本包含 5 个 svg 的特征串（close / car / home / check / arrow-down 全部在内）。
  - 产物文本包含 `yo-icon-car`、`yo-icon-home` 等全部图标类名。
- [ ] 用例 4.2 通过

---

## 覆盖对照表

| plan_frontend.md 要求 | 对应用例 |
|---|---|
| 脚本产出 `yo-icon.ts` | 1.1 |
| svg 被规范化（去 xml/doctype/残留属性/宽高/颜色 fill，保留 viewBox、xmlns） | 1.2 |
| 重复执行幂等 | 1.3 |
| 新增 svg 后能批量生成 | 1.4 |
| 根节点 svg 与 class `yo-icon yo-icon-{name}` | 2.1、2.5 |
| `size` 映射类名 | 2.2 |
| path 无 fill | 2.3 |
| svg 无 width/height | 2.3 |
| `aria-hidden="true"` | 2.1 |
| 属性 / 事件透传 | 2.4 |
| 六个内部使用方仍渲染出图标 | 3.1、3.2 |
| 对外导出齐全 | 3.3 |
| 演示页渲染 | 3.4 |
| 文档更新 + npm `icons` 脚本 | 3.5 |
| 只 import 单个图标时产物不含其它图标 path | 4.1 |
| `yoIcons` 全量 map 不被误摇 | 4.2 |

> 说明：`__size-*` 尺寸类定义在 `styles/component/icon.scss`（与 btn / input 对齐 mini / small / now / medium / strong / large），本次重构不改样式体系；样式正确性由 `styles` 侧保证，不在本文档断言范围内。
