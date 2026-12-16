# yo-drawer 抽屉组件开发计划（前端）

> 范围与边界文档。开发顺序（是否先行单测等）由后续 unit_test 环节决定，本计划不涉及 checkbox 相关改动。

## 一、功能范围（做什么）

### 1. 新增 yo-drawer 组件

新建 `src/components/new/drawer.vue`（与 `src/components/new/` 一组新组件同风格，参考 `src/components/new/empty.vue`、`src/components/new/avatar.vue`）。

组件定位：从屏幕边缘滑入/滑出的浮层面板，用于承载大表单等需要独立滚动与固定操作区的场景。

**对外 API 清单**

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

**结构与行为约定（与 `src/components/modal.vue` 对齐）**

- `teleport to="body"`：抽屉整体挂载到 `body`，避免受父级 `overflow` / `transform` 影响；
- `<transition name="yo-drawer">` 包裹，class 名 `yo-drawer-enter-from` / `yo-drawer-enter-active` / `yo-drawer-leave-active` / `yo-drawer-leave-to`，与 modal 的 transition 命名风格一致；
- 遮罩点击关闭：`@click.self="closeOnClickModal && close()"`；
- 关闭按钮：`<button class="yo-drawer-close">` + `<i class="yui-icon yui-icon-close"></i>`，与 modal 关闭按钮完全一致的图标与交互反馈；
- 关闭统一走 `close()` 方法 → `emits("update:visible", false)`，组件不自行维护可见状态；
- 面板为 `role="dialog"`，关闭按钮带 `aria-label`（与 modal 一致）；
- 关键交互节点添加 `data-test` 标记：`drawer-mask`、`drawer-panel`、`drawer-body`、`drawer-footer`、`drawer-close-button`。

**DOM 结构约定**

```
.teleport(body)
└─ .yo-drawer-mask                // 固定遮罩层，z-index 取 $yo-indexes.drawer
   └─ .yo-drawer.__placement-*     // 面板本体，携带方向修饰类
      ├─ .yo-drawer-header         // 标题 + 关闭按钮（不滚动）
      ├─ .yo-drawer-body           // default 插槽，flex:1 + overflow-y:auto（唯一滚动区）
      └─ .yo-drawer-footer         // footer 插槽，仅在提供该插槽时渲染（不滚动）
```

- 面板 `display:flex; flex-direction:column;`；
- `.yo-drawer-header`、`.yo-drawer-footer` 为 `flex-shrink: 0`；
- `.yo-drawer-body` 为 `flex: 1 1 auto; min-height: 0; overflow-y: auto;`（`min-height:0` 是 flex 子项内部滚动生效的必要条件），内容区滚动、header/footer 固定；
- 方向修饰类统一挂在面板 `.yo-drawer` 上：`__placement-right` / `__placement-left` / `__placement-top` / `__placement-bottom`（沿用 `src/components/new/` 系列的 `__` 修饰类风格，如 `__size-large`）。

**placement 尺寸语义**

| placement | 尺寸语义 | 默认尺寸来源 | 滑入方向 |
|---|---|---|---|
| `right` | `width` | `$yo-drawer` 的 `size-right` | 从右侧滑入，`translateX` |
| `left` | `width` | `$yo-drawer` 的 `size-left` | 从左侧滑入，`translateX` |
| `top` | `height` | `$yo-drawer` 的 `size-top` | 从顶部滑入，`translateY` |
| `bottom` | `height` | `$yo-drawer` 的 `size-bottom` | 从底部滑入，`translateY` |

- `size` 为单个属性，语义随 `placement` 变化：`right`/`left` 作用于宽度（同时 `height: 100%`），`top`/`bottom` 作用于高度（同时 `width: 100%`）；
- 尺寸值支持任意 CSS 长度（`30rem` / `420px` / `50%` 等），非法值不特殊处理，由浏览器忽略；
- 位移距离统一取 `$yo-drawer` 的 `slide-offset`（默认 `100%`），保证滑入/滑出位移幅度一致；
- 遮罩层始终 `position: fixed; inset: 0`，面板贴对应屏幕边缘。

### 2. 样式

新建 `styles/component/drawer.scss`（参考 `styles/component/empty.scss` / `styles/component/avatar.scss` 的组织方式）：

- `@use "sass:map"` + `@use "../_vars" as vars`（`_vars` 已 forward `_theme-vars`），取值一律 `map.get(vars.$yo-drawer, "key")`，禁止在组件 scss 中写死魔法值；
- 在 `styles/index.scss` 中追加 `@use "component/drawer";`，保证 `scripts/build-styles.mjs` 产物包含新样式（构建脚本本身无需改动）；
- 面板背景复用现有 mixin `util.ModalBg()`（`var(--color-bg)`）或 map 中的 `panel-bg`，遮罩背景取 map 中的 `mask-bg`；不新造主题色；
- 圆角取 map `radius`（默认 `var(--radius-large)`），仅在非贴边方向需要时生效；
- 边框统一 `1px solid var(--color-after-border)`：用于 header 底部分隔线与 footer 顶部分隔线；其它位置不额外描边；
- 面板阴影取现有 `var(--shadow-color-tabbar)` / `PlateShadow` 体系，不新增阴影色；
- 过渡时长取 map `duration`（默认 `.25s`），缓动复用 `styles/_easing.scss` 的 `$easeIn` / `$easeOut`；
- 颜色、尺寸等尽可能走 CSS 变量（`var(--color-*)` / `var(--size-*)` / `var(--radius-*)`）。

### 3. 主题变量

`styles/_theme-vars.scss`：

- 新增组件 map `$yo-drawer`（带 `!default`），键名 kebab-case，与被覆盖的 CSS 变量名对应，至少包含：`size-right`、`size-left`、`size-top`、`size-bottom`、`slide-offset`、`mask-bg`、`panel-bg`、`radius`、`padding`、`header-padding-y`、`header-gap`、`title-size`、`footer-padding`、`footer-gap`、`close-size`、`duration`；
- `$yo-indexes` 新增键 `drawer`（置于 `modal: 100` 之后，取值高于 modal，例如 `101`），**z-index 只允许从 `$yo-indexes` 取值**，不在组件 scss 中写死数字；抽屉遮罩层使用 `map.get(vars.$yo-indexes, "drawer")`，面板为遮罩层子元素不再单独设置 z-index。

### 4. 注册与导出

- `src/components/index.ts`：在 `useComponents` 中 `app.component('yo-drawer', Drawer)`；
- `src/index.ts`：命名导出 `export { default as YoDrawer } from './components/new/drawer.vue'`（与其余组件的导出约定保持一致）；
- 组件内部状态：`visible` 完全由父级通过 `v-model:visible` 驱动，组件内不额外维护可见状态；如需派生状态（如方向对应的 class）使用 `computed`，不使用 `ref`、不使用 `any`。

### 5. test 演示页

- 新建 `test/src/pages/YoDrawerPage.vue`（参考 `test/src/pages/YoModalPage.vue` 的页面结构与卡片风格），演示：
  - 四个方向 `right` / `left` / `top` / `bottom` 各一个入口按钮；
  - 大表单场景：内容区放足够长的表单（多行 `yo-input` / `yo-checkbox` 等），展示内容区滚动、footer 固定；
  - 自定义 `size`（宽度/高度随方向变化）；
  - `show-close` / `close-on-click-modal` 开关行为；
  - `footer` 插槽（取消 / 提交按钮）与 `title` 插槽；
- `test/src/router.ts` 注册 `/yo-drawer` 路由；
- `test/src/App.vue` 侧栏新增 `YoDrawer` 入口（Font Awesome 6.5.1 free 图标，如 `fa-solid fa-table-columns`）；
- `test/src/pages/Home.vue` 组件卡片列表新增 `{ path: '/yo-drawer', name: 'YoDrawer', icon: ..., desc: '抽屉（滑入滑出浮窗）' }`；
- 文档：可补 `docs/components/yo-drawer.md`（可选，与 `docs/components/yo-modal.md` 同结构）。

### 6. 单元测试落点

- 新增 `unit-tests/yo-drawer.spec.ts`（vitest + @vue/test-utils，写法参考 `unit-tests/yo-input.spec.ts`、`unit-tests/yo-select.spec.ts`）；
- `unit-tests/vitest.config.ts` 的 `test.include` 数组追加 `'yo-drawer.spec.ts'`，否则用例不会被执行；
- 因为组件 `teleport to="body"`，用例需 `attachTo: document.body`，并通过 `document.querySelector` 断言 body 下的抽屉节点；`vitest.setup.ts` 已有 `afterEach` 清空 `document.body.innerHTML`，可直接复用；
- 用例只覆盖 3~5 个核心行为（显示/隐藏、遮罩点击关闭、关闭按钮关闭、方向类名与尺寸语义、footer 插槽渲染），具体清单由 unit_test 文档决定。

## 二、功能边界（不做什么 / 与其他模块的约定）

### 不做的事

- **不做移动端手势拖拽**：不支持手指滑动打开/关闭，也不做拖拽吸附动画，开合仅由 `visible` 变化驱动；
- **不做多抽屉栈**：同一时刻只支持一个抽屉实例处于打开状态；不做抽屉嵌套、不做抽屉栈的层级管理（后开的抽屉直接覆盖在先开的之上，由 z-index 决定），抽屉与 modal 同时打开时的相互关系不做额外协调；
- **不改动 `yo-modal` 现有行为**：modal 的结构（居中面板 + scale 动画）、props、emits、样式与 z-index 全部保持原样；drawer **不复用 modal 组件实现**（居中缩放动画与方向滑入动画不兼容），只在 API 命名与交互约定上与 modal 对齐（`visible` / `update:visible` / `showClose` / `closeOnClickModal` / `close()` / `yui-icon-close`）；
- **不做命令式 API**：不像 `yo-toast` / `yo-snack` / `yo-confirm` 那样提供 `useDrawer()` 之类的函数式调用，drawer 只能通过模板 + `v-model:visible` 使用；
- **不做 ESC 键关闭**：与 modal 现状保持一致，不额外引入键盘行为；
- **不做焦点陷阱与焦点恢复**：不管理打开时的焦点移入、关闭后的焦点归还；
- **不做 body 滚动锁定**：抽屉打开时背景页面仍可滚动（与 modal 一致），如需锁定留待后续迭代；
- **不做嵌套抽屉、面包屑、分步表单等复合能力**：表单内容的编排完全交给使用方；
- **不做移动端全屏抽屉适配**：不根据屏幕宽度自动切换为全屏、不做断点专属样式；
- **不做无障碍完整适配**（焦点圈、aria-live 等），仅保留 `role="dialog"` 与关闭按钮 `aria-label`；
- **不做既有组件的样式重构**：`styles/modal.scss`、`styles/component/*` 现有文件不因本需求而改动；
- **不改构建脚本**：`scripts/build-styles.mjs` 与 `package.json` 依赖保持不变。

### 约定

- **样式值约定**：所有可量化的样式值（尺寸、间距、圆角、颜色、时长）抽到 `styles/_theme-vars.scss` 的 `$yo-drawer` map（带 `!default`、kebab-case 键名），组件 scss 通过 `@use "../_vars" as vars` + `map.get(...)` 取值；颜色优先 `var(--xxx)` CSS 变量；边框统一 `1px solid var(--color-after-border)`；
- **z-index 来源**：一律来自 `styles/_theme-vars.scss` 的 `$yo-indexes` map，新增键 `drawer`；不得在组件 scss 中出现裸数字 z-index；
- **组件代码约定**：状态用 `reactive` / `computed` 而非 `ref`；类型完整声明、无 `any`；数据 ID 一律 `string`（本组件无 ID 场景）；图标沿用 `yui-icon` 体系（`yui-icon yui-icon-close`），不新增图标字体；关键交互节点带 `data-test`；
- **不引入新依赖**：不新增第三方库；Font Awesome 仅在演示页侧栏/卡片使用图标（test 应用已通过 CDN 引入 6.5.1 free）；
- **对外暴露面**：仅通过 `src/components/index.ts` 的全局组件注册与 `src/index.ts` 的命名导出对外暴露，不改动默认导出的 `YoUI` 插件结构；
- **与 test 应用的约定**：演示页依赖 `file:..` 引用的本地包构建产物，因此组件与样式需先经既有构建流程产出，演示页不直接引用 `src/` 源码路径。
