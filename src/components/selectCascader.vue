<template>
  <div ref="rootEl" class="yo-select-cascader yo-input-wrapper" :class="{ '__disabled': props.disabled }">
    <div class="_label" v-if="props.label">{{ props.label }}</div>
    <div ref="boxEl" class="yo-select-cascader-box" @mouseenter="state.hover = true" @mouseleave="state.hover = false">
      <div
        class="yo-input-appear"
        :class="{ '__focus': state.show, [sizeCls]: !!sizeCls }"
        role="combobox"
        data-test="trigger"
        :aria-expanded="state.show"
        :aria-disabled="props.disabled || undefined"
        @click="onTriggerClick"
      >
        <input
          v-if="props.filterable"
          ref="filterEl"
          v-model="filterValue"
          class="_input"
          type="text"
          data-test="filter-input"
          :readonly="!state.show"
          :disabled="props.disabled"
          :placeholder="state.show && selectedLabel ? selectedLabel : props.placeholder"
          autocomplete="off"
          @click.stop="onFilterClick"
        />
        <span v-else class="_input" :class="{ '__placeholder': !selectedLabel }">
          <span v-if="!selectedLabel" class="_input-placeholder">{{ props.placeholder }}</span>
          <template v-else>{{ selectedLabel }}</template>
        </span>
        <span class="_input-suffix flex-center">
          <span class="yo-select-cascader-suffix-holder">
            <yo-icon-arrow-down v-if="!showClear" class="yo-select-cascader-suffix-icon yo-select-cascader-arrow-icon" aria-hidden="true" />
            <yo-icon-close
              v-else
              class="yo-select-cascader-suffix-icon"
              aria-label="clear"
              data-test="clear"
              @mousedown.prevent
              @click.stop="clearValue"
            />
          </span>
        </span>
      </div>
    </div>
    <teleport to="body">
      <transition name="yo-select">
        <div
          v-show="state.show"
          ref="dropdownEl"
          class="yo-select-cascader-dropdown"
          :class="{ [sizeCls]: !!sizeCls }"
          data-test="dropdown"
          @click.stop
        >
          <div v-if="!isFiltering" class="yo-select-cascader-columns">
            <div
              v-for="(col, colIndex) in columns"
              :key="colIndex"
              class="yo-select-cascader-column yo-scroll-box"
              data-test="column"
            >
              <div
                v-for="item in col"
                :key="item.value"
                class="yo-select-cascader-item"
                :class="{
                  '__active': state.expanded[colIndex] === item.value,
                  '__selected': isSelected(item, colIndex),
                  '__disabled': item.disabled === true,
                }"
                :aria-disabled="item.disabled || undefined"
                data-test="cascader-item"
                @click="onCascaderItemClick(item, colIndex)"
              >
                <span class="yo-select-cascader-label">{{ item.label }}</span>
                <span v-if="hasChildren(item)" class="yo-select-cascader-arrow" aria-hidden="true"></span>
              </div>
            </div>
          </div>
          <div v-else class="yo-select-cascader-filter-list yo-scroll-box">
            <div
              v-for="item in filterItems"
              :key="JSON.stringify(item.values)"
              class="yo-select-cascader-item"
              :class="{
                '__selected': isSamePath(item.values, props.modelValue),
                '__disabled': item.disabled,
              }"
              :aria-disabled="item.disabled || undefined"
              data-test="filter-item"
              @click="onFilterItemClick(item)"
            >
              <span class="yo-select-cascader-label">{{ item.labels.join(props.separator) }}</span>
            </div>
            <div v-if="filterItems.length === 0" class="yo-select-cascader-empty" data-test="empty">{{ props.emptyText }}</div>
          </div>
        </div>
      </transition>
    </teleport>
  </div>
</template>

<script lang="ts" setup>
import { reactive, computed, watch, nextTick, onMounted, onUnmounted, ref } from 'vue'
import { YoIconArrowDown, YoIconClose } from './yo-icon'
import { assignStyle, decideRect, decideTransformOrigin } from '../utils/posUtils'

export interface YoSelectCascaderOption {
  value: string
  label: string
  disabled?: boolean
  children?: YoSelectCascaderOption[]
}

const props = withDefaults(defineProps<{
  modelValue?: string[]
  options?: YoSelectCascaderOption[]
  placeholder?: string
  label?: string
  disabled?: boolean
  clear?: boolean
  filterable?: boolean
  separator?: string
  size?: 'mini' | 'small' | 'now' | 'medium' | 'strong' | 'large'
  emptyText?: string
  showAllLevels?: boolean
}>(), {
  modelValue: () => [],
  options: () => [],
  disabled: false,
  clear: true,
  filterable: false,
  separator: ' / ',
  emptyText: '无匹配数据',
  showAllLevels: true,
})

const emits = defineEmits<{
  'update:modelValue': [val: string[]]
  open: []
  close: []
}>()

const sizeCls = computed(() => (props.size ? '__size-' + props.size : ''))

const rootEl = ref<HTMLElement | null>(null)
const boxEl = ref<HTMLElement | null>(null)
const dropdownEl = ref<HTMLElement | null>(null)
const filterEl = ref<HTMLInputElement | null>(null)

const state = reactive({
  show: false,
  hover: false,
  keyword: '',
  expanded: [] as string[],
  cached: null as { values: string[]; labels: string[] } | null,
})

const isSamePath = (a: string[], b: string[]) => a.length === b.length && a.every((v, i) => v === b[i])

const findOptionPath = (options: YoSelectCascaderOption[], values: string[]): YoSelectCascaderOption[] | null => {
  if (values.length === 0) return null
  const path: YoSelectCascaderOption[] = []
  let level = options
  for (let i = 0; i < values.length; i++) {
    const node = level.find((item) => item.value === values[i])
    if (!node) return null
    path.push(node)
    if (i < values.length - 1) {
      if (!node.children || node.children.length === 0) return null
      level = node.children
    }
  }
  return path
}

const hasChildren = (item: YoSelectCascaderOption): item is YoSelectCascaderOption & { children: YoSelectCascaderOption[] } =>
  !!item.children && item.children.length > 0

const isLeaf = (item: YoSelectCascaderOption) => !hasChildren(item)

const columns = computed(() => {
  const cols: YoSelectCascaderOption[][] = [props.options]
  for (const value of state.expanded) {
    const node = cols[cols.length - 1].find((item) => item.value === value)
    if (!node || !hasChildren(node)) break
    cols.push(node.children)
  }
  return cols
})

const itemPathValues = (item: YoSelectCascaderOption, colIndex: number) => [
  ...state.expanded.slice(0, colIndex),
  item.value,
]

const isSelected = (item: YoSelectCascaderOption, colIndex: number) =>
  isLeaf(item) && isSamePath(itemPathValues(item, colIndex), props.modelValue)

interface FlatLeaf {
  values: string[]
  labels: string[]
  disabled: boolean
}

const collectLeaves = (
  nodes: YoSelectCascaderOption[],
  parentValues: string[],
  parentLabels: string[],
  parentDisabled: boolean,
  out: FlatLeaf[],
) => {
  for (const node of nodes) {
    const values = [...parentValues, node.value]
    const labels = [...parentLabels, node.label]
    const disabled = parentDisabled || node.disabled === true
    if (hasChildren(node)) {
      collectLeaves(node.children, values, labels, disabled, out)
    } else {
      out.push({ values, labels, disabled })
    }
  }
}

const isFiltering = computed(() => props.filterable && state.show && state.keyword.trim() !== '')

const flatLeaves = computed(() => {
  const out: FlatLeaf[] = []
  collectLeaves(props.options, [], [], false, out)
  return out
})

const filterItems = computed(() => {
  const keyword = state.keyword.trim().toLowerCase()
  return flatLeaves.value.filter((item) =>
    item.labels.join(props.separator).toLowerCase().includes(keyword),
  )
})

const onFilterItemClick = (item: FlatLeaf) => {
  if (props.disabled || item.disabled) return
  state.cached = { values: [...item.values], labels: [...item.labels] }
  emits('update:modelValue', [...item.values])
  close()
}

const selectedLabel = computed(() => {
  const values = props.modelValue
  if (values.length === 0) return ''
  const nodes = findOptionPath(props.options, values)
  const labels = nodes
    ? nodes.map((n) => n.label)
    : state.cached && isSamePath(state.cached.values, values)
      ? state.cached.labels
      : values
  return props.showAllLevels ? labels.join(props.separator) : labels[labels.length - 1]
})

const filterValue = computed({
  get: () => (state.show ? state.keyword : selectedLabel.value),
  set: (value: string) => { state.keyword = value },
})

const showClear = computed(() =>
  props.clear && props.modelValue.length > 0 && !props.disabled && (state.show || state.hover),
)

const updatePosition = () => {
  const box = boxEl.value
  const dropdown = dropdownEl.value
  if (!box || !dropdown) return
  dropdown.style.minWidth = `${box.offsetWidth}px`
  // 间距由 decideRect 的 distance（默认 4px）控制，SCSS 不叠加 margin-top
  assignStyle(dropdown, decideRect(box, dropdown, 'bottom'))
  dropdown.style.transformOrigin = decideTransformOrigin('bottom', dropdown)
}

const open = () => {
  if (props.disabled || state.show) return
  state.keyword = ''
  const nodes = findOptionPath(props.options, props.modelValue)
  state.expanded = nodes ? nodes.filter((n) => hasChildren(n)).map((n) => n.value) : []
  state.show = true
  nextTick(() => {
    updatePosition()
    if (props.filterable) filterEl.value?.focus()
  })
  emits('open')
}

const onCascaderItemClick = (item: YoSelectCascaderOption, colIndex: number) => {
  if (props.disabled || item.disabled) return
  if (hasChildren(item)) {
    state.expanded = [...state.expanded.slice(0, colIndex), item.value]
    nextTick(updatePosition)
    return
  }
  const values = itemPathValues(item, colIndex)
  const nodes = findOptionPath(props.options, values)
  if (!nodes) throw new Error('[yo-select-cascader] 选中路径不在 options 中')
  state.cached = { values: [...values], labels: nodes.map((n) => n.label) }
  emits('update:modelValue', [...values])
  close()
}

const close = () => {
  if (!state.show) return
  state.show = false
  state.keyword = ''
  emits('close')
}

const clearValue = () => {
  if (props.disabled) return
  state.cached = null
  state.keyword = ''
  emits('update:modelValue', [])
}

const onFilterClick = () => {
  if (!state.show) open()
}

const onTriggerClick = () => {
  if (props.disabled) return
  state.show ? close() : open()
}

const onDocClick = (e: MouseEvent) => {
  if (!rootEl.value?.contains(e.target as Node)) close()
}

watch(() => state.keyword, () => {
  if (state.show) nextTick(updatePosition)
})

const onReflow = () => {
  if (state.show) updatePosition()
}

onMounted(() => {
  document.addEventListener('click', onDocClick)
  window.addEventListener('resize', onReflow)
  window.addEventListener('scroll', onReflow, true)
})
onUnmounted(() => {
  document.removeEventListener('click', onDocClick)
  window.removeEventListener('resize', onReflow)
  window.removeEventListener('scroll', onReflow, true)
})

defineExpose({ state, open, close, selectedLabel })
</script>
