import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import { YoIconClose } from '../src/components/yo-icon'

describe('yo-icon', () => {
  it('渲染 svg 根节点并带 yo-icon 类', () => {
    const w = mount(YoIconClose)
    const svg = w.find('svg')
    expect(svg.exists()).toBe(true)
    expect(svg.classes()).toContain('yo-icon')
    expect(svg.attributes('viewBox')).toBe('0 0 1024 1024')
    w.unmount()
  })

  it('path 不写死颜色，由 --yo-icon-color 统一控制', () => {
    const w = mount(YoIconClose)
    const paths = w.findAll('path')
    expect(paths.length).toBeGreaterThan(0)
    paths.forEach((p) => {
      expect(p.attributes('fill')).toBeUndefined()
    })
    expect(w.find('svg').classes()).toContain('yo-icon')
    w.unmount()
  })

  it('不写死宽高，尺寸由 css 控制', () => {
    const w = mount(YoIconClose)
    const svg = w.find('svg')
    expect(svg.attributes('width')).toBeUndefined()
    expect(svg.attributes('height')).toBeUndefined()
    w.unmount()
  })

  it('size 映射为尺寸类，未传时无尺寸类', () => {
    const w = mount(YoIconClose, { props: { size: 'large' } })
    expect(w.find('svg').classes()).toContain('__size-large')
    w.unmount()
    const w2 = mount(YoIconClose)
    expect(w2.find('svg').classes().some((c) => c.startsWith('__size-'))).toBe(false)
    w2.unmount()
  })

  it('自定义属性透传到根 svg', () => {
    const w = mount(YoIconClose, { attrs: { class: 'my-icon', style: 'color: red' } })
    const svg = w.find('svg')
    expect(svg.classes()).toContain('my-icon')
    expect(svg.attributes('style')).toContain('red')
    w.unmount()
  })
})
