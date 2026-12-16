import type { PropType } from 'vue'

export type IconSize = 'mini' | 'small' | 'now' | 'medium' | 'strong' | 'large'

export interface IconProps {
  size?: IconSize
}

// 所有图标共用的 props 声明（唯一一份），由 createIcon 统一继承
export const iconProps = {
  size: { type: String as PropType<IconSize> },
}

// 尺寸类名由 styles/component/icon.scss 的 __size-* 提供
export const iconSizeClass = (size?: IconSize) => (size ? `__size-${size}` : '')
