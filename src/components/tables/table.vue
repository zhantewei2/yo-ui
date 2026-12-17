<template>
  <div
    ref="scrollEl"
    class="yo-table"
    :class="{ '__scroll-left': state.scrollLeft, '__scroll-right': state.scrollRight }"
    @scroll="syncScrollShadow"
  >
    <table ref="tableEl" class="yo-table__table">
      <thead>
        <tr><slot name="columns"></slot></tr>
      </thead>
      <tbody><slot></slot></tbody>
    </table>
  </div>
</template>

<script setup lang="ts">
import { nextTick, onBeforeUnmount, onMounted, onUpdated, provide, reactive, ref, watch } from 'vue'
import { YO_TABLE_KEY } from './tableContext'
import type { YoTableColumn } from './tableContext'

const tableEl = ref<HTMLTableElement | null>(null)
const scrollEl = ref<HTMLElement | null>(null)
const columns = reactive<YoTableColumn[]>([])
const state = reactive({ scrollLeft: false, scrollRight: false })
let observer: ResizeObserver | undefined

const syncScrollShadow = () => {
  const el = scrollEl.value
  if (!el) return
  state.scrollLeft = el.scrollLeft > 0
  state.scrollRight = Math.ceil(el.scrollLeft + el.clientWidth) < el.scrollWidth
}

const setFixedOffset = (
  headers: HTMLElement[],
  rows: HTMLTableRowElement[],
  index: number,
  side: 'left' | 'right',
  offset: number,
) => {
  headers[index].style[side] = `${offset}px`
  rows.forEach((row) => {
    row.cells[index].style[side] = `${offset}px`
  })
}

// 多列固定时，根据前面列的实际宽度累加 sticky 偏移
const syncFixedColumns = () => {
  const table = tableEl.value
  if (!table) return
  const headers = Array.from(table.querySelectorAll<HTMLElement>('.yo-table-column'))
  const rows = Array.from(table.querySelectorAll<HTMLTableRowElement>('.yo-table-row'))
  table.querySelectorAll<HTMLElement>('.yo-table-column, .yo-table-cell').forEach((cell) => {
    cell.style.left = ''
    cell.style.right = ''
  })

  let left = 0
  headers.forEach((header, index) => {
    if (header.dataset.fixed !== 'left') return
    setFixedOffset(headers, rows, index, 'left', left)
    left += header.offsetWidth
  })

  let right = 0
  for (let index = headers.length - 1; index >= 0; index--) {
    const header = headers[index]
    if (header.dataset.fixed !== 'right') continue
    setFixedOffset(headers, rows, index, 'right', right)
    right += header.offsetWidth
  }
}

const sync = () => {
  syncFixedColumns()
  syncScrollShadow()
}

provide(YO_TABLE_KEY, {
  columns,
  register: (column) => columns.push(column),
  unregister: (id) => {
    const index = columns.findIndex((column) => column.id === id)
    if (index > -1) columns.splice(index, 1)
  },
})

watch(() => columns.length, () => nextTick(sync))
onMounted(() => {
  sync()
  observer = new ResizeObserver(sync)
  observer.observe(tableEl.value!)
  observer.observe(scrollEl.value!)
})
onUpdated(sync)
onBeforeUnmount(() => observer?.disconnect())
</script>
