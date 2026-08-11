# yo-ui MCP Server

为 AI Agent 提供 `@voyo/yo-ui` 组件库的文档查询能力。

## 工具

### `list_components`
列出总指引，返回所有可用组件和指令的概览和导航。无需参数。

### `get_component_doc(topic)`
根据主题名获取具体文档。参数：

| 主题 | 内容 |
|------|------|
| `yo-btn` / `btn` | YoBtn 按钮组件 |
| `yo-input` / `input` | YoInput 输入框组件 |
| `yo-modal` / `modal` | YoModal 模态框组件 |
| `yo-checkbox` / `checkbox` | YoCheckbox 复选框组件 |
| `yo-dropdown` / `dropdown` | YoDropdown 下拉菜单组件 |
| `yo-img` / `img` | YoImg 懒加载图片组件 |
| `ripple` / `v-ripple` | v-voyo-ripple 波纹指令 |
| `tooltip` / `v-tooltip` | v-yo-tooltip 提示气泡指令 |

## 安装

```bash
cd packages/yo-ui/mcp
npm install
```

## 配置到 Trae IDE / Claude Desktop

```json
{
  "mcpServers": {
    "yo-ui": {
      "command": "npx",
      "args": [
        "tsx",
        "/absolute/path/to/packages/yo-ui/mcp/server.ts"
      ]
    }
  }
}
```
