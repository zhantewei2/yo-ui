# yo-modal / yo-drawer ESC 关闭 — 单元测试文档

日期：2026-11-17
实现顺序说明：按依赖顺序，先实现「ESC 总控管理器（overlayStack）」，再实现「yo-modal 集成」与「yo-drawer 集成」（两者依赖管理器，相互独立）。用例聚焦核心 ESC 功能，共 5 个。

## 大功能1：ESC 总控管理器（overlayStack）
依赖: 无

- [x] LIFO 顺序：drawer 先打开、modal 后打开，第一次 ESC 只关闭 modal（drawer 仍打开），第二次 ESC 关闭 drawer
  - 测试目标：栈式总控按后弹出先关闭调度
  - 操作步骤：挂载 visible=true 的 drawer，再挂载 visible=true 的 modal；向 window 派发 keydown(Escape)；断言 modal 触发 update:visible(false) 且 drawer 未触发；再次派发 keydown(Escape)；断言 drawer 触发 update:visible(false)
  - 预期结果：modal 先关、drawer 后关

## 大功能2：yo-modal 集成 ESC 关闭
依赖: 依赖大功能1

- [x] 默认开启：visible=true 后派发 ESC，触发 update:visible(false)
  - 测试目标：closeOnEsc 默认 true 时 ESC 可关闭 modal
  - 操作步骤：挂载 visible=true 的 modal（监听 update:visible）；派发 keydown(Escape)
  - 预期结果：update:visible 被调用且参数为 false
- [ ] 显式禁用：closeOnEsc=false 时派发 ESC 不触发关闭
  - 测试目标：prop 可禁止 ESC 关闭
  - 操作步骤：挂载 visible=true、closeOnEsc=false 的 modal；派发 keydown(Escape)
  - 预期结果：update:visible 未被调用

## 大功能3：yo-drawer 集成 ESC 关闭
依赖: 依赖大功能1

- [x] 默认开启：visible=true 后派发 ESC，触发 update:visible(false)
  - 测试目标：closeOnEsc 默认 true 时 ESC 可关闭 drawer
  - 操作步骤：挂载 visible=true 的 drawer（监听 update:visible）；派发 keydown(Escape)
  - 预期结果：update:visible 被调用且参数为 false
- [x] 显式禁用：closeOnEsc=false 时派发 ESC 不触发关闭
  - 测试目标：prop 可禁止 ESC 关闭
  - 操作步骤：挂载 visible=true、closeOnEsc=false 的 drawer；派发 keydown(Escape)
  - 预期结果：update:visible 未被调用
