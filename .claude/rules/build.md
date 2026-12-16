# 构建说明

## 打包命令

```bash
npm run build     # 完整构建：icons 生成 → vite build → 样式构建
npm run dev:lib   # 库 watch 模式
npm run dev       # 演示页面 dev 服务（端口 5180）
```

`npm run build` 依次执行三步：

1. `npm run icons` — 生成图标组件表
2. `vite build` — JS 产物（`dist/yo-ui.es.js` / `dist/yo-ui.umd.cjs` + `dist/types/` 类型声明）
3. `node scripts/build-styles.mjs` — 样式产物

`prepack` 会在 `npm pack` / `npm publish` 前自动触发 `npm run build`。

## 图标生成（npm run icons）

- 源码：`src/components/yo-icon/svg/*.svg`
- 产物：`src/components/yo-icon/yo-icon.ts`（已提交进仓库，**不要手改**）
- svg 的解析（viewBox / 内部内容）由 `scripts/vite-plugin-yo-icon.mjs` 在 vite 构建时完成，不依赖本步

**新增 / 删除 svg 图标后，必须执行 `npm run icons` 重新生成 `yo-icon.ts`**，否则图标表与 svg 目录不一致（vite 构建不会报错）。

未改图标时这步是空转（内容不变则不写文件），留在 build 里无副作用。

## 注意事项

1. **不要只跑 `vite build`**：SFC 的 `<style>` 由 vite 抽成 `dist/components.css`，必须再跑 `scripts/build-styles.mjs` 把它合并进 `style.css`（顺序不能反，先 vite 后 styles）。直接用 `npm run build` 即可
2. **不要手改 `src/components/yo-icon/yo-icon.ts`**：改 svg 目录后跑 `npm run icons` 重新生成
3. **`@voyo/new-core-style` 必须在 node_modules 中**：build-styles.mjs 依赖它，缺失会直接退出（先 `npm install`）
4. **发布无需手动 build**：`prepack` 会在 `npm pack` / `npm publish` 前自动执行 `npm run build`
5. **外部依赖**：`vue` / `marked` / `posthtml-parser` 不打进产物，由使用方安装（已声明在 dependencies）
6. **类型检查单独跑**：`npm run build` 不含 `vue-tsc`，需要类型检查用 `npm run build:test`（test 模式产物为演示应用，不是库）
