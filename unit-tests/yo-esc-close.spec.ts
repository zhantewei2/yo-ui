import { describe, it, expect, vi } from 'vitest'
import { mount } from '@vue/test-utils'
import { nextTick } from 'vue'
import Modal from '../src/components/modal.vue'
import Drawer from '../src/components/new/drawer.vue'

const settle = async () => {
  await nextTick()
  await new Promise<void>((r) => setTimeout(r, 0))
  await nextTick()
}
const pressEsc = () => {
  window.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }))
}

describe('yo-modal / yo-drawer ESC 关闭（overlayStack 总控）', () => {
  it('modal 默认开启：ESC 触发 update:visible(false)', async () => {
    const onUpdate = vi.fn()
    const w = mount(Modal, {
      attachTo: document.body,
      props: { visible: true, 'onUpdate:visible': onUpdate },
    })
    await settle()

    pressEsc()
    await settle()
    expect(onUpdate).toHaveBeenCalledWith(false)
    w.unmount()
  })

  it('modal closeOnEsc=false：ESC 不触发关闭', async () => {
    const onUpdate = vi.fn()
    const w = mount(Modal, {
      attachTo: document.body,
      props: { visible: true, closeOnEsc: false, 'onUpdate:visible': onUpdate },
    })
    await settle()

    pressEsc()
    await settle()
    expect(onUpdate).not.toHaveBeenCalled()
    w.unmount()
  })

  it('drawer 默认开启：ESC 触发 update:visible(false)', async () => {
    const onUpdate = vi.fn()
    const w = mount(Drawer, {
      attachTo: document.body,
      props: { visible: true, 'onUpdate:visible': onUpdate },
    })
    await settle()

    pressEsc()
    await settle()
    expect(onUpdate).toHaveBeenCalledWith(false)
    w.unmount()
  })

  it('drawer closeOnEsc=false：ESC 不触发关闭', async () => {
    const onUpdate = vi.fn()
    const w = mount(Drawer, {
      attachTo: document.body,
      props: { visible: true, closeOnEsc: false, 'onUpdate:visible': onUpdate },
    })
    await settle()

    pressEsc()
    await settle()
    expect(onUpdate).not.toHaveBeenCalled()
    w.unmount()
  })

  it('LIFO：drawer 先开、modal 后开，ESC 先关 modal 再关 drawer', async () => {
    const onDrawerUpdate = vi.fn((v: boolean) => void wd.setProps({ visible: v }))
    const onModalUpdate = vi.fn((v: boolean) => void wm.setProps({ visible: v }))
    const wd = mount(Drawer, {
      attachTo: document.body,
      props: { visible: true, 'onUpdate:visible': onDrawerUpdate },
    })
    await settle()
    const wm = mount(Modal, {
      attachTo: document.body,
      props: { visible: true, 'onUpdate:visible': onModalUpdate },
    })
    await settle()

    pressEsc()
    await settle()
    expect(onModalUpdate).toHaveBeenCalledWith(false)
    expect(onDrawerUpdate).not.toHaveBeenCalled()

    pressEsc()
    await settle()
    expect(onDrawerUpdate).toHaveBeenCalledWith(false)
    wd.unmount()
    wm.unmount()
  })
})
