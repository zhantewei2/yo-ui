<template>
  <th
    class="yo-table-column"
    :class="props.fixed ? `__fixed-${props.fixed}` : ''"
    :data-fixed="props.fixed"
    :style="columnStyle"
  >
    <slot>{{ props.label }}</slot>
  </th>
</template>

<script setup lang="ts">
import { computed, inject, onUnmounted } from 'vue'
import { YO_TABLE_KEY } from './tableContext'

const props = defineProps<{
  prop: string
  label?: string
  width?: string | number
  fixed?: 'left' | 'right'
}>()

const table = inject(YO_TABLE_KEY)
if (!table) throw new Error('[yo-table-column] 必须放在 yo-table 内')

const id = Symbol('yo-table-column')
table.register({
  id,
  prop: () => props.prop,
  fixed: () => props.fixed,
})
onUnmounted(() => table.unregister(id))

const columnStyle = computed(() => {
  const width = typeof props.width === 'number' ? `${props.width}px` : props.width
  return { width, minWidth: width }
})
</script>
