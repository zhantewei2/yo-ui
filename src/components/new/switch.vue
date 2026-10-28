<template>
  <div
    class="yo-switch"
    :class="['__' + props.color, { '__active': props.modelValue, '__disabled': props.disabled }]"
    role="switch"
    :aria-checked="props.modelValue"
    @click="tap"
  >
    <div class="yo-switch-thumb"></div>
  </div>
</template>

<script setup lang="ts">
import { withDefaults } from "vue";

const props = withDefaults(defineProps<{
  modelValue?: boolean;
  color?: string;
  disabled?: boolean;
}>(), {
  modelValue: false,
  color: "primary",
  disabled: false,
});

const emits = defineEmits<{
  "update:modelValue": [val: boolean]
}>();

const tap = () => {
  if (props.disabled) return
  emits("update:modelValue", !props.modelValue)
}
</script>
