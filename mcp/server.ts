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
const DOCS_DIR = resolve(__dirname, "../docs");

const DOC_INDEX: Record<string, string> = {
  "component-guide": "component-guide.md",
  "yo-btn": "components/yo-btn.md",
  "btn": "components/yo-btn.md",
  "yo-input": "components/yo-input.md",
  "input": "components/yo-input.md",
  "yo-modal": "components/yo-modal.md",
  "modal": "components/yo-modal.md",
  "yo-checkbox": "components/yo-checkbox.md",
  "checkbox": "components/yo-checkbox.md",
  "yo-dropdown": "components/yo-dropdown.md",
  "dropdown": "components/yo-dropdown.md",
  "yo-img": "components/yo-img.md",
  "img": "components/yo-img.md",
  "ripple": "directives/ripple.md",
  "v-ripple": "directives/ripple.md",
  "tooltip": "directives/tooltip.md",
  "v-tooltip": "directives/tooltip.md",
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
  version: "1.0.0",
});

// Tool 1: list_components - 返回总指引
server.tool(
  "list_components",
  "列出所有可用的 yo-ui 组件和指令文档。返回总指引，包含组件库、指令、工具函数的完整导航。",
  {},
  async () => ({
    content: [{ type: "text", text: readDoc("component-guide.md") }],
  })
);

// Tool 2: get_component_doc - 按主题查询具体文档
server.tool(
  "get_component_doc",
  `根据主题名获取 yo-ui 组件或指令文档。
可用主题:
- yo-btn / btn: YoBtn 按钮组件 (Props, Events, Slots)
- yo-input / input: YoInput 输入框组件
- yo-modal / modal: YoModal 模态框组件
- yo-checkbox / checkbox: YoCheckbox 复选框组件
- yo-dropdown / dropdown: YoDropdown 下拉菜单组件
- yo-img / img: YoImg 懒加载图片组件
- ripple / v-ripple: v-voyo-ripple 波纹指令
- tooltip / v-tooltip: v-yo-tooltip 提示气泡指令`,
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
