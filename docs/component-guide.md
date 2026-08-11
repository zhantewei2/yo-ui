# @voyo/yo-ui 组件指引

`@voyo/yo-ui` 是基于 Vue 3 的 UI 组件库，依赖 `@voyo/new-core-style` 提供基础样式。

## 快速导航

### 组件
每个组件都有独立的文档文件，详细介绍其 Props、Events 和 Slots。
- [YoBtn 按钮](./components/yo-btn.md)
- [YoInput 输入框](./components/yo-input.md)
- [YoModal 模态框](./components/yo-modal.md)
- [YoCheckbox 复选框](./components/yo-checkbox.md)
- [YoDropdown 下拉菜单](./components/yo-dropdown.md)
- [YoImg 图片](./components/yo-img.md)

### 指令
- [v-voyo-ripple 波纹](./directives/ripple.md)
- [v-yo-tooltip 提示](./directives/tooltip.md)

---

## 提供的能力概览

### 1. 组件库
包含常见的 UI 交互组件，支持主题色配置。

- **基础组件**: YoBtn (按钮), YoImg (懒加载图片)
- **表单组件**: YoInput (输入框), YoCheckbox (复选框), YoRippleRadio (波纹选择)
- **弹层组件**: YoModal (模态框), YoDropdown (下拉菜单)
- **反馈组件**: Toast (轻提示), Snack (通知条), Confirm (确认框)

### 2. 指令
提供常用的交互增强指令。

- `v-voyo-ripple`: 点击波纹效果
- `v-yo-tooltip`: 提示气泡
- `v-yo-throttle-click`: 节流点击

### 3. 工具函数
命令式调用的反馈组件。

- `toast(msg)`: 显示轻提示
- `snack(params)`: 显示通知条
- `yoConfirm(params)`: 显示确认框

### 4. 高级组件
- **Markdown 渲染**: `<md-render>` 支持流式输出
- **Swiper**: 轮播控制器
