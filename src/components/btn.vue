<template>
  <button :class="[
    'voyo-btn',
    props.block? 'voyo-btn-block':'',
    'voyo-btn-'+props.type,
    '__'+props.color,
    'voyo-btn-size-'+props.size,
  ]" v-voyo-ripple="{disabled: props.disabled}"
          :disabled="props.disabled"
  >
    <slot></slot>
  </button>
</template>

<script setup lang="ts">
import {defineProps,withDefaults} from "vue";

export interface Props{
  size?: string;
  color?: string;
  type?: "appear"|"candy"|"outline"|"pure",
  block?: boolean,
  disabled?: boolean
}

const props=withDefaults(defineProps<Props>(),{
  size: "now",
  color: "primary",
  block: false,
  type: "appear"
})
</script>