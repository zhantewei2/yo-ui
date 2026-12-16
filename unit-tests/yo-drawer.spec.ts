import { describe, it, expect, vi } from 'vitest'
import { mount } from '@vue/test-utils'
import { nextTick } from 'vue'
import Drawer from '../src/components/new/drawer.vue'

const settle = async () => {
  await nextTick()
  await new Promise<void>((r) => requestAnimationFrame(() => r()))
  await new Promise<void>((r) => setTimeout(r, 0))
  await nextTick()
}
const panel = () => document.querySelector<HTMLElement>('.yo-drawer')
const mask = () => document.querySelector<HTMLElement>('[data-test="drawer-mask"]')

describe('yo-drawer', () => {
  it('visible 驱动显隐，结构完整', async () => {
    const w = mount(Drawer, { attachTo: document.body, props: { visible: false } })
    await settle()
    expect(panel()).toBeNull()

    await w.setProps({ visible: true })
    await settle()
    const m = mask()
    const p = panel()
    expect(m).not.toBeNull()
    expect(p).not.toBeNull()
    expect(m!.contains(p!)).toBe(true)
    expect(p!.querySelector('.yo-drawer-header')).not.toBeNull()
    expect(p!.querySelector('.yo-drawer-body')).not.toBeNull()
    expect(document.querySelector('[data-test="drawer-body"]')!.classList.contains('yo-drawer-body')).toBe(true)

    await w.setProps({ visible: false })
    await settle()
    expect(panel()).toBeNull()
    w.unmount()
  })

  it('遮罩点击关闭、面板点击不关闭、关闭按钮关闭', async () => {
    const onUpdate = vi.fn((v: boolean) => void w.setProps({ visible: v }))
    const w = mount(Drawer, {
      attachTo: document.body,
      props: { visible: true, 'onUpdate:visible': onUpdate },
    })
    await settle()

    panel()!.click()
    await settle()
    expect(panel()).not.toBeNull()
    expect(onUpdate).not.toHaveBeenCalled()

    mask()!.click()
    await settle()
    expect(onUpdate).toHaveBeenCalledWith(false)
    expect(panel()).toBeNull()
    w.unmount()

    const onUpdate2 = vi.fn((v: boolean) => void w2.setProps({ visible: v }))
    const w2 = mount(Drawer, {
      attachTo: document.body,
      props: { visible: true, 'onUpdate:visible': onUpdate2 },
    })
    await settle()
    document.querySelector<HTMLElement>('[data-test="drawer-close-button"]')!.click()
    await settle()
    expect(onUpdate2).toHaveBeenCalledWith(false)
    expect(panel()).toBeNull()
    w2.unmount()
  })

  it('closeOnClickModal=false 不关闭，showClose=false 不渲染关闭按钮', async () => {
    const onUpdate = vi.fn()
    const w = mount(Drawer, {
      attachTo: document.body,
      props: { visible: true, closeOnClickModal: false, 'onUpdate:visible': onUpdate },
    })
    await settle()
    mask()!.click()
    await settle()
    expect(onUpdate).not.toHaveBeenCalled()
    expect(panel()).not.toBeNull()
    w.unmount()

    const w2 = mount(Drawer, { attachTo: document.body, props: { visible: true, showClose: false } })
    await settle()
    expect(document.querySelector('[data-test="drawer-close-button"]')).toBeNull()
    expect(document.querySelector('.yo-drawer-header')).not.toBeNull()
    w2.unmount()
  })

  it('placement 映射方向修饰类，size 按方向作用于宽/高', async () => {
    for (const p of ['right', 'left', 'top', 'bottom'] as const) {
      const w = mount(Drawer, { attachTo: document.body, props: { visible: true, placement: p } })
      await settle()
      expect(panel()!.classList.contains(`__placement-${p}`)).toBe(true)
      w.unmount()
      await settle()
      expect(panel()).toBeNull()
    }

    const wd = mount(Drawer, { attachTo: document.body, props: { visible: true } })
    await settle()
    expect(panel()!.classList.contains('__placement-right')).toBe(true)
    wd.unmount()
    await settle()

    const wr = mount(Drawer, { attachTo: document.body, props: { visible: true, placement: 'right', size: '420px' } })
    await settle()
    expect(panel()!.style.width).toBe('420px')
    wr.unmount()
    await settle()

    const wb = mount(Drawer, { attachTo: document.body, props: { visible: true, placement: 'bottom', size: '50%' } })
    await settle()
    expect(panel()!.style.height).toBe('50%')
    wb.unmount()
  })

  it('default / title / footer 三个插槽的渲染规则', async () => {
    const w = mount(Drawer, {
      attachTo: document.body,
      props: { visible: true, title: '属性标题' },
      slots: { default: '表单内容', title: '插槽标题', footer: '底部按钮' },
    })
    await settle()
    expect(document.querySelector('[data-test="drawer-body"]')!.textContent).toContain('表单内容')
    const header = document.querySelector('.yo-drawer-header')!
    expect(header.textContent).toContain('插槽标题')
    expect(header.textContent).not.toContain('属性标题')
    const footer = document.querySelector<HTMLElement>('[data-test="drawer-footer"]')!
    expect(footer.textContent).toContain('底部按钮')
    expect(panel()!.contains(footer)).toBe(true)
    const bodyEl = document.querySelector('.yo-drawer-body')!
    expect(bodyEl.compareDocumentPosition(footer) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy()
    w.unmount()

    const w2 = mount(Drawer, {
      attachTo: document.body,
      props: { visible: true },
      slots: { default: '主体' },
    })
    await settle()
    expect(document.querySelector('[data-test="drawer-footer"]')).toBeNull()
    expect(document.querySelector('.yo-drawer-body')).not.toBeNull()
    w2.unmount()
  })
})
