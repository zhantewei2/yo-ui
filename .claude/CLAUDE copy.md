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

# SCSS 样式值约定

新增任何可量化的样式值（尺寸、间距、圆角、颜色、时长等）时：

- 禁止在组件 scss 中写死魔法值，必须抽成变量
- 变量统一定义在 `styles/_theme-vars.scss`，带 `!default`；全局变量直接声明，组件级配置用组件 map（如 `$yo-btn`、`$yo-input`）
- 组件 scss 通过 `@use "./_vars" as vars` + `map.get(vars.$yo-btn, "key")` 取值，不直接散落字面量
- 需要隔离全局 CSS 变量时（如 `.voyo-btn` 作用域内覆盖 `--radius-base`），覆盖值也必须来自该组件 map，保证一处可调
- 组件 map 中的键名用 kebab-case，与被覆盖的 CSS 变量名对应