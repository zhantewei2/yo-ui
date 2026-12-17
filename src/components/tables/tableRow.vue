<template>
  <tr class="yo-table-row">
    <td
      v-for="column in table.columns"
      :key="column.id"
      class="yo-table-cell"
      :class="column.fixed() ? `__fixed-${column.fixed()}` : ''"
      :data-fixed="column.fixed()"
    >
      {{ props.data[column.prop()] }}
    </td>
  </tr>
</template>

<script setup lang="ts">
import { inject } from 'vue'
import { YO_TABLE_KEY } from './tableContext'

const props = defineProps<{
  data: Record<string, unknown>
}>()

const table = inject(YO_TABLE_KEY)
if (!table) throw new Error('[yo-table-row] 必须放在 yo-table 内')
</script>
