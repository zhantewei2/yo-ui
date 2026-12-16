<template>
  <div
    v-show="visible"
    class="yo-dropdown-item yo-option"
    :class="cls"
    role="option"
    data-test="option-item"
    :aria-disabled="props.disabled || undefined"
    @click="onClick"
  >
    <span v-if="props.label" class="yo-option-label">{{ props.label }}</span>
    <slot v-else></slot>
  </div>
</template>

<script lang="ts" setup>
import { computed, inject, onUnmounted, useSlots } from 'vue'
import type { VNodeChild } from 'vue'
import { YO_SELECT_KEY } from './selectContext'

const props = withDefaults(defineProps<{
  value: string
  label?: string
  disabled?: boolean
}>(), {
  disabled: false,
})

const slots = useSlots()

const extractText = (node: VNodeChild): string => {
  if (node == null || typeof node === 'boolean') return ''
  if (typeof node === 'string' || typeof node === 'number') return String(node)
  if (Array.isArray(node)) return node.map((n) => extractText(n as VNodeChild)).join('')
  if (typeof node === 'object' && 'children' in node) return extractText(node.children as VNodeChild)
  return ''
}

const displayText = computed(() => props.label || extractText(slots.default?.() ?? []))

const ctx = inject(YO_SELECT_KEY, null)

const cls = computed(() => ({
  '__selected': ctx?.isSelected(props.value) ?? false,
  '__disabled': props.disabled,
}))

const visible = computed(() => ctx?.isVisible(displayText.value) ?? true)

const onClick = () => {
  if (props.disabled) return
  ctx?.select(props.value, displayText.value)
}

if (ctx) {
  ctx.register({
    value: props.value,
    label: () => displayText.value,
    disabled: () => props.disabled,
  })
  onUnmounted(() => ctx.unregister(props.value))
}
</script>
