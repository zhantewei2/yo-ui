import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import { h, nextTick } from 'vue'
import Select from '../src/components/select.vue'
import Option from '../src/components/option.vue'

const settle = async () => {
  await nextTick()
  await new Promise<void>((r) => setTimeout(r, 0))
  await nextTick()
}
const items = () => Array.from(document.querySelectorAll<HTMLElement>('.yo-option'))
const dropdown = () => document.querySelector<HTMLElement>('.yo-select-dropdown')!

describe('yo-select', () => {
  it('未展开时根据初始 modelValue 回显对应 label', async () => {
    const w = mount(Select, {
      props: { modelValue: '0', placeholder: '请选择' },
      slots: {
        default: () => [
          h(Option, { value: '0', label: '选项零' }),
          h(Option, { value: '1', label: '选项一' }),
        ],
      },
    })
    await settle()
    expect(w.find('.yo-input-appear').text()).toContain('选项零')
    expect(dropdown().style.display).toBe('none')
    w.unmount()
  })

  it('点击外部关闭', async () => {
    const w = mount(Select, {
      attachTo: document.body,
      slots: { default: () => [h(Option, { value: '1', label: 'A' })] },
    })
    const el = dropdown()
    const box = w.find('.yo-select-box').element as HTMLElement
    Object.defineProperty(box, 'offsetWidth', { value: 200 })
    Object.defineProperties(el, { offsetWidth: { value: 200 }, offsetHeight: { value: 100 } })
    Object.defineProperties(document.documentElement, {
      clientWidth: { value: 1024, configurable: true },
      clientHeight: { value: 768, configurable: true },
    })
    box.getBoundingClientRect = () => ({ top: 100, bottom: 140, left: 60, width: 200 } as DOMRect)
    expect(document.body.contains(el)).toBe(true)
    expect(w.element.contains(el)).toBe(false)
    expect(el.style.display).toBe('none')
    await w.find('.yo-input-appear').trigger('click')
    await settle()
    expect(el.style.display).not.toBe('none')
    expect(el.style.width).toBe('200px')
    expect(el.style.left).toBe('60px')
    expect(el.style.top).toBe('140px')
    document.documentElement.dispatchEvent(new MouseEvent('click', { bubbles: true }))
    await settle()
    expect(el.style.display).toBe('none')
    w.unmount()
  })

  it('选中回显，disabled 点击无效', async () => {
    const w = mount(Select, {
      attachTo: document.body,
      props: {
        placeholder: '请选择',
        'onUpdate:modelValue': (v: string) => void w.setProps({ modelValue: v }),
      },
      slots: {
        default: () => [
          h(Option, { value: '1', label: '选项一' }),
          h(Option, { value: '2', label: '选项二', disabled: true }),
        ],
      },
    })
    await w.find('.yo-input-appear').trigger('click')
    await settle()
    items()[1].click()
    await settle()
    // disabled 不可选：触发器回显仍为 placeholder（弹层保持展开，只看触发器）
    expect(w.find('.yo-input-appear').text()).toContain('请选择')
    expect(w.find('.yo-input-appear').text()).not.toContain('选项二')
    items()[0].click()
    await settle()
    expect(w.find('.yo-input-appear').text()).toContain('选项一')
    expect(dropdown().style.display).toBe('none')
    w.unmount()
  })

  it('size 映射为尺寸类', () => {
    const w = mount(Select, { props: { size: 'mini' } })
    expect(w.find('.yo-input-appear').classes()).toContain('__size-mini')
    w.unmount()
    const w2 = mount(Select)
    expect(w2.find('.yo-input-appear').classes()).not.toContain('__size-mini')
    w2.unmount()
  })

  it('size 同步到下拉框', async () => {
    const w = mount(Select, {
      props: { size: 'mini' },
      slots: { default: () => [h(Option, { value: '1', label: 'A' })] },
    })
    await w.find('.yo-input-appear').trigger('click')
    await settle()
    expect(dropdown().classList.contains('__size-mini')).toBe(true)
    w.unmount()
  })

  it('选中项高亮', async () => {
    const w = mount(Select, {
      attachTo: document.body,
      props: { modelValue: '2' },
      slots: {
        default: () => [
          h(Option, { value: '1', label: '一' }),
          h(Option, { value: '2', label: '二' }),
          h(Option, { value: '3', label: '三' }),
        ],
      },
    })
    await w.find('.yo-input-appear').trigger('click')
    await settle()
    expect(items().map((i) => i.classList.contains('__selected'))).toEqual([false, true, false])
    w.unmount()
  })
})
