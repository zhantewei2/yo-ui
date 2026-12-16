import { h, type ComponentObjectPropsOptions, type FunctionalComponent } from 'vue'
import { iconProps, iconSizeClass, type IconProps } from './icon-props'

export interface IconSource {
  viewBox: string
  inner: string
}

// 图标工厂：viewBox 与内部内容都来自 svg（构建时由 vite 插件解析），外层 <svg> 由这里渲染
export const createIcon = <P extends IconProps = IconProps>(
  name: string,
  icon: IconSource,
  extraProps?: ComponentObjectPropsOptions<P>,
): FunctionalComponent<P> => {
  const Icon = ((props: P) =>
    h('svg', {
      class: ['yo-icon', `yo-icon-${name}`, iconSizeClass(props.size)],
      viewBox: icon.viewBox,
      xmlns: 'http://www.w3.org/2000/svg',
      'aria-hidden': 'true',
      innerHTML: icon.inner,
    })) as FunctionalComponent<P>

  // 挂上 props 声明，size 等 prop 不会落到 DOM 属性上
  Icon.props = { ...iconProps, ...extraProps } as FunctionalComponent<P>['props']
  return Icon
}
