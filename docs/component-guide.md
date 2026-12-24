# @voyo/yo-ui 组件指引

`@voyo/yo-ui` 是基于 Vue 3 的 UI 组件库，依赖 `@voyo/new-core-style` 提供基础样式。

## 安装与初始化

详见 [installation.md](./installation.md)：包安装、样式加载、完整注册 (`app.use(YoUI)`)、按需引入与 TS 类型。

样式引入与主题定制详见 [styles.md](./styles.md)：如何引入样式、如何覆盖 CSS / SCSS 变量。

## 快速导航

### 组件
每个组件都有独立的文档文件，详细介绍其 Props、Events 和 Slots。
- [YoBtn 按钮](./components/yo-btn.md)
- [YoInput 输入框](./components/yo-input.md)
- [YoModal 模态框](./components/yo-modal.md)
- [YoDrawer 抽屉](./components/yo-drawer.md)
- [YoCheckbox 复选框](./components/yo-checkbox.md)
- [YoRippleRadio 波纹单选圈](./components/yo-ripple-radio.md)
- [YoDropdown 下拉菜单](./components/yo-dropdown.md)
- [YoSelect 选择器](./components/yo-select.md)
- [YoSelectCascader 级联选择器](./components/yo-select-cascader.md)
- [YoOption 选项](./components/yo-option.md)
- [YoTable 表格](./components/yo-table.md)
- [YoSwitch 开关](./components/yo-switch.md)
- [YoImg 图片](./components/yo-img.md)
- [YoToast 轻提示](./components/yo-toast.md)
- [YoSnack 通知条](./components/yo-snack.md)
- [YoConfirm 确认框](./components/yo-confirm.md)
- [YoCard 卡片](./components/yo-card.md)
- [YoAvatar 头像](./components/yo-avatar.md)
- [YoTag 标签](./components/yo-tag.md)
- [YoBadge 角标](./components/yo-badge.md)
- [YoDivider 分割线](./components/yo-divider.md)
- [YoLoading 加载](./components/yo-loading.md)
- [YoEmpty 空状态](./components/yo-empty.md)
- [YoIcon 图标](./components/yo-icon.md)

### 指令
- [v-voyo-ripple 波纹](./directives/ripple.md)
- [v-yo-tooltip 提示](./directives/tooltip.md)
- [v-yo-throttle-click 节流点击](./directives/throttle-click.md)

### 工具与高级
- [命令式工具函数 (toast / snack / yoConfirm)](./utils.md)
- [样式与主题 (引入样式 / 覆盖变量)](./styles.md)
- [高级能力 (MdRender / Swiper / 手势)](./advanced.md)

---

## 提供的能力概览

### 1. 组件库
包含常见的 UI 交互组件，支持主题色配置。

- **基础组件**: YoBtn (按钮), YoImg (懒加载图片), YoCard (卡片), YoDivider (分割线), YoIcon (图标)
- **表单组件**: YoInput (输入框), YoCheckbox (复选框), YoSwitch (开关), YoSelect (选择器), YoSelectCascader (级联选择器), YoOption (选项)
- **弹层组件**: YoModal (模态框), YoDrawer (抽屉), YoDropdown (下拉菜单)
- **反馈组件**: YoToast (轻提示), YoSnack (通知条), YoConfirm (确认框), YoLoading (加载), YoEmpty (空状态)
- **展示组件**: YoAvatar (头像), YoTag (标签), YoBadge (角标), YoTable (表格)

### 2. 指令
提供常用的交互增强指令。

- `v-voyo-ripple`: 点击波纹效果
- `v-yo-tooltip`: 提示气泡
- `v-yo-throttle-click`: 节流点击

### 3. 工具函数
命令式调用的反馈组件。

- `toast(msg)`: 显示轻提示
- `toastSuccess(msg)`: 成功图标轻提示
- `snack(params)`: 显示通知条
- `yoConfirm(params)`: 显示确认框

### 4. 高级组件
- **Markdown 渲染**: `<md-render>` 支持流式输出
- **Swiper**: 轮播控制器
- **手势**: `horizontalTouch` / `verticalTouch`
