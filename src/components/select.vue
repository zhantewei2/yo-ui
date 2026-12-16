<template>
  <div ref="rootEl" class="yo-select yo-input-wrapper" :class="{ '__disabled': props.disabled }">
    <div class="_label" v-if="props.label">{{ props.label }}</div>
    <div class="yo-select-box" @mouseenter="state.hover = true" @mouseleave="state.hover = false">
      <div
        class="yo-input-appear"
        :class="{ '__focus': state.show, [sizeCls]: !!sizeCls }"
        role="combobox"
        :aria-expanded="state.show"
        :aria-disabled="props.disabled || undefined"
        @click="onTriggerClick"
      >
        <span class="_input" :class="{ '__placeholder': !selectedLabel }">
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
      <transition name="yo-select">
        <div v-show="state.show" class="yo-select-dropdown" :class="{ [sizeCls]: !!sizeCls }" @click.stop>
          <slot></slot>
        </div>
      </transition>
    </div>
  </div>
</template>

<script lang="ts" setup>
import { reactive, computed, provide, watch, onMounted, onUnmounted, ref } from 'vue'
import { YoIconArrowDown, YoIconClose } from './yo-icon'
import { YO_SELECT_KEY } from './selectContext'
import type { SelectOptionReg } from './selectContext'

const props = withDefaults(defineProps<{
  modelValue?: string
  placeholder?: string
  label?: string
  disabled?: boolean
  clear?: boolean
  size?: 'mini' | 'small' | 'now' | 'medium' | 'strong' | 'large'
}>(), {
  modelValue: '',
  disabled: false,
  clear: true,
})

const emits = defineEmits<{
  'update:modelValue': [val: string]
  open: []
  close: []
}>()

const sizeCls = computed(() => (props.size ? '__size-' + props.size : ''))

const rootEl = ref<HTMLElement | null>(null)

const state = reactive({
  show: false,
  hover: false,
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

const open = () => {
  if (props.disabled || state.show) return
  state.show = true
  emits('open')
}

const close = () => {
  if (!state.show) return
  state.show = false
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
})

const clearValue = () => {
  if (props.disabled) return
  state.cached = null
  emits('update:modelValue', '')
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
