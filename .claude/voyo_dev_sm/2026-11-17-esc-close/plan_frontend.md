# yo-modal / yo-drawer ESC 关闭功能 — 前端开发计划

日期：2026-11-17
分支：auto-dev

## 需求概述

为 yo-modal 与 yo-drawer 增加键盘 ESC 关闭能力。所有 overlay 组件的 ESC 响应由统一的栈式总控管理器调度，按"后打开的先关闭"（LIFO）顺序逐层关闭，组件自身不直接绑定 window 键盘事件。

---

## 功能范围

### 大功能一：ESC 总控管理器（overlayStack）

新建 `src/utils/overlayStack.ts`，统一管理所有 overlay 组件的 ESC 关闭行为。

- **栈结构**：模块级数组保存当前打开且响应 ESC 的 overlay 记录。记录包含关闭回调（`close: () => void`）与组件标识（用于调试/测试断言）。
- **唯一监听**：模块加载时仅在 `window` 上绑定一个 `keydown` 监听器（惰性绑定：第一次有组件入栈时绑定，栈空时解绑，避免常驻全局监听）。监听器内判断 `event.key === "Escape"`，取栈顶记录的 `close` 执行。
- **API 设计**：
  - `push(item: OverlayItem): void` — 组件打开时入栈。
  - `pop(item: OverlayItem): void` — 组件关闭/卸载时出栈；出栈必须按引用移除（同一个记录对象），若找不到对应项直接 `throw`（违反"禁止防御式代码"，说明组件生命周期与栈状态不一致）。
  - 暴露只读快照（如 `snapshot()` 返回栈深）供测试断言栈序。
- **栈序规则**：后 `push` 的先响应 ESC；同一组件重复打开（visible 反复切换）需保证先入栈的先出栈语义正确——modal/drawer 均只有一个实例状态，visible 变 true 时 push，变 false 或组件卸载时 pop。
- 单元测试：`src/utils/__tests__/overlayStack.spec.ts`（或项目现有测试目录约定），覆盖：入栈后 ESC 触发栈顶 close、pop 后不再响应、LIFO 顺序（drawer 内弹 modal 场景）、重复 push/pop 引用一致性。

### 大功能二：yo-modal 集成 ESC 关闭

修改 `src/components/modal.vue`。

- 新增 prop `closeOnEsc`（`boolean`，默认 `true`），显式传 `false` 可禁用 ESC 关闭。
- `watch(props.visible)`：变 `true` 且 `closeOnEsc` 为 `true` 时向 overlayStack `push`；变 `false` 时 `pop`。`onUnmounted` 兜底 `pop`（防卸载未走 visible 置 false 的路径，pop 内找不到项即 throw，暴露不一致）。
- ESC 触发管理器回调后统一走现有 `close()`（emits `update:visible:false`），不新增事件。
- 组件内不直接 `addEventListener("keydown")`，键盘监听完全由 overlayStack 负责。
- 测试（vitest + @vue/test-utils，参照 `voyowork:yo-vitest`）：断言 visible=true 后派发 ESC keydown 事件，modal 触发 `update:visible:false`；`closeOnEsc=false` 时不触发。

### 大功能三：yo-drawer 集成 ESC 关闭

修改 `src/components/new/drawer.vue`。

- 新增 prop `closeOnEsc`（`boolean`，默认 `true`），行为与 modal 完全一致。
- 入栈/出栈时机、ESC 回调路径（复用现有 `close()`）、`onUnmounted` 兜底、`data-test` 标记保留均与 modal 对齐。
- 测试：单 drawer 的 ESC 关闭；与 modal 组合的 LIFO 场景——drawer 先打开、modal 后打开，第一次 ESC 只关 modal（drawer 仍 visible），第二次 ESC 关 drawer。

### 大功能四：演示页与文档更新

- `test/src/pages/YoModalPage.vue`、`test/src/pages/YoDrawerPage.vue`：各新增一组演示区块，展示 `closeOnEsc` 默认开启与显式 `:closeOnEsc="false"` 禁用的用法；YoDrawerPage 增加"drawer 内嵌 modal"的嵌套演示，直观验证 LIFO 关闭顺序。
- `docs/components/yo-modal.md`、`docs/components/yo-drawer.md`：Props 表格补充 `closeOnEsc` 行（类型 `boolean`、默认 `true`、说明"ESC 键关闭，受全局 overlay 栈调度，后打开的先关闭"）。

---

## 功能边界

- **不改动** modal/drawer 的遮罩点击关闭（`closeOnClickModal`）、关闭按钮、`update:visible` 等既有行为与事件签名。
- **不引入** focus trap、焦点管理、`aria-modal`/`role="dialog"` 无障碍增强（drawer 已有 `role="dialog"`，modal 不补加）；ESC 关闭不处理焦点归还。
- **不扩展** 到其它 overlay 类组件（confirm、dropdown、select 下拉等不在本期范围）；overlayStack 仅服务 modal/drawer，但 API 保持通用以便后续接入。
- **不做** 多级嵌套之外的全局快捷键体系：不管理 Enter、Tab 等其它按键，不做快捷键命名/优先级配置。
- **不改** 组件视觉与样式：无新增 DOM 结构、无新增样式，不动 `styles/` 下任何文件，不涉及 CSS 变量。
- **不引入** Pinia/Vuex 等状态管理器；管理器为纯 TS 模块单例，不挂 Vue 响应式系统（栈深快照如需响应式由组件自行 watch visible 推导）。
- **不写** 防御式兜底：管理器对重复 pop、pop 不存在的项直接 `throw`；组件不监听除 Escape 外的 `event.key` 分支以外的兼容写法（只判 `=== "Escape"`）。
