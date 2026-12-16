// overlay 组件（yo-modal / yo-drawer 等）的 ESC 关闭总控。
// 所有打开的 overlay 注册进栈，统一监听 window keydown，按 LIFO（后打开的先关闭）逐层关闭。
export interface OverlayItem {
  close: () => void
}

const stack: OverlayItem[] = []

const onKeydown = (e: KeyboardEvent) => {
  if (e.key !== 'Escape') return
  stack[stack.length - 1].close()
}

export const overlayStack = {
  push(item: OverlayItem): void {
    if (stack.length === 0) window.addEventListener('keydown', onKeydown)
    stack.push(item)
  },
  // 必须按入栈时的同一引用出栈；找不到说明组件生命周期与栈状态不一致，直接抛错暴露
  pop(item: OverlayItem): void {
    const i = stack.indexOf(item)
    if (i === -1) throw new Error('[yo-ui] overlayStack.pop: item not found in stack')
    stack.splice(i, 1)
    if (stack.length === 0) window.removeEventListener('keydown', onKeydown)
  },
  size(): number {
    return stack.length
  },
}
