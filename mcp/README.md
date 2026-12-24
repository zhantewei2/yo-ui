# yo-ui MCP Server

为 AI Agent 提供 `@voyo/yo-ui` 组件库的文档查询能力。

## 工具

### `list_components`
列出总指引，返回所有可用组件和指令的概览和导航。无需参数。

### `get_installation_guide`
返回 `@voyo/yo-ui` 的安装与初始化文档：包安装、样式加载、完整注册 (`app.use(YoUI)`)、按需引入、TS 类型、常见问题。**在用户首次询问"如何引入 yo-ui"时优先调用。** 无需参数。

### `get_styles_guide`
返回样式与主题文档：三种引入样式的方式、覆盖 CSS 变量、组件作用域内变量覆盖、覆盖 SCSS 变量、图标体系。**在用户询问"怎么引入样式"、"怎么换主题色"、"怎么改圆角/字号"、"图标怎么用"时调用。** 无需参数。

### `get_component_doc(topic)`
根据主题名获取具体文档。参数：

| 主题 | 内容 |
|------|------|
| `yo-btn` / `btn` | YoBtn 按钮组件 |
| `yo-input` / `input` | YoInput 输入框组件 |
| `yo-modal` / `modal` | YoModal 模态框组件 |
| `yo-drawer` / `drawer` | YoDrawer 抽屉组件（右侧滑入浮窗） |
| `yo-checkbox` / `checkbox` | YoCheckbox 复选框组件 |
| `yo-ripple-radio` / `ripple-radio` | YoRippleRadio 波纹单选圈组件 |
| `yo-dropdown` / `dropdown` | YoDropdown 下拉菜单组件 |
| `yo-select` / `select` | YoSelect 选择器组件 |
| `yo-select-cascader` / `select-cascader` | YoSelectCascader 级联选择器组件 |
| `yo-option` / `option` | YoOption 选项组件 |
| `yo-table` / `table` | YoTable 表格组件（横向滚动、左右固定列） |
| `yo-switch` / `switch` | YoSwitch 开关组件 |
| `yo-card` / `card` | YoCard 卡片组件 |
| `yo-avatar` / `avatar` | YoAvatar 头像组件 |
| `yo-tag` / `tag` | YoTag 标签组件 |
| `yo-badge` / `badge` | YoBadge 角标组件 |
| `yo-divider` / `divider` | YoDivider 分割线组件 |
| `yo-loading` / `loading` | YoLoading 加载组件 |
| `yo-empty` / `empty` | YoEmpty 空状态组件 |
| `yo-img` / `img` | YoImg 懒加载图片组件 |
| `yo-icon` / `icon` | YoIcon 图标组件（SVG，可换色） |
| `yo-toast` / `toast` | YoToast 轻提示组件 |
| `yo-snack` / `snack` | YoSnack 通知条组件 |
| `yo-confirm` / `confirm` | YoConfirm 确认框组件 |
| `ripple` / `v-ripple` | v-voyo-ripple 波纹指令 |
| `tooltip` / `v-tooltip` | v-yo-tooltip 提示气泡指令 |
| `throttle-click` / `v-throttle-click` | v-yo-throttle-click 节流点击指令 |
| `utils` | 命令式工具函数汇总 (toast / snack / yoConfirm + 类型) |
| `styles` / `theme` | 样式引入与主题变量覆盖 |
| `advanced` | MdRender 渲染、Swiper 控制器、手势监听 |
| `installation` | 安装与初始化 |
| `component-guide` | 总指引 |

## 外部项目使用

```bash
npx -y --package @voyo/yo-ui yo-ui-mcp
```

## 配置到 Trae IDE / Claude Desktop

```json
{
  "mcpServers": {
    "yo-ui": {
      "command": "npx",
      "args": ["-y", "--package", "@voyo/yo-ui", "yo-ui-mcp"]
    }
  }
}
```

保存后重启 MCP 客户端。

## 本地开发

在仓库根目录执行：

```bash
npm install
npm run yo-ui-mcp
```

`yo-ui-mcp` 会通过根包的 `bin` 指向编译后的 `mcp/dist/server.js`。
