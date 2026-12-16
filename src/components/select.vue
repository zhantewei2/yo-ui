<template>
  <div ref="rootEl" class="yo-select yo-input-wrapper" :class="{ '__disabled': props.disabled }">
    <div class="_label" v-if="props.label">{{ props.label }}</div>
    <div ref="boxEl" class="yo-select-box" @mouseenter="state.hover = true" @mouseleave="state.hover = false">
      <div
        class="yo-input-appear"
        :class="{ '__focus': state.show, [sizeCls]: !!sizeCls }"
        role="combobox"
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
          <span class="yo-select-clear-holder">
          <Transition name="yo-suffix">
            <yo-icon-arrow-down v-if="!showClear" class="yo-select-clear-icon" aria-hidden="true" />
          </Transition>
          <Transition name="yo-suffix">
            <yo-icon-close
              v-if="showClear"
              class="yo-select-clear-icon yo-select-clear"
              aria-label="clear"
              @mousedown.prevent
              @click.stop="clearValue"
            />
          </Transition>
          
          </span>
        </span>
      </div>
    </div>
    <teleport to="body">
      <transition name="yo-select">
        <div
          v-show="state.show"
          ref="dropdownEl"
          class="yo-select-dropdown"
          :class="{ [sizeCls]: !!sizeCls }"
          @click.stop
        >
          <slot></slot>
        </div>
      </transition>
    </teleport>
  </div>
</template>

<script lang="ts" setup>
import { reactive, computed, provide, watch, nextTick, onMounted, onUnmounted, ref } from 'vue'
import { YoIconArrowDown, YoIconClose } from './yo-icon'
import { assignStyle, decideRect, decideTransformOrigin } from '../utils/posUtils'
import { YO_SELECT_KEY } from './selectContext'
import type { SelectOptionReg } from './selectContext'

const props = withDefaults(defineProps<{
  modelValue?: string
  placeholder?: string
  label?: string
  disabled?: boolean
  clear?: boolean
  filterable?: boolean
  size?: 'mini' | 'small' | 'now' | 'medium' | 'strong' | 'large'
}>(), {
  modelValue: '',
  disabled: false,
  clear: true,
  filterable: false,
})

const emits = defineEmits<{
  'update:modelValue': [val: string]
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
  options: [] as SelectOptionReg[],
  cached: null as { value: string; label: string } | null,
})

const showClear = computed(() =>
  props.clear && !!props.modelValue && !props.disabled && (state.show || state.hover),
)

const selectedLabel = computed(() => {
  const value = props.modelValue
  if (!value) return ''
  const opt = state.options.find((o) => o.value === value)
  if (opt) return opt.label()
  if (state.cached && state.cached.value === value) return state.cached.label
  return value
})

const filterValue = computed({
  get: () => state.show ? state.keyword : selectedLabel.value,
  set: (value: string) => { state.keyword = value },
})

watch(() => props.modelValue, (value) => {
  if (!value) {
    state.cached = null
    return
  }
  const opt = state.options.find((o) => o.value === value)
  if (opt) state.cached = { value, label: opt.label() }
})

const register = (reg: SelectOptionReg) => {
  unregister(reg.value)
  state.options.push(reg)
}

const unregister = (value: string) => {
  const index = state.options.findIndex((o) => o.value === value)
  if (index > -1) state.options.splice(index, 1)
}

const isSelected = (value: string) => value === props.modelValue

const isVisible = (label: string) => {
  const keyword = state.keyword.trim().toLowerCase()
  return !keyword || label.toLowerCase().includes(keyword)
}

const updatePosition = () => {
  const box = boxEl.value
  const dropdown = dropdownEl.value
  if (!box || !dropdown) return
  dropdown.style.width = `${box.offsetWidth}px`
  // 间距由 SCSS 的 popup-gap 控制
  assignStyle(dropdown, decideRect(box, dropdown, 'bottom', undefined, 0))
  dropdown.style.transformOrigin = decideTransformOrigin('bottom', dropdown)
}

const open = () => {
  if (props.disabled || state.show) return
  state.keyword = ''
  state.show = true
  nextTick(() => {
    updatePosition()
    filterEl.value?.focus()
  })
  emits('open')
}

const close = () => {
  if (!state.show) return
  state.show = false
  state.keyword = ''
  emits('close')
}

const handleSelect = (value: string, label: string) => {
  if (props.disabled) return
  state.cached = { value, label }
  emits('update:modelValue', value)
  close()
}

provide(YO_SELECT_KEY, {
  register,
  unregister,
  select: handleSelect,
  isSelected,
  isVisible,
})

const clearValue = () => {
  if (props.disabled) return
  state.cached = null
  emits('update:modelValue', '')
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

onMounted(() => document.addEventListener('click', onDocClick))
onUnmounted(() => document.removeEventListener('click', onDocClick))

defineExpose({ state, open, close, selectedLabel })
</script>
