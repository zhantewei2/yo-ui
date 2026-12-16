# yo-icon 组件化重构（svg 资源 + 批量生成函数式组件）

## 功能范围

把 yo-icon 从「每个图标一个 .vue SFC」改为「svg 资源目录 + 批量生成的函数式组件」，新增图标只需往目录丢 svg 文件并跑一次生成命令。

### 目录结构

```
src/components/yo-icon/
  svg/                 # 唯一手写入口：iconfont 导出的 svg 直接丢进来
    arrow-down.svg  car.svg  check.svg  close.svg  home.svg
  icon-props.ts        # 手写：IconSize / IconProps / 共享 props 声明 / 尺寸类
  create-icon.ts       # 手写：createIcon(name, raw) → FunctionalComponent
  yo-icon.ts           # 生成：批量 import svg + 批量导出组件
  index.ts             # 手写：对外出口
scripts/build-icons.mjs  # 生成脚本（npm run icons）
```

### props 继承

props 只在 `icon-props.ts` 定义一次，所有图标共用；生成脚本不为任何图标单独写 props。

```ts
// icon-props.ts
export type IconSize = 'mini' | 'small' | 'now' | 'medium' | 'strong' | 'large'
export interface IconProps { size?: IconSize }
export const iconProps = { size: { type: String as PropType<IconSize>, default: undefined } }
export const iconSizeClass = (size?: IconSize) => (size ? `__size-${size}` : '')
```

```ts
// create-icon.ts
export const createIcon = <P extends IconProps>(
  name: string,
  raw: string,
  extraProps?: ComponentObjectPropsOptions<P>,   // 可选，绝大多数图标不传
): FunctionalComponent<P> => { /* 合并共享 props 与 extraProps 后渲染 svg */ }
```

函数式组件没有 SFC 的 `extends`，「继承」= 共享 props 声明 + 工厂闭包。

### 生成脚本 scripts/build-icons.mjs

1. 扫描 `src/components/yo-icon/svg/*.svg`
2. 规范化：去掉 `<?xml?>`、`<!DOCTYPE>`、编辑器残留属性（class / t / p-id / version / xmlns:xlink）、根节点 width/height、子节点写死的颜色 fill（保留 `fill="none"` 等语义值），只保留 viewBox 与 xmlns
3. 规范化结果写回 svg 文件（幂等，重复执行不产生 diff）
4. 生成 `src/components/yo-icon/yo-icon.ts`：

```ts
// 本文件由 scripts/build-icons.mjs 生成，请勿手动修改
import { createIcon } from './create-icon'
import arrowDownSvg from './svg/arrow-down.svg?raw'
export const YoIconArrowDown = /* @__PURE__ */ createIcon('arrow-down', arrowDownSvg)
export const yoIcons = { 'arrow-down': YoIconArrowDown, ... }
```

### 组件库内部调整

- 删除五个图标 .vue 与 `use-icon-size.ts`
- `src/components/yo-icon/index.ts` → `export * from './yo-icon'` + `export type { IconSize } from './icon-props'`
- `src/index.ts` 保持 `export * from './components/yo-icon'`
- 内部使用方（checkbox / input / modal / select / new-tag / new-drawer）改为从 `./yo-icon` 具名导入
- `package.json` 增加 `"icons": "node scripts/build-icons.mjs"`，`build` 前置执行
- `unit-tests/yo-icon.spec.ts` 改从新入口导入
- `docs/components/yo-icon.md` 更新新增图标流程
- `test/src/pages/YoIconPage.vue` 改用 `yoIcons` map 渲染全部图标

### 对外行为保持不变

组件名 `YoIconArrowDown / YoIconCar / YoIconCheck / YoIconClose / YoIconHome`；prop 仅 `size`；根节点 `class="yo-icon yo-icon-{name}"`，传 size 追加 `__size-{size}`；`viewBox="0 0 1024 1024"`；path 无 fill；svg 无 width/height；`aria-hidden="true"`；class / style / 事件等属性照旧透传根节点。

### tree-shaking

- `/* @__PURE__ */` 注解使未引用的图标连同其 svg 字符串一起摇掉
- `package.json` 已有 `sideEffects: ["*.scss", "*.css"]`，JS 模块无副作用
- 每个 svg 字符串只被自己那个组件引用
- 验收：只 import 单个图标的构建产物中不含其它图标 path

## 功能边界（不做）

- 不改 `styles/component/icon.scss`、`styles/_theme-vars.scss`、`styles/_css-vars.scss` 的尺寸与颜色体系
- 不动 legacy 字体图标：`styles/icons/yui-icon.*`、`styles/icons/svg/`、`.cm-webfontrc` 全部保持原样
- 不新增 npm 依赖（不用 unplugin-icons / vite-plugin-svg-icons）
- 不改 yo-icon 之外组件的行为与对外 API
- 不做 SSR 专用分支（innerHTML 在 Vue SSR 下同样可用）
- `yoIcons` 全量 map 只用于动态场景，消费方按需导入单个组件仍可摇树
