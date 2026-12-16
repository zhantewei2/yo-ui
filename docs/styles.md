# 样式与主题

yo-ui 的样式分两层：

- **CSS 变量层**（`:root` 上的 `--color-*` / `--radius-*` / `--size-*`）—— 运行时可覆盖，改完立即生效
- **SCSS 变量层**（`$color-primary` / `$radius-base` 等）—— 编译期常量，会被编译进 CSS 变量层，**替换样式变量的正规入口**

> **样式必须通过 scss 引入**，而不是预编译 css——只有走 scss，才能在编译期用 `with()` 替换主题变量（见下文「覆盖 SCSS 变量」）。预编译 css 只作为没有 sass 工具链时的兜底，此时只能运行时用 CSS 变量覆盖。

## 引入样式

三选一，**只需要引入一处**。

### 方式一：SCSS 源码（推荐）

```ts
// main.ts
import './styles/yo-ui.scss'
```

```scss
// styles/yo-ui.scss
@use '@voyo/yo-ui/style.scss';
```

- 需要在编译期覆盖 SCSS 变量（见「覆盖 SCSS 变量」）时选这个

### 方式二：预编译 CSS（无 sass 工具链时的兜底）

```ts
// main.ts
import '@voyo/yo-ui/style.css'
```

- 不需要 sass 编译器，零配置
- 主题只能用「覆盖 CSS 变量」的方式在运行时调整

### 方式三：只取主题变量

只要 SCSS 变量表（做二次编译时用）：

```scss
@use '@voyo/yo-ui/theme-vars.scss' as *;
```

## 覆盖 CSS 变量（运行时）

在自己的样式文件里改 `:root` 上的变量即可，**放在引入 yo-ui 样式之后**（同权重下后写的生效）：

```css
/* styles/yo-ui-theme.css */
:root {
  --color-primary: #ff6b35;      /* 主色 */
  --color-primary-light: #fff1ea; /* 主色浅色底 */
  --radius-base: 8px;            /* 基础圆角 */
  --yo-icon-color: #ff6b35;      /* 图标颜色 */
}
```

### 关键变量速查

| 分组 | 变量 | 默认值 | 说明 |
|---|---|---|---|
| 主题色 | `--color-primary` | `#2C698D` | 主色（按钮、选中态） |
| | `--color-primary2` | `#35aadc` | 辅助主色 |
| | `--color-secondary` | `#cf0843` | 次色 |
| | `--color-success` / `--color-warn` / `--color-error` | `#07c160` / `#ff976a` / `#ee0a24` | 语义色 |
| | `--color-primary-gentle` | 主色 15% 透明 | 主色浅底 |
| | `--color-primary-font` | `white` | 主色上的文字色 |
| 文字 | `--color-font-base` | 继承 | 正文色 |
| | `--color-font-title` / `--color-font-content` / `--color-font-des` | 继承 | 标题 / 正文 / 辅助说明 |
| | `--color-font-brand` | 继承 | 品牌色文字 |
| 背景 | `--color-bg` | `white` | 卡片、弹层底色 |
| | `--color-bg2` / `--color-bg3` / `--color-bg4` / `--color-bg8` | 灰阶 | 页面底 / 弱底 / 半透明 / 输入框底 |
| 边框 | `--color-after-border` | `rgb(230,230,230)` | **组件默认边框色** |
| | `--color-after-border2` | - | 次级边框 |
| 圆角 | `--radius-base` | `10px` | 基础圆角 |
| | `--radius-medium` / `--radius-large` | `15px` / `24px` | 中 / 大圆角 |
| 字号 | `--size-font` / `--size-font-content` | `16px` / `15px` | 全局 / 正文 |
| | `--size-mini` … `--size-large` | `12px`…`1.5rem` | 尺寸套系（mini/small/now/medium/strong/large） |
| 图标 | `--yo-icon-color` | `currentColor` | SVG 图标颜色 |
| 其他 | `--shadow-color` / `--shadow-color-tabbar` | 阴影色 | 弹层阴影 |

全部变量见 `styles/_css-vars.scss`。

### 组件自己的圆角变量

圆角不够用时，组件用**自己的**变量，不覆盖全局 `--radius-*`：

| 变量 | 默认值 | 适用 |
|---|---|---|
| `--yo-btn-radius` | `999px` | 按钮（胶囊形） |
| `--yo-btn-radius-large` | `999px` | 圆形按钮 |
| `--yo-input-radius` | `999px` | 输入框 / 下拉框（胶囊形） |
| `--yo-checkbox-radius` | `2px` | 复选框 |

```css
/* 单独改按钮圆角 */
.voyo-btn {
  --yo-btn-radius: 12px;
}
```

## 覆盖 SCSS 变量（编译期，推荐）

**替换样式变量的正规做法**：主题变量全部是 `!default`，用 `with()` 配置 theme-vars 模块即可。Sass 的模块只会被加载一次，所以必须**先用 `with()` 配置 theme-vars，再引入 style 入口**，顺序不能反：

```scss
/* 消费方 styles/yo-ui.scss */
@use '@voyo/yo-ui/theme-vars.scss' with (
  $color-primary: #ff6b35,
  $radius-base: 8px,
  $size-font-content: 16px,
);
@use '@voyo/yo-ui/style.scss';
```

然后在入口引入这份编译结果：

```ts
import './styles/yo-ui.scss'
```

可覆盖的 SCSS 变量见 `styles/_theme-vars.scss`，常用的有：

| 变量 | 默认值 | 说明 |
|---|---|---|
| `$color-primary` / `$color-primary2` / `$color-secondary` | `#2C698D` / `#35aadc` / `#cf0843` | 主题色 |
| `$color-error` / `$color-bg` / `$color-bg2` | `#ee0a24` / `white` / `rgb(245,245,245)` | 语义色与背景 |
| `$radius-base` / `$radius-medium` / `$radius-large` | `10px` / `15px` / `24px` | 圆角 |
| `$yo-brand` | `zhipu` | 品牌预设（`svw` / `zhipu`） |

> 组件级的 SCSS map（`$yo-btn`、`$yo-input`、`$yo-drawer`、`$yo-icon` 等）是库内部的编译期配置点，**消费方无法通过 `with()` 局部覆盖**（整张 map 会被替换）。需要调整组件外观时，请优先用上面的 CSS 变量方式。

## 图标

yo-ui 提供两套图标：

**SVG 图标组件（推荐）** —— 每个图标一个组件，按需 import，未用到的会被 tree-shake：

```ts
import { YoIconClose, YoIconCheck } from '@voyo/yo-ui'

app.component('yo-icon-close', YoIconClose)
```

```html
<yo-icon-close size="large" />
```

颜色走 `--yo-icon-color`，尺寸走 `size`（mini/small/now/medium/strong/large）。详见 [YoIcon 图标](./components/yo-icon.md)。

## 常见问题

**样式不生效？** 确认引入了 `@voyo/yo-ui/style.scss`（或兜底 `style.css`），且自己的 CSS 写在它之后。

**覆盖的变量没效果？** 检查是不是被组件自己的变量覆盖了（如按钮用 `--yo-btn-radius`、输入框用 `--yo-input-radius`），改成针对组件选择器覆盖。

**按钮/输入框圆角改不动？** 这两个组件有自己的圆角变量，用 `.voyo-btn { --yo-btn-radius: 12px }`、`.yo-input { --yo-input-radius: 12px }` 覆盖；改全局 `--radius-base` 不影响它们。

**图标颜色不跟着主题变？** 图标默认 `currentColor`（跟随文字色）。要独立配色就设 `--yo-icon-color`。
