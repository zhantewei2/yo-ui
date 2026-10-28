---
name: cmwebfont
description: SVG 图标创作与 icon font 构建。用于手绘 SVG 图标，或将 SVG 目录打包为 icon font（woff/woff2 + css/scss）。
---

# cmWebFont

> **需要创作/绘制 SVG 图标时**：阅读本目录下的 [assets/README.md](assets/README.md)（含绘制规范与风格示例）。
> **需要将 SVG 目录构建为 icon font 时**：继续阅读本文。

把 svg 目录构建为 icon font（`woff`/`woff2` + 对应 css/scss），通过 `<i class="<fontClassName> <fontClassName>-<svg文件名>">` 引用。

## 命令

需要先安装"@ztwx/webfont"依赖。
```bash
npx cmWebFont g                      # 读取当前目录 .cm-webfontrc 构建
npx cmWebFont g -i icons -o dist     # 参数覆盖 svg 源目录与输出目录
npx cmWebFont g -f custom.conf       # 指定配置文件
```

优先级：CLI 参数 > 当前目录 `.cm-webfontrc` > 内置默认值（两者都没有时会自动生成默认 `.cm-webfontrc`）。

## 配置（.cm-webfontrc）

```json
{
  "outputDir": "cm-webfont/dist",   // 字体 + css 输出目录
  "imgDir": "cm-webfont/resources", // svg 源目录（递归扫描）
  "fontName": "cmNzx",              // 字体名 / css、scss 文件名
  "fontClassName": "fa",            // class 前缀
  "formats": ["woff", "woff2"],
  "base64": false                   // true 时只产 woff 并内联为 base64 css（微信小程序等不支持 woff 文件的场景）
}
```

## 使用要点

1. 执行前先确认 svg 源目录存在且有 `.svg` 文件；没有配置时按用户提供的目录用 `-i` / `-o` 传参，不要盲目生成默认配置。
2. 构建成功标志：输出 `webfont generated -> <outputDir>`，且 outputDir 下生成 `<fontName>.css`、`<fontName>.scss` 和各格式字体文件。
3. 引用方式（三选一）：
   - 页面直接引入 `<fontName>.css`，再用 `<i class="fa fa-home">`（前缀以 fontClassName 为准，图标名为 svg 文件名去后缀）；
   - Vite/webpack 等打包项目中 `import '<outputDir>/<fontName>.css'`（在入口 js/ts 中引入一次即可），使用方式相同；
   - SCSS 项目引用 `<fontName>.scss`（内容与 css 一致，字体 url 由 `$webFont_assets_prefix` 拼接，默认 `"./"`），可用 `@use '<outputDir>/<fontName>.scss' with ($webFont_assets_prefix: '/assets/fonts/')` 或在 `@import` 前赋值该变量来指定字体资源前缀，交给打包工具解析。
4. `.cm-webfontrc` 放在**前端项目的项目根目录**（即执行命令的 cwd），构建时在项目根目录下执行 `npx cmWebFont g`。
5. 空 svg 目录不会报错（静默跳过），若产物缺失先检查 imgDir 是否指向正确。
