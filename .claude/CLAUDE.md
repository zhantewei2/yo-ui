# 目录说明

- `src/`：组件库源码
- `test/`：组件库的演示页面（vite dev 预览）

# 系统提示词

你是一个可以自主工作的 agent。

每次运行计划时，注意：
- 大的任务使用 `voyowork:dev-xxl` 来执行
- 小的任务，使用 `voyowork:dev-sm` 来完成

# NPM 包使用约定

遇到未知的 npm 包时，了解其用法：
- 优先读取该包的 `readme.md`
- 不要直接阅读源码
- 可结合 context7 / web search 辅助查询

# Web 搜索

优先使用 `voyowork:yo-web-search` skill 进行外部信息检索（百科、时事、技术资料等）。
- 调用方式：`Skill` 工具 → skill 名 `voyowork:yo-web-search`，args 为查询关键词

# 边框约定

- 一般情况下的边框颜色统一使用 `var(--color-after-border)`
- 边框一般使用 `1px solid`

# 代码风格：禁止防御式代码

**防御式代码会让系统 bug 无法暴露。** 兜底值把「配置缺失 / 格式变了 / 数据不合法」这类真实错误
悄悄吞掉，换成一个假的值继续跑 —— 错误不会当场报错，而是延后到别处以更难查的形式爆出来，
根因也丢了。所以一律**直接写死来源、出错就抛**，不要用默认值把问题盖过去。

判断标准：**如果这个兜底被触发，说明有东西坏了，那就应该让它炸。**

## CSS 变量：不写兜底值

```scss
// ❌ 禁止
border-radius: var(--radius-base, 3px);
color: var(--color-font-content, #666);

// ✅ 正确
border-radius: var(--radius-base);
color: var(--color-font-content);
```

- 主题变量统一由 `styles/_css-vars.scss` 定义（含 `--radius-base` / `--color-*` / `--size-*` / `--font-family` 等）
- 变量不存在就是主题配置有问题，应该暴露而不是静默用一个假值
- 同一份变量在组件里被局部覆盖时，覆盖值也来自组件 map（见「SCSS 样式值约定」）

## 代码：不写默认值兜底

```ts
// ❌ 禁止
const viewBox = matched[1].match(VIEW_BOX_RE)?.[1] ?? '0 0 1024 1024'

// ✅ 正确
const viewBox = matched[1].match(VIEW_BOX_RE)?.[1]
if (!viewBox) throw new Error('[yo-icon] svg 缺少 viewBox')
```

- 输入格式是我们自己控制的（源文件、配置、生成脚本），不需要为「万一不合法」写分支
- 可选链 `?.` 只用于确实可能为空的对象；解析失败要显式 `throw`，不要静默返回默认值
- 边界检查只保留业务上真实存在的分支（如 `props.size` 有没有传），不为「理论上可能」的情况写代码

# SCSS 样式值约定

新增任何可量化的样式值（尺寸、间距、圆角、颜色、时长等）时：

- 禁止在组件 scss 中写死魔法值，必须抽成变量
- 变量统一定义在 `styles/_theme-vars.scss`，带 `!default`；全局变量直接声明，组件级配置用组件 map（如 `$yo-btn`、`$yo-input`）
- 组件 scss 通过 `@use "./_vars" as vars` + `map.get(vars.$yo-btn, "key")` 取值，不直接散落字面量
- **不要在组件作用域里覆盖全局 CSS 变量**（如 `.voyo-btn { --radius-base: ... }`）：全局变量属于主题，组件一覆盖，主题改值就对它失效
- 组件需要自己的值时，加组件专属变量（`--yo-btn-radius` / `--yo-input-radius` / `--yo-checkbox-radius`），值取自该组件 map
- 组件圆角和全局圆角不同时属于「补充」而非「防御式兜底」：原变量满足不了就加新变量，不要一刀切全用 `--radius-base`
- 组件 map 中的键名用 kebab-case，与对应的 CSS 变量名对应

# 测试约定

- 只写最简单、最直接的行为测试，禁止过度测试
- 不检查类型（typeof、实例类型等），不检查代码结构/内部实现
- 只断言用户可见的结果：DOM 上的文本、显隐、样式 class、组件对外事件与 props
- 用例数量宁少勿多：一个组件 3~5 个核心行为用例即可
- 测试代码要短：辅助函数能省则省，单个用例能在十几行内写完就不要拆文件、不要写一堆 setup

# 截图约定

截图（SVG/HTML → PNG）统一使用浏览器 headless 无头模式，不起 HTTP 服务、不装截图依赖。

```bash
"C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe" \
  --headless=new --disable-gpu \
  --force-device-scale-factor=2 \
  --window-size=宽,高 \
  --screenshot="输出png绝对路径" \
  "file:///目标文件绝对路径"
```

- Windows 用 Edge（上式）；Chrome 换成 `C:/Program Files/Google/Chrome/Application/chrome.exe`，参数相同
- `--window-size` 读目标的 width/height 或 viewBox 尺寸；`--force-device-scale-factor=2` 出高清图
- file:// 路径盘符后用正斜杠
- 只有 viewBox 没有 width/height 的 SVG 直接截会被视口裁切：包一层 HTML 固定 `svg{width/height}` 再截，不要改交付 SVG
- 截完用 Read 打开 PNG 检查渲染结果