<template>
  <span class="yo-badge-wrapper">
    <slot></slot>
    <span v-if="show" class="yo-badge" :class="{ '__dot': props.dot }">
      <template v-if="!props.dot">{{ text }}</template>
    </span>
  </span>
</template>

<script setup lang="ts">
import { computed, withDefaults } from "vue";

const props = withDefaults(defineProps<{
  value?: number;
  max?: number;
  dot?: boolean;
}>(), {
  value: 0,
  max: 99,
  dot: false,
});

const show = computed(() => props.dot || props.value > 0);
const text = computed(() => props.value > props.max ? props.max + "+" : String(props.value));
</script>
