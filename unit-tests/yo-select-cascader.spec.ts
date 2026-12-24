import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import { nextTick } from 'vue'
import SelectCascader from '../src/components/selectCascader.vue'

const settle = async () => {
  await nextTick()
  await new Promise<void>((r) => setTimeout(r, 0))
  await nextTick()
}
const dropdown = () => document.querySelector<HTMLElement>('[data-test="dropdown"]')!
const columns = () => document.querySelectorAll('[data-test="column"]')
const colItems = (i: number) =>
  Array.from(document.querySelectorAll('[data-test="column"]')[i].querySelectorAll<HTMLElement>('[data-test="cascader-item"]'))
const filterItemEls = () => Array.from(document.querySelectorAll<HTMLElement>('[data-test="filter-item"]'))

describe('yo-select-cascader', () => {
  it('基础契约-回显优先级与空值占位', async () => {
    const options = [
      { value: 'p1', label: '浙江省', children: [{ value: 'c1', label: '杭州市' }] },
      { value: 'p2', label: '北京市' },
    ]
    const w = mount(SelectCascader, {
      attachTo: document.body,
      props: { modelValue: ['p1', 'c1'], options, placeholder: '请选择地区', label: '所在地区' },
    })
    await settle()
    expect(w.classes()).toContain('yo-select-cascader')
    expect(w.classes()).toContain('yo-input-wrapper')
    expect(w.find('._label').text()).toBe('所在地区')
    expect(w.find('span._input').exists()).toBe(true)
    expect(w.find('.yo-input-appear').text()).toContain('浙江省 / 杭州市')
    expect(dropdown().style.display).toBe('none')
    expect(w.find('[data-test="filter-input"]').exists()).toBe(false)

    await w.setProps({ modelValue: [] })
    expect(w.find('span._input').classes()).toContain('__placeholder')
    expect(w.find('.yo-input-appear').text()).toContain('请选择地区')

    await w.setProps({ modelValue: ['not-in-tree', 'leaf-x'] })
    expect(w.find('.yo-input-appear').text()).toContain('not-in-tree / leaf-x')

    await w.setProps({ modelValue: ['p1', 'c1'], separator: ' > ' })
    expect(w.find('.yo-input-appear').text()).toContain('浙江省 > 杭州市')

    await w.setProps({ showAllLevels: false, separator: ' / ' })
    expect(w.find('span._input').text()).toBe('杭州市')
    await w.setProps({ filterable: true })
    expect((w.find('[data-test="filter-input"]').element as HTMLInputElement).value).toBe('杭州市')
    w.unmount()
  })

  it('基础契约-清空禁用与size尺寸类', async () => {
    const options = [{ value: 'p1', label: '浙江', children: [{ value: 'c1', label: '杭州' }] }]
    const w = mount(SelectCascader, {
      attachTo: document.body,
      props: { modelValue: ['p1'], options, placeholder: '请选择' },
    })
    await settle()
    expect(w.find('[data-test="clear"]').exists()).toBe(false)

    await w.find('.yo-select-cascader-box').trigger('mouseenter')
    expect(w.find('[data-test="clear"]').exists()).toBe(true)
    await w.find('[data-test="clear"]').trigger('click')
    await settle()
    let emitted = w.emitted('update:modelValue')!
    expect(emitted[emitted.length - 1][0]).toEqual([])
    expect(w.emitted('open')).toBeUndefined()
    expect(w.emitted('close')).toBeUndefined()
    expect(dropdown().style.display).toBe('none')

    await w.setProps({ modelValue: [] })
    expect(w.find('.yo-input-appear').text()).toContain('请选择')
    await w.find('.yo-select-cascader-box').trigger('mouseleave')
    expect(w.find('[data-test="clear"]').exists()).toBe(false)

    await w.setProps({ clear: false, modelValue: ['p1'] })
    await w.find('.yo-select-cascader-box').trigger('mouseenter')
    expect(w.find('[data-test="clear"]').exists()).toBe(false)
    await w.find('.yo-select-cascader-box').trigger('mouseleave')
    await w.setProps({ clear: true, size: 'mini' })
    expect(w.find('.yo-input-appear').classes()).toContain('__size-mini')
    expect(dropdown().classList.contains('__size-mini')).toBe(true)

    await w.find('[data-test="trigger"]').trigger('click')
    await settle()
    expect(dropdown().style.display).not.toBe('none')
    expect(w.emitted('open')!.length).toBe(1)
    await w.find('[data-test="clear"]').trigger('click')
    await settle()
    expect(dropdown().style.display).not.toBe('none')
    expect(w.emitted('open')!.length).toBe(1)
    expect(w.emitted('close')).toBeUndefined()
    emitted = w.emitted('update:modelValue')!
    expect(emitted[emitted.length - 1][0]).toEqual([])
    w.unmount()

    const wd = mount(SelectCascader, {
      attachTo: document.body,
      props: { disabled: true, modelValue: ['p1'], options },
    })
    await wd.find('.yo-select-cascader-box').trigger('mouseenter')
    await wd.find('[data-test="trigger"]').trigger('click')
    await settle()
    expect(wd.classes()).toContain('__disabled')
    expect(wd.find('[data-test="clear"]').exists()).toBe(false)
    expect(dropdown().style.display).toBe('none')
    expect(wd.emitted('open')).toBeUndefined()
    wd.unmount()
  })

  it('级联联动-初始展开路径与父节点切换高亮', async () => {
    const options = [
      { value: 'p1', label: '浙江省', children: [
        { value: 'c1', label: '杭州市', children: [{ value: 'x', label: '东湖' }, { value: 'x2', label: '西湖' }] },
      ] },
      { value: 'p2', label: '江苏省', children: [
        { value: 'c2', label: '南京市', children: [{ value: 'x', label: '栖霞' }] },
      ] },
      { value: 'pd', label: '禁用省', disabled: true, children: [{ value: 'dc', label: '禁用市' }] },
    ]
    const w = mount(SelectCascader, {
      attachTo: document.body,
      props: { modelValue: ['p1', 'c1', 'x'], options, size: 'small' },
    })
    await settle()
    expect(dropdown().style.display).toBe('none')
    expect(w.find('[data-test="trigger"]').attributes('aria-expanded')).toBe('false')

    await w.find('[data-test="trigger"]').trigger('click')
    await settle()
    expect(document.body.contains(dropdown())).toBe(true)
    expect(w.element.contains(dropdown())).toBe(false)
    expect(dropdown().style.display).not.toBe('none')
    expect(w.find('[data-test="trigger"]').attributes('aria-expanded')).toBe('true')
    expect(w.emitted('open')!.length).toBe(1)
    expect(dropdown().classList.contains('__size-small')).toBe(true)
    expect(columns().length).toBe(3)
    expect(colItems(0).map((el) => el.classList.contains('__active'))).toEqual([true, false, false])
    expect(colItems(0)[2].classList.contains('__disabled')).toBe(true)
    expect(colItems(0)[0].querySelector('.yo-select-cascader-arrow')).not.toBeNull()
    expect(colItems(1)[0].classList.contains('__active')).toBe(true)
    expect(colItems(2)[0].textContent).toContain('东湖')
    expect(colItems(2)[0].classList.contains('__selected')).toBe(true)
    expect(colItems(2)[0].querySelector('.yo-select-cascader-arrow')).toBeNull()
    expect(colItems(2)[1].classList.contains('__selected')).toBe(false)

    colItems(0)[1].click()
    await settle()
    expect(columns().length).toBe(2)
    expect(colItems(0).map((el) => el.classList.contains('__active'))).toEqual([false, true, false])
    expect(w.emitted('update:modelValue')).toBeUndefined()
    expect(dropdown().style.display).not.toBe('none')
    expect(w.emitted('open')!.length).toBe(1)

    colItems(1)[0].click()
    await settle()
    expect(columns().length).toBe(3)
    expect(colItems(2)[0].textContent).toContain('栖霞')
    expect(colItems(2)[0].classList.contains('__selected')).toBe(false)
    expect(w.emitted('update:modelValue')).toBeUndefined()
    expect(dropdown().style.display).not.toBe('none')
    w.unmount()

    const w2 = mount(SelectCascader, {
      attachTo: document.body,
      props: { modelValue: ['missing-a', 'missing-b'], options },
    })
    await w2.find('[data-test="trigger"]').trigger('click')
    await settle()
    expect(columns().length).toBe(1)
    expect(dropdown().style.display).not.toBe('none')
    w2.unmount()
  })

  it('级联联动-叶子选中完整路径与缓存回显优先级', async () => {
    const options = [
      { value: 'p1', label: '甲省', children: [
        { value: 'c1', label: '乙市', children: [{ value: 'x', label: '丙区' }] },
      ] },
      { value: 'p2', label: '丁省', children: [{ value: 'y', label: '戊县' }] },
    ]
    const w = mount(SelectCascader, {
      attachTo: document.body,
      props: { modelValue: [], options },
    })
    await settle()
    await w.find('[data-test="trigger"]').trigger('click')
    await settle()
    expect(columns().length).toBe(1)
    colItems(0)[1].click()
    await settle()
    expect(columns().length).toBe(2)
    expect(w.emitted('update:modelValue')).toBeUndefined()

    colItems(1)[0].click()
    await settle()
    expect(w.emitted('update:modelValue')!.at(-1)![0]).toEqual(['p2', 'y'])
    expect(w.emitted('close')!.length).toBe(1)
    expect(dropdown().style.display).toBe('none')
    await w.setProps({ modelValue: ['p2', 'y'] })
    expect(w.find('.yo-input-appear').text()).toContain('丁省 / 戊县')

    await w.find('[data-test="trigger"]').trigger('click')
    await settle()
    colItems(0)[0].click()
    await settle()
    colItems(1)[0].click()
    await settle()
    colItems(2)[0].click()
    await settle()
    expect(w.emitted('update:modelValue')!.at(-1)![0]).toEqual(['p1', 'c1', 'x'])
    await w.setProps({ modelValue: ['p1', 'c1', 'x'] })
    expect(w.find('.yo-input-appear').text()).toContain('甲省 / 乙市 / 丙区')

    const renamed = [
      { value: 'p1', label: '甲省', children: [
        { value: 'c1', label: '乙市', children: [{ value: 'x', label: '丙区新名' }] },
      ] },
      { value: 'p2', label: '丁省', children: [{ value: 'y', label: '戊县' }] },
    ]
    await w.setProps({ options: renamed })
    expect(w.find('.yo-input-appear').text()).toContain('甲省 / 乙市 / 丙区新名')

    await w.setProps({ options: [options[1]] })
    expect(w.find('.yo-input-appear').text()).toContain('甲省 / 乙市 / 丙区')

    await w.setProps({ modelValue: ['other', 'zzz'] })
    expect(w.find('.yo-input-appear').text()).toContain('other / zzz')
    w.unmount()
  })

  it('开关与守卫-disabled守卫、open/close幂等与外部点击', async () => {
    const options = [
      { value: 'pd', label: '禁用父', disabled: true, children: [{ value: 'dc', label: '子项A' }] },
      { value: 'ld', label: '根级禁用项', disabled: true },
      { value: 'pn', label: '普通父', children: [{ value: 'pn-leaf', label: '普通子' }] },
    ]
    const w = mount(SelectCascader, {
      attachTo: document.body,
      props: { options },
    })
    await settle()

    w.vm.open()
    await settle()
    w.vm.open()
    await settle()
    const el = dropdown()
    expect(el.style.display).not.toBe('none')
    expect(w.emitted('open')!.length).toBe(1)
    expect(el.style.top).toBeTruthy()
    expect(el.style.left).toBeTruthy()
    expect(el.style.top).not.toContain('NaN')
    expect(el.style.left).not.toContain('NaN')

    colItems(0)[0].click()
    await settle()
    expect(colItems(0)[0].classList.contains('__active')).toBe(false)
    expect(columns().length).toBe(1)
    expect(w.emitted('update:modelValue')).toBeUndefined()
    expect(el.style.display).not.toBe('none')

    colItems(0)[1].click()
    await settle()
    expect(colItems(0)[1].classList.contains('__selected')).toBe(false)
    expect(w.emitted('update:modelValue')).toBeUndefined()
    expect(el.style.display).not.toBe('none')

    colItems(0)[2].click()
    await settle()
    expect(columns().length).toBe(2)
    expect(el.style.display).not.toBe('none')
    expect(w.emitted('close')).toBeUndefined()

    w.vm.close()
    await settle()
    w.vm.close()
    await settle()
    expect(el.style.display).toBe('none')
    expect(w.emitted('close')!.length).toBe(1)

    w.vm.open()
    await settle()
    expect(el.style.display).not.toBe('none')
    expect(w.emitted('open')!.length).toBe(2)
    document.documentElement.dispatchEvent(new MouseEvent('click', { bubbles: true }))
    await settle()
    expect(el.style.display).toBe('none')
    expect(w.emitted('close')!.length).toBe(2)
    w.unmount()
    expect(() => {
      document.documentElement.dispatchEvent(new MouseEvent('click', { bubbles: true }))
    }).not.toThrow()
  })

  it('筛选模式-扁平匹配、祖先禁用、选中与空态', async () => {
    const options = [
      { value: 'p1', label: '浙江', children: [
        { value: 'c1', label: '杭州', children: [{ value: 'z', label: '西湖' }] },
        { value: 'c2', label: '宁波', children: [{ value: 't1', label: '天一' }] },
      ] },
      { value: 'pd', label: '禁用省', disabled: true, children: [{ value: 'dz', label: '禁用市' }] },
    ]
    const w = mount(SelectCascader, {
      attachTo: document.body,
      props: {
        filterable: true,
        modelValue: ['p1', 'c1', 'z'],
        options,
        placeholder: '请选择地区',
        'onUpdate:modelValue': (v: string[]) => void w.setProps({ modelValue: v }),
      },
    })
    await settle()
    const input = w.find('[data-test="filter-input"]')
    const inputEl = () => input.element as HTMLInputElement
    expect(input.exists()).toBe(true)
    expect(inputEl().readOnly).toBe(true)
    expect(inputEl().value).toBe('浙江 / 杭州 / 西湖')

    await w.find('[data-test="trigger"]').trigger('click')
    await settle()
    expect(inputEl().readOnly).toBe(false)
    expect(inputEl().value).toBe('')
    expect(inputEl().placeholder).toBe('浙江 / 杭州 / 西湖')
    expect(columns().length).toBeGreaterThan(0)
    expect(filterItemEls().length).toBe(0)

    await input.trigger('click')
    await settle()
    expect(dropdown().style.display).not.toBe('none')

    await input.setValue('浙江')
    await settle()
    expect(document.querySelectorAll('[data-test="cascader-item"]').length).toBe(0)
    expect(columns().length).toBe(0)
    expect(filterItemEls().length).toBe(2)
    expect(filterItemEls().map((el) => el.textContent)).toEqual(['浙江 / 杭州 / 西湖', '浙江 / 宁波 / 天一'])
    expect(filterItemEls()[0].classList.contains('__selected')).toBe(true)
    expect(filterItemEls()[1].classList.contains('__selected')).toBe(false)

    await input.setValue('禁用省')
    await settle()
    expect(filterItemEls().length).toBe(1)
    expect(filterItemEls()[0].textContent).toBe('禁用省 / 禁用市')
    expect(filterItemEls()[0].classList.contains('__disabled')).toBe(true)
    const updateCountBefore = w.emitted('update:modelValue')?.length ?? 0
    filterItemEls()[0].click()
    await settle()
    expect(w.emitted('update:modelValue')?.length ?? 0).toBe(updateCountBefore)
    expect(dropdown().style.display).not.toBe('none')
    expect(document.querySelector('[data-test="empty"]')).toBeNull()

    await input.setValue('浙江 / 杭州')
    await settle()
    expect(filterItemEls().length).toBe(1)
    expect(filterItemEls()[0].textContent).toBe('浙江 / 杭州 / 西湖')

    await input.setValue('天一')
    await settle()
    expect(filterItemEls().length).toBe(1)
    filterItemEls()[0].click()
    await settle()
    expect(w.emitted('update:modelValue')!.at(-1)![0]).toEqual(['p1', 'c2', 't1'])
    expect(dropdown().style.display).toBe('none')
    expect(inputEl().value).toBe('浙江 / 宁波 / 天一')

    await w.find('[data-test="trigger"]').trigger('click')
    await settle()
    expect(columns().length).toBeGreaterThan(0)
    expect(filterItemEls().length).toBe(0)

    await input.setValue('绝对不存在的词xyz')
    await settle()
    expect(filterItemEls().length).toBe(0)
    const emptyEl = document.querySelector<HTMLElement>('[data-test="empty"]')
    expect(emptyEl).not.toBeNull()
    expect(emptyEl!.textContent).toBe('无匹配数据')
    expect(dropdown().style.display).not.toBe('none')

    await input.setValue('')
    await settle()
    expect(document.querySelector('[data-test="empty"]')).toBeNull()
    expect(columns().length).toBeGreaterThan(0)

    await w.setProps({ emptyText: '暂无结果' })
    await input.setValue('绝对不存在的词xyz')
    await settle()
    expect(document.querySelector<HTMLElement>('[data-test="empty"]')!.textContent).toBe('暂无结果')
    w.unmount()
  })
})
