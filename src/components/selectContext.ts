import type { InjectionKey } from 'vue'

export interface SelectOptionReg {
  value: string
  label: () => string
  disabled: () => boolean
}

export interface SelectContext {
  register: (reg: SelectOptionReg) => void
  unregister: (value: string) => void
  select: (value: string, label: string) => void
  isSelected: (value: string) => boolean
  isVisible: (label: string) => boolean
}

export const YO_SELECT_KEY: InjectionKey<SelectContext> = Symbol('yo-select')
