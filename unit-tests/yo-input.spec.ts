import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import Input from '../src/components/input.vue'

describe('yo-input', () => {
  it('size 映射为尺寸类', () => {
    const w = mount(Input, { props: { modelValue: '', size: 'large' } })
    expect(w.find('.yo-input-appear').classes()).toContain('__size-large')
    w.unmount()
    const w2 = mount(Input, { props: { modelValue: '' } })
    expect(w2.find('.yo-input-appear').classes().some((c) => c.startsWith('__size-'))).toBe(false)
    w2.unmount()
  })

  it('clear 点击清空并触发 update', async () => {
    const w = mount(Input, {
      props: { modelValue: 'abc', clear: true, 'onUpdate:modelValue': (v: string) => void w.setProps({ modelValue: v }) },
    })
    await w.find('[data-test="input-clear-button"]').trigger('click')
    expect(w.props('modelValue')).toBe('')
    w.unmount()
  })

  it('默认 type 为 "text"', () => {
    const w = mount(Input, { props: { modelValue: '' } })
    expect(w.find('[data-test="input-native"]').attributes('type')).toBe('text')
    w.unmount()
  })

  it('传入 type 后 DOM type 属性生效', () => {
    const w = mount(Input, { props: { modelValue: '', type: 'number' } })
    expect(w.find('[data-test="input-native"]').attributes('type')).toBe('number')
    w.unmount()
    const w2 = mount(Input, { props: { modelValue: '', type: 'password' } })
    expect(w2.find('[data-test="input-native"]').attributes('type')).toBe('password')
    w2.unmount()
  })

  it('asBtn 模式下不渲染原生 input', () => {
    const w = mount(Input, { props: { modelValue: 'abc', asBtn: true, type: 'number' } })
    expect(w.find('input').exists()).toBe(false)
    expect(w.find('[data-test="input-native"]').exists()).toBe(false)
    w.unmount()
  })

  it('传入 prefix / suffix 插槽时渲染对应内容', () => {
    const w = mount(Input, {
      props: { modelValue: '' },
      slots: { prefix: '前', suffix: '后' },
    })
    expect(w.find('._input-prefix').text()).toBe('前')
    expect(w.find('._input-suffix').text()).toBe('后')
    w.unmount()
    const empty = mount(Input, { props: { modelValue: '' } })
    expect(empty.find('._input-prefix').exists()).toBe(false)
    empty.unmount()
  })
})
