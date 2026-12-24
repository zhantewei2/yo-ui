#!/usr/bin/env node
/**
 * @voyo/yo-ui MCP Server
 * Provides component and directive documentation lookup for AI agents.
 */

import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { z } from "zod";
import { readFileSync } from "node:fs";
import { resolve, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const DOCS_DIR = resolve(__dirname, "../../docs");

const DOC_INDEX: Record<string, string> = {
  "component-guide": "component-guide.md",
  "installation": "installation.md",
  "styles": "styles.md",
  "style": "styles.md",
  "theme": "styles.md",
  "utils": "utils.md",
  "advanced": "advanced.md",
  "yo-btn": "components/yo-btn.md",
  "btn": "components/yo-btn.md",
  "yo-input": "components/yo-input.md",
  "input": "components/yo-input.md",
  "yo-modal": "components/yo-modal.md",
  "modal": "components/yo-modal.md",
  "yo-drawer": "components/yo-drawer.md",
  "drawer": "components/yo-drawer.md",
  "yo-icon": "components/yo-icon.md",
  "icon": "components/yo-icon.md",
  "icons": "components/yo-icon.md",
  "yo-checkbox": "components/yo-checkbox.md",
  "checkbox": "components/yo-checkbox.md",
  "yo-ripple-radio": "components/yo-ripple-radio.md",
  "ripple-radio": "components/yo-ripple-radio.md",
  "yo-dropdown": "components/yo-dropdown.md",
  "dropdown": "components/yo-dropdown.md",
  "yo-select": "components/yo-select.md",
  "select": "components/yo-select.md",
  "yo-select-cascader": "components/yo-select-cascader.md",
  "select-cascader": "components/yo-select-cascader.md",
  "yo-option": "components/yo-option.md",
  "option": "components/yo-option.md",
  "yo-table": "components/yo-table.md",
  "table": "components/yo-table.md",
  "yo-switch": "components/yo-switch.md",
  "switch": "components/yo-switch.md",
  "yo-card": "components/yo-card.md",
  "card": "components/yo-card.md",
  "yo-avatar": "components/yo-avatar.md",
  "avatar": "components/yo-avatar.md",
  "yo-tag": "components/yo-tag.md",
  "tag": "components/yo-tag.md",
  "yo-badge": "components/yo-badge.md",
  "badge": "components/yo-badge.md",
  "yo-divider": "components/yo-divider.md",
  "divider": "components/yo-divider.md",
  "yo-loading": "components/yo-loading.md",
  "loading": "components/yo-loading.md",
  "yo-empty": "components/yo-empty.md",
  "empty": "components/yo-empty.md",
  "yo-img": "components/yo-img.md",
  "img": "components/yo-img.md",
  "yo-toast": "components/yo-toast.md",
  "toast": "components/yo-toast.md",
  "yo-snack": "components/yo-snack.md",
  "snack": "components/yo-snack.md",
  "yo-confirm": "components/yo-confirm.md",
  "confirm": "components/yo-confirm.md",
  "ripple": "directives/ripple.md",
  "v-ripple": "directives/ripple.md",
  "tooltip": "directives/tooltip.md",
  "v-tooltip": "directives/tooltip.md",
  "throttle-click": "directives/throttle-click.md",
  "v-throttle-click": "directives/throttle-click.md",
  "throttleclick": "directives/throttle-click.md",
};

function readDoc(filename: string): string {
  try {
    return readFileSync(resolve(DOCS_DIR, filename), "utf-8");
  } catch {
    return `文档不存在: ${filename}`;
  }
}

const server = new McpServer({
  name: "yo-ui",
  version: "1.0.1",
});

// Tool 1: list_components - 返回总指引
server.tool(
  "list_components",
  "列出所有可用的 yo-ui 组件和指令文档。返回总指引，包含组件库、指令、工具函数、样式与主题的完整导航。",
  {},
  async () => ({
    content: [{ type: "text", text: readDoc("component-guide.md") }],
  })
);

// Tool 2: get_installation_guide - 安装与初始化指引
server.tool(
  "get_installation_guide",
  `返回 @voyo/yo-ui 的安装与初始化文档。
涵盖内容:
- 包安装命令 (pnpm/npm/yarn)
- 样式加载 (@voyo/yo-ui/style.css 预编译 / style.scss 源码)
- 完整注册 (app.use(YoUI)) 及其注册的组件与指令列表
- 按需引入 (组件/指令/命令式工具/图标)
- TypeScript 类型导入
- Vite/Webpack 打包提示
- 常见问题 (样式不生效、指令不生效、主题色未覆盖)
当用户首次询问"如何引入 yo-ui"、"怎么安装"、"如何注册"等问题时调用。`,
  {},
  async () => ({
    content: [{ type: "text", text: readDoc("installation.md") }],
  })
);

// Tool 3: get_styles_guide - 样式与主题
server.tool(
  "get_styles_guide",
  `返回 yo-ui 的样式与主题文档。
涵盖内容:
- 三种引入样式的方式 (style.css 预编译 / style.scss 源码 / theme-vars.scss)
- 覆盖 CSS 变量 (:root 上的 --color-* / --radius-* / --size-* / --yo-icon-color)
- 组件作用域内变量的覆盖方式 (.voyo-btn / .yo-input 会覆盖圆角变量)
- 覆盖 SCSS 变量 (编译期，@use ... with (...))
- 图标体系 (SVG 图标组件 / 遗留字体图标)
- 常见问题 (样式不生效、圆角改不动、主题色未生效)
当用户询问"怎么引入样式"、"怎么换主题色"、"怎么改圆角/字号"、"图标怎么用"等问题时调用。`,
  {},
  async () => ({
    content: [{ type: "text", text: readDoc("styles.md") }],
  })
);

// Tool 4: get_component_doc - 按主题查询具体文档
server.tool(
  "get_component_doc",
  `根据主题名获取 yo-ui 组件、指令、工具或高级能力文档。
可用主题:
组件:
- yo-btn / btn: YoBtn 按钮
- yo-input / input: YoInput 输入框
- yo-modal / modal: YoModal 模态框
- yo-drawer / drawer: YoDrawer 抽屉 (右侧滑入浮窗，适合大表单)
- yo-checkbox / checkbox: YoCheckbox 复选框
- yo-dropdown / dropdown: YoDropdown 下拉菜单
- yo-select / select: YoSelect 选择器
- yo-select-cascader / select-cascader: YoSelectCascader 级联选择器 (单选、支持筛选)
- yo-option / option: YoOption 选项
- yo-table / table: YoTable 表格 (横向滚动、左右固定列)
- yo-switch / switch: YoSwitch 开关
- yo-card / card: YoCard 卡片
- yo-avatar / avatar: YoAvatar 头像
- yo-tag / tag: YoTag 标签
- yo-badge / badge: YoBadge 角标
- yo-divider / divider: YoDivider 分割线
- yo-loading / loading: YoLoading 加载
- yo-empty / empty: YoEmpty 空状态
- yo-img / img: YoImg 懒加载图片
- yo-icon / icon: YoIcon 图标 (SVG 组件，颜色走 --yo-icon-color)
- yo-toast / toast: YoToast 轻提示 + toast() / toastSuccess()
- yo-snack / snack: YoSnack 通知条 + snack()
- yo-confirm / confirm: YoConfirm 确认框 + yoConfirm()
指令:
- ripple / v-ripple: v-voyo-ripple 波纹
- tooltip / v-tooltip: v-yo-tooltip 提示气泡
- throttle-click / v-throttle-click / throttleclick: v-yo-throttle-click 节流点击
聚合文档:
- utils: 命令式工具函数汇总 (toast/snack/yoConfirm + 类型)
- styles / theme: 样式引入与主题变量覆盖
- advanced: MdRender、Swiper、手势监听
- installation: 安装与初始化
- component-guide: 总指引`,
  { topic: z.string().describe("主题名，如 yo-btn, modal, ripple") },
  async ({ topic }) => {
    const key = topic.trim().toLowerCase();
    const filename = DOC_INDEX[key];
    if (!filename) {
      const available = [...new Set(Object.keys(DOC_INDEX))].sort().join(", ");
      return {
        content: [{
          type: "text",
          text: `未知主题 '${topic}'。可用主题: ${available}`,
        }],
      };
    }
    return { content: [{ type: "text", text: readDoc(filename) }] };
  }
);

// Start server
async function main() {
  const transport = new StdioServerTransport();
  await server.connect(transport);
  console.error("yo-ui MCP Server running on stdio");
}

main().catch((error) => {
  console.error("Fatal error:", error);
  process.exit(1);
});
