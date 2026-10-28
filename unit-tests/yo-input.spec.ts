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
})
