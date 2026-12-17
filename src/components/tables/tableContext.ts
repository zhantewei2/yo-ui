import type { InjectionKey } from 'vue'

export type YoTableFixed = 'left' | 'right'
export type YoTableRowData = Record<string, unknown>

export interface YoTableColumn {
  id: symbol
  prop: () => string
  fixed: () => YoTableFixed | undefined
}

export interface YoTableContext {
  columns: YoTableColumn[]
  register: (column: YoTableColumn) => void
  unregister: (id: symbol) => void
}

export const YO_TABLE_KEY: InjectionKey<YoTableContext> = Symbol('yo-table')
