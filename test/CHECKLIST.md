# yo-ui 测试 package 验收清单

> 验收日期：2026-08-27
> 验证方式：`npm run dev` → http://localhost:5180 → playwright 逐页 DOM 探测

## 启动
- [x] npm install 成功
- [x] npm run dev 启动到 5180 端口
- [x] npm run build 通过类型检查（agent 已验证）

## 路由导航
- [x] 首页 Home 加载，列出全部组件链接
- [x] 左侧导航可跳转各组件页
- [x] 浏览器控制台无报错（仅 favicon 404）

## 样式
- [x] yo-ui 全局样式通过 SCSS 入口 (`@voyo/yo-ui/style.scss`) 加载
- [x] 主色 `rgb(44,105,141)`、圆角、padding 在 `<yo-btn>` 上生效
- [x] modal / snack / toast 弹层样式（`.yo-modal-bg` `.voyo-snackbar-bg` `.voyo-toast`）可见
- [x] ripple radio active 类（`.voyo-ripple-radio.__active`）触发后可见

## 组件页验收

### YoBtn ✅
- [x] 默认按钮渲染（26 个 yo-btn 实例正常显示）
- [x] color 切换（primary/secondary/success/warn/error/gentle）
- [x] type 切换（appear/outline/candy/pure）
- [x] size 切换（mini/small/now/medium/strong/large）
- [x] block 与 disabled 生效
- [x] 波纹效果（v-voyo-ripple）
- [x] slot 演示（图标、自定义节点、#default）
- [x] click 事件触发计数（点击次数：1 已观测）

### YoInput ✅
- [x] v-model 双向绑定
- [x] label / placeholder 显示
- [x] suffix slot 演示（搜索图标）
- [x] asBtn 模式切换
- [x] focus / blur 时高亮样式

### YoCheckbox ✅
- [x] 基础勾选/取消（点击触发 `.voyo-checkbox-selected`）
- [x] color 切换（6 色）
- [x] disabled 状态
- [x] slot 自定义文案
- [x] update:modelValue 事件触发

### YoDropdown ✅
- [x] 点击触发器显示内容（`.yo-dropdown-container __bottom` 已挂载到 body）
- [x] position 切换（top/bottom/left/right）
- [x] 点击外部关闭
- [x] preventContentClose
- [x] open / close 事件触发

### YoModal ✅
- [x] v-model:visible 打开/关闭（点击后 `.yo-modal-bg yo-modal-enter-active` 出现）
- [x] title 与 width 显示（width="420px"）
- [x] 关闭按钮
- [x] slot 内容渲染
- [x] width 切换（320/420/560/720）
- [ ] 默认右上角 pure 关闭按钮（yui-icon-close，无背景）点击关闭
- [ ] 默认点击遮罩背景关闭（点 modal 内部不关闭）
- [ ] :show-close="false" 隐藏关闭按钮
- [ ] :close-on-click-modal="false" 点遮罩不关闭
- [ ] 两者都禁用时仅能通过 v-model 代码关闭

### YoToast ✅
- [x] toast(msg) 命令式触发（`.voyo-toast-enter-active` 已渲染）
- [x] toastSuccess(msg) 触发成功样式
- [x] toast(html) 支持 HTML
- [x] duration 控制持续时间

### YoSnack ✅
- [x] snack(string) 默认 warn（`.voyo-snackbar-bg` 已渲染）
- [x] snack({ type, message }) 类型切换
- [x] type: info / warn / error
- [x] duration 自定义

### YoImg ✅
- [x] src 加载图片（`https://picsum.photos/id/237/600/400`）
- [x] mode 切换
- [x] noIntersection 直接加载
- [x] intersection 触发的加载行为
- [x] 错误时显示失败状态

### YoConfirm ✅
- [x] yoConfirm(params) 命令式触发（标题"基础确认"已渲染）
- [x] cb 返回 true/false
- [x] confirmType 切换按钮颜色
- [x] confirmText / cancelText 自定义
- [x] 异步 cb 等待完成

---

## 修复记录

1. **yo-ui 样式构建失败**：`scripts/build-styles.mjs` 路径错（`new-core-style/lib`）→ 修复为优先查找 `node_modules/@voyo/new-core-style/lib`。
2. **new-core-style 路径未解析**：styles/index.scss 的 `@use "../new-core-style/lib/main"` 是相对路径 → 创建 junction `new-core-style -> node_modules/@voyo/new-core-style`。
3. **dist/style.scss 缺失**：package.json exports 声明 `./style.scss` 但 build 脚本未生成 → 修复脚本同步 copy `styles/index.scss → dist/style.scss`。
4. **test/ 入口硬编码 CSS**：原 main.ts 走 `dist/yo-ui.css` + vite alias 兜底 → 改为 `@voyo/yo-ui/style.scss` 直入 SCSS 源。
5. **vite.config.ts 移除别名**：删掉 `@voyo/yo-ui/dist/yo-ui.css` 别名；改用 SCSS `loadPaths` 指向 yo-ui 的 `node_modules` 与 `styles`，让 sass 解析 `@voyo/...` 与相对 `@use`。

## 启动方式

```bash
cd test
npm install
npm run dev      # http://localhost:5180
npm run build
npm run preview
```