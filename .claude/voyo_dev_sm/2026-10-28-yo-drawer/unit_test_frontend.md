# yo-drawer 前端单元测试文档

> 依据：`plan_frontend.md`（范围与边界唯一依据）。本文件只描述**测试目标 / 操作步骤 / 预期结果**，不含任何测试代码与实现代码。

## 一、实现顺序说明

按依赖顺序（先做被依赖的，后做依赖它的）：

| 顺序 | 大功能 | 依赖 | 产出/前置条件 |
|---|---|---|---|
| 1 | 大功能1 可见性与基础结构 | 无依赖 | `src/components/new/drawer.vue` 组件骨架、teleport + transition 结构、header/body/footer 三段式 DOM、`data-test` 标记 |
| 2 | 大功能2 关闭交互 | 依赖 大功能1 | `close()` 方法与 `update:visible` 事件、遮罩 `@click.self` 关闭、`showClose` / `closeOnClickModal` 开关 |
| 3 | 大功能3 方向与尺寸 | 依赖 大功能1 | `placement` → `__placement-*` 修饰类、`size` 按方向作用于宽/高 |
| 4 | 大功能4 插槽渲染 | 依赖 大功能1 | `default` / `title` / `footer` 三个插槽，`title` 插槽优先级高于 `title` prop，`footer` 未提供时不渲染容器 |

依赖说明：后三个大功能都以大功能1 的 DOM 结构（`.yo-drawer-mask` / `.yo-drawer` / `.yo-drawer-body`）为断言前提，必须在组件骨架可用后才可编写。

## 二、测试落点与通用约定

- 用例文件：`unit-tests/yo-drawer.spec.ts`（新建）。
- 配置改动：`unit-tests/vitest.config.ts` 的 `test.include` 数组追加 `'yo-drawer.spec.ts'`（当前为 `['yo-select.spec.ts', 'yo-input.spec.ts']`），否则用例不会被执行；`vitest.setup.ts` 已有 `afterEach` 清空 `document.body.innerHTML`，直接复用，**无需修改**。
- **teleport 挂载方式**：组件 `teleport to="body"`，因此所有用例必须 `mount(..., { attachTo: document.body })`，并通过 `document.querySelector('[data-test="..."]')` 在 `document.body` 下断言，`wrapper.find()` 在 teleport 场景下不可靠。
- **等待时机**：显隐切换带 `<transition name="yo-drawer">`，切换 `visible` 后需等待一帧 + 一次宏任务（参考 `yo-select.spec.ts` 的 `settle` 辅助函数：一次 `nextTick` → 一次 `requestAnimationFrame` → 一次 `setTimeout(0)` → 一次 `nextTick`）再断言 DOM 是否移除，避免 leave 过渡未结束导致的偶发失败。
- **受控关闭写法**：组件自身不维护可见状态，关闭只通过 `update:visible` 事件通知外部。需要断言"关闭后抽屉消失"时，挂载时传入 `onUpdate:visible` 回调把 `visible` 回写为 `false`（等价于 `v-model:visible`），再断言 DOM 移除。
- **断言范围**：只断言用户可见结果——DOM 文本、显隐、class 名、样式值、组件对外事件（`update:visible`）与 props。禁止断言 `typeof`、实例类型、内部变量、源码结构。
- **用例数量**：一个组件 3~5 个核心行为用例即可，宁少勿多。本文件共 5 条。
- **每个用例结束前** `wrapper.unmount()`，避免 teleport 节点残留。

## 三、需求点清单（从 plan_frontend.md 完整提取，测试据此编写）

### 3.1 对外 API

| props | 类型 | 默认值 | 说明 |
|---|---|---|---|
| `visible` | `boolean` | `false` | 是否显示，支持 `v-model:visible`（`update:visible` 双向绑定） |
| `title` | `string` | `""` | 标题文本；被 `title` 插槽覆盖 |
| `placement` | `"right" \| "left" \| "top" \| "bottom"` | `"right"` | 滑入方向，同时决定尺寸语义（宽/高）与位移动画方向 |
| `size` | `string` | `undefined`（取 map 默认值） | 尺寸：`right`/`left` 表示**宽度**，`top`/`bottom` 表示**高度**；未传时按方向取 `$yo-drawer` 的默认尺寸 |
| `showClose` | `boolean` | `true` | 是否显示右上角关闭按钮 |
| `closeOnClickModal` | `boolean` | `true` | 点击遮罩是否关闭（命名与 `yo-modal` 保持一致） |

| emits | 签名 | 说明 |
|---|---|---|
| `update:visible` | `[val: boolean]` | 关闭 / 打开时同步外部 `v-model:visible`；关闭时传 `false` |

| slots | 说明 |
|---|---|
| `default` | 抽屉主体内容区（唯一可滚动区域） |
| `title` | 自定义标题内容，优先级高于 `title` prop |
| `footer` | 底部操作区，固定在面板底部，不随主体内容滚动；未提供时不渲染 footer 容器 |

### 3.2 结构与行为约定

- `teleport to="body"`：抽屉整体挂载到 `body`。
- `<transition name="yo-drawer">` 包裹，class 名 `yo-drawer-enter-from` / `yo-drawer-enter-active` / `yo-drawer-leave-active` / `yo-drawer-leave-to`。
- 遮罩点击关闭：`@click.self="closeOnClickModal && close()"`。
- 关闭按钮：`<button class="yo-drawer-close">` + `<i class="yui-icon yui-icon-close"></i>`。
- 关闭统一走 `close()` → `emits("update:visible", false)`，组件不自行维护可见状态。
- 面板为 `role="dialog"`，关闭按钮带 `aria-label`。
- `data-test` 标记：`drawer-mask`、`drawer-panel`、`drawer-body`、`drawer-footer`、`drawer-close-button`。

### 3.3 DOM 结构约定

```
.teleport(body)
└─ .yo-drawer-mask                // 固定遮罩层，z-index 取 $yo-indexes.drawer
   └─ .yo-drawer.__placement-*     // 面板本体，携带方向修饰类
      ├─ .yo-drawer-header         // 标题 + 关闭按钮（不滚动）
      ├─ .yo-drawer-body           // default 插槽，flex:1 + overflow-y:auto（唯一滚动区）
      └─ .yo-drawer-footer         // footer 插槽，仅在提供该插槽时渲染（不滚动）
```

- 面板 `display:flex; flex-direction:column;`；`.yo-drawer-header`、`.yo-drawer-footer` 为 `flex-shrink: 0`；`.yo-drawer-body` 为 `flex: 1 1 auto; min-height: 0; overflow-y: auto;`。
- 方向修饰类统一挂在面板 `.yo-drawer` 上：`__placement-right` / `__placement-left` / `__placement-top` / `__placement-bottom`。

### 3.4 placement 尺寸语义

| placement | 尺寸语义 | 默认尺寸来源 | 滑入方向 |
|---|---|---|---|
| `right` | `width` | `$yo-drawer` 的 `size-right` | 从右侧滑入，`translateX` |
| `left` | `width` | `$yo-drawer` 的 `size-left` | 从左侧滑入，`translateX` |
| `top` | `height` | `$yo-drawer` 的 `size-top` | 从顶部滑入，`translateY` |
| `bottom` | `height` | `$yo-drawer` 的 `size-bottom` | 从底部滑入，`translateY` |

- `size` 为单个属性：语义随 `placement` 变化（`right`/`left` 作用于宽度，`top`/`bottom` 作用于高度）。
- 尺寸值支持任意 CSS 长度（`30rem` / `420px` / `50%` 等），非法值不特殊处理。
- 位移距离统一取 `$yo-drawer` 的 `slide-offset`（默认 `100%`）。
- 遮罩层始终 `position: fixed; inset: 0`，面板贴对应屏幕边缘。

### 3.5 主题变量与样式（本期不做单测断言，仅作为需求保留）

- 新建 `styles/component/drawer.scss`，取值一律 `map.get(vars.$yo-drawer, "key")`，不写死魔法值。
- `styles/_theme-vars.scss` 新增 `$yo-drawer` map（`size-right` / `size-left` / `size-top` / `size-bottom` / `slide-offset` / `mask-bg` / `panel-bg` / `radius` / `padding` / `header-padding-y` / `header-gap` / `title-size` / `footer-padding` / `footer-gap` / `close-size` / `duration`），`$yo-indexes` 新增键 `drawer`（高于 `modal: 100`，如 `101`）。
- `styles/index.scss` 追加 `@use "component/drawer";`。
- 边框统一 `1px solid var(--color-after-border)`，用于 header 底部分隔线与 footer 顶部分隔线。

### 3.6 注册与导出（不做单测断言，仅作为需求保留）

- `src/components/index.ts`：`useComponents` 中 `app.component('yo-drawer', Drawer)`。
- `src/index.ts`：`export { default as YoDrawer } from './components/new/drawer.vue'`。
- 组件内部状态用 `computed` 派生，不使用 `ref`、不使用 `any`。

### 3.7 功能边界（不做的事）

- 不做移动端手势拖拽、不做多抽屉栈嵌套、不复用 `yo-modal` 实现、不做命令式 API、不做 ESC 键关闭、不做焦点陷阱与焦点恢复、不做 body 滚动锁定、不做移动端全屏适配、不做完整无障碍适配、不改 `yo-modal` 现有行为、不改构建脚本、不引入新依赖。

## 四、大功能分组用例

### 大功能1 可见性与基础结构

依赖: 无依赖

#### [x] 用例 1.1 visible 驱动显隐，抽屉挂载到 body 且结构完整

- **测试目标**：`visible` 驱动抽屉的显示与隐藏；抽屉节点挂载在 `document.body` 下（teleport 生效）；面板内部三段式结构与 `data-test` 标记齐全。
- **操作步骤**：
  1. `mount(Drawer, { attachTo: document.body, props: { visible: false } })`，等待 settle。
  2. 断言 `document.querySelector('.yo-drawer')` 为 `null`。
  3. `setProps({ visible: true })`，等待 settle。
  4. 取 `mask = document.querySelector('[data-test="drawer-mask"]')`、`panel = document.querySelector('[data-test="drawer-panel"]')`。
  5. 断言 `mask` 与 `panel` 均不为 `null`，且 `panel` 是 `mask` 的后代元素。
  6. 断言 `panel` 内存在 `.yo-drawer-header`、`.yo-drawer-body`，且 `[data-test="drawer-body"]` 对应 `.yo-drawer-body` 元素。
  7. `setProps({ visible: false })`，等待 settle，断言 `document.querySelector('.yo-drawer')` 回到 `null`（遮罩与面板一起移除）。
- **预期结果**：抽屉严格由 `visible` prop 控制显隐；打开时遮罩与面板出现在 `document.body` 下，层级为 mask → panel → header/body；关闭后两者从 DOM 中移除。

### 大功能2 关闭交互

依赖: 大功能1

#### [x] 用例 2.1 遮罩点击关闭、面板点击不关闭、关闭按钮关闭

- **测试目标**：遮罩点击关闭（`closeOnClickModal` 默认 `true`）生效；点击面板内部不误触发关闭；关闭按钮点击后同样发出 `update:visible(false)`。
- **操作步骤**：
  1. `mount(Drawer, { attachTo: document.body, props: { visible: true, 'onUpdate:visible': (v) => wrapper.setProps({ visible: v }) } })`，等待 settle。
  2. 点击 `document.querySelector('[data-test="drawer-panel"]')`，等待 settle。
  3. 断言抽屉仍在 DOM 中（`document.querySelector('.yo-drawer')` 不为 `null`），且未收到 `update:visible` 事件。
  4. 点击 `document.querySelector('[data-test="drawer-mask"]')` 本身，等待 settle。
  5. 断言收到 `update:visible` 事件且参数为 `false`；断言 `document.querySelector('.yo-drawer')` 为 `null`。
  6. 卸载后重新挂载并等待 settle，点击 `document.querySelector('[data-test="drawer-close-button"]')`，等待 settle。
  7. 断言收到 `update:visible` 事件且参数为 `false`；断言 `document.querySelector('.yo-drawer')` 为 `null`。
- **预期结果**：仅当点击目标为遮罩自身（`@click.self`）或关闭按钮时才关闭；点击面板内容不影响可见状态；两种关闭路径都只发 `update:visible(false)`。

#### [x] 用例 2.2 closeOnClickModal=false 不关闭，showClose=false 不渲染关闭按钮

- **测试目标**：两个开关 props 生效——遮罩点击关闭可被关闭；关闭按钮可被隐藏。
- **操作步骤**：
  1. `mount(Drawer, { attachTo: document.body, props: { visible: true, closeOnClickModal: false } })`，等待 settle。
  2. 点击 `document.querySelector('[data-test="drawer-mask"]')`，等待 settle。
  3. 断言未收到 `update:visible` 事件，且 `document.querySelector('.yo-drawer')` 仍不为 `null`。
  4. 卸载后重新 `mount(Drawer, { attachTo: document.body, props: { visible: true, showClose: false } })`，等待 settle。
  5. 断言 `document.querySelector('[data-test="drawer-close-button"]')` 为 `null`，且 `.yo-drawer-header` 仍存在（面板本体正常渲染）。
- **预期结果**：`closeOnClickModal: false` 时遮罩点击无效、抽屉保持打开；`showClose: false` 时关闭按钮不出现。

### 大功能3 方向与尺寸

依赖: 大功能1

#### [x] 用例 3.1 placement 映射方向修饰类，size 按方向作用于宽/高

- **测试目标**：`placement` 的四个取值映射到面板 `.yo-drawer` 上的 `__placement-*` 修饰类；`size` 的尺寸语义随 `placement` 变化——`right`/`left` 作用于宽度，`top`/`bottom` 作用于高度。
- **操作步骤**：
  1. 分别以 `placement` 为 `right` / `left` / `top` / `bottom` 挂载组件（均 `visible: true`），每次等待 settle 后取 `document.querySelector('.yo-drawer')` 的 class 列表。
  2. 断言 `right` 时包含 `__placement-right`；`left` 时包含 `__placement-left`；`top` 时包含 `__placement-top`；`bottom` 时包含 `__placement-bottom`。
  3. 不传 `placement` 时断言面板包含 `__placement-right`（默认值）。
  4. 以 `placement: 'right'`、`size: '420px'` 挂载并等待 settle，取面板元素，读取其最终 `width` 与 `height`（通过行内 style 或 `getComputedStyle` 读取均可，只要尺寸在面板元素上可观测）。
  5. 断言 `width` 等于 `420px`。
  6. 以 `placement: 'bottom'`、`size: '50%'` 挂载并等待 settle，断言面板 `height` 等于 `50%`。
- **预期结果**：面板方向修饰类与 `placement` 一一对应，默认方向为 `right`；`size` 只影响与方向匹配的轴（右/左→宽，上/下→高），另一轴由方向自行铺满（`right`/`left` 时 `height: 100%`，`top`/`bottom` 时 `width: 100%`）。
- **实现提示**：若尺寸写在行内 style 上，`getComputedStyle` 可直接读到；若写在 CSS 类上，需保证该样式在单测环境可见，否则改为断言行内 style 的 `width` / `height`。

### 大功能4 插槽渲染

依赖: 大功能1

#### [x] 用例 4.1 default / title / footer 三个插槽的渲染规则

- **测试目标**：默认插槽内容渲染在 body 区；`title` 插槽优先于 `title` prop；`footer` 插槽提供时渲染、未提供时不渲染 footer 容器。
- **操作步骤**：
  1. `mount(Drawer, { attachTo: document.body, props: { visible: true, title: '属性标题' }, slots: { default: '表单内容', title: '插槽标题', footer: '底部按钮' } })`，等待 settle。
  2. 断言 `[data-test="drawer-body"]` 存在且文本包含 `表单内容`；断言 `.yo-drawer-header` 文本包含 `插槽标题` 且不包含 `属性标题`。
  3. 断言 `[data-test="drawer-footer"]` 存在、文本包含 `底部按钮`，且位于 `.yo-drawer` 内、位于 `.yo-drawer-body` 之后。
  4. 卸载后重新 `mount(Drawer, { attachTo: document.body, props: { visible: true }, slots: { default: '主体' } })`，等待 settle。
  5. 断言 `document.querySelector('[data-test="drawer-footer"]')` 为 `null`，且 `.yo-drawer-body` 仍存在。
- **预期结果**：默认插槽内容只出现在主体滚动区；`title` 插槽覆盖 `title` prop；`footer` 插槽按需渲染，未提供时页面不出现空的 footer 容器。

## 五、用例统计

| 大功能 | 用例数 | 覆盖的核心行为 |
|---|---|---|
| 大功能1 可见性与基础结构 | 1 | visible 显隐 + teleport 到 body + 三段式 DOM 与 data-test |
| 大功能2 关闭交互 | 2 | 遮罩/关闭按钮关闭、面板点击不关、closeOnClickModal=false、showClose=false |
| 大功能3 方向与尺寸 | 1 | placement → `__placement-*`、size 按方向作用于宽/高 |
| 大功能4 插槽渲染 | 1 | default / title 优先 / footer 按需渲染 |
| **合计** | **5** | 覆盖 plan 中要求的全部核心行为（显示隐藏、遮罩点击关闭、关闭按钮关闭、方向类名与尺寸语义、插槽渲染） |

## 六、不做单测断言的项（明确排除，避免后续 agent 误加用例）

- 主题变量 / SCSS 取值（`$yo-drawer` map、`$yo-indexes.drawer`）、边框、圆角、阴影、过渡时长等样式细节。
- 过渡 class 名（`yo-drawer-enter-from` 等）——瞬时态、不可稳定断言。
- 滚动行为（`overflow-y: auto`、header/footer 固定）——jsdom 不做布局计算。
- `src/index.ts` 命名导出、`src/components/index.ts` 全局注册——属于接线内容，用演示页人工验证。
- 演示页 `test/src/pages/YoDrawerPage.vue` 与路由、侧栏、首页卡片——属手工验收范围。
