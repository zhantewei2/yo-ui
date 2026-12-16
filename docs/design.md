# 设计规范

## 设计思路

yo-ui 的风格关键词：**圆润、轻量、柔和、克制**。

**圆润胶囊**

按钮、输入框、下拉框统一走胶囊形（`999px`），圆角语言贯穿所有组件。卡片、弹层用大圆角（`--radius-large: 24px`），整体没有尖锐的直角。

**轻量柔和，不靠描边和阴影撑层次**

- 层次主要用**灰阶背景**（`--color-bg2` 弱底、`--color-primary-gentle` 主色浅底）和留白来表达
- 边框统一浅色（`--color-after-border: rgb(230,230,230)`），`1px solid`，不做重边框
- 阴影只留给弹层（modal / drawer / snackbar），内容区不用阴影

**中性深色为底，主色点睛**

- 默认按钮是中性深黑（dark），不是主色——主色只留给关键操作和选中态
- 淡色场景用 `candy`（淡色底）和 `gentle` 系列（主色 15% 透明浅底），避免大面积高饱和

**即时反馈**

可点元素都有涟漪（`v-voyo-ripple`），操作型组件内置 loading / 过渡动画，反馈必须轻且快。

**移动优先**

- 字号套系随视口自适应（`@media < 800px` 自动放大一号）
- 触控目标最小尺寸友好，移动端弹层全宽贴底

**主题令牌化**

样式**必须通过 scss 引入**，替换主题变量走编译期的 `@use ... with()` 配置，详见 [样式与主题](./styles.md)：

- **SCSS 变量层**（`$color-primary` 等，`!default`）——编译期用 `with()` 替换，**替换变量的正规入口**
- **CSS 变量层**（`--color-*` / `--radius-*` / `--size-*`）——由 SCSS 层生成，运行时可覆盖做快速微调

## 按钮组合

成对出现的操作按钮（如「提交 / 取消」「保存 / 返回」）：

- **主操作**用 `type="appear"`（实心），**次操作**用 `type="outline"`（描边）
- 避免两个按钮都用 `appear`——主次不分，视觉上互相打架

```vue
<yo-btn type="appear">提交</yo-btn>
<yo-btn type="outline">取消</yo-btn>
```

## 品牌按钮

需要强调品牌感的场景（门户页、活动页、登录页的主按钮），用 `linear dots`：主色渐变底（`--color-primary` → `--color-primary2`）叠加散状圆点纹理，辨识度拉满。只在页面级主按钮上用，别进业务表单。

```vue
<yo-btn linear dots size="large">立即体验</yo-btn>
```

渐变角度 / 颜色 / 圆点纹理走 `--yo-btn-linear-*` 变量，随主题一起换。

## 输入框

关键输入场景（如 Agent 对话输入框、首页搜索主入口）开 `linear-border` 流光边框：conic 渐变（primary2 → secondary → primary）绕胶囊边框 4s 旋转一圈，吸引注意力但不喧闹。

```vue
<yo-input v-model="question" linear-border size="large" placeholder="问点什么…" />
```

- 由 `linearBorder` 开关控制，**常显、与焦点状态无关**——不存在 focus 才触发的模式
- focus 态统一变为指定主题色描边（`color="primary" | "secondary"`，默认 `primary`）；开流光时 focus 会停掉流光、同样变成主题色描边，失焦恢复
- 只给页面级关键输入用，普通表单别开，否则满屏转圈

## 图标按钮

带图标的 `yo-btn`：

- 一般建议用 `type="candy"`（淡色底，图标为主的内容更轻盈）
- mini 尺寸的 btn icon 建议用 `type="pure"`（透明无底色，适合工具栏密集场景）

```vue
<!-- 常规图标按钮 -->
<yo-btn icon type="candy"><yo-icon-search01 /></yo-btn>

<!-- mini 图标按钮 -->
<yo-btn icon size="mini" type="pure"><yo-icon-close /></yo-btn>
```
