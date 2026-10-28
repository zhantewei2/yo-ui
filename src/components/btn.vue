<template>
  <button :class="[
    props.icon? 'voyo-btn-icon':'voyo-btn',
    props.block? 'voyo-btn-block':'',
    'voyo-btn-'+props.type,
    '__'+props.color,
    (props.icon? 'voyo-btn-icon-size-':'voyo-btn-size-')+props.size,
    props.round? '__round':'',
  ]" v-voyo-ripple="{disabled: props.disabled}"
          :disabled="props.disabled || props.loading"
  >
    <i v-if="props.loading" class="yo-loading-spinner"></i>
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
  round?: boolean,
  icon?: boolean,
  disabled?: boolean,
  loading?: boolean
}

const props=withDefaults(defineProps<Props>(),{
  size: "now",
  color: "dark",
  block: false,
  round: false,
  icon: false,
  type: "appear"
})
</script>