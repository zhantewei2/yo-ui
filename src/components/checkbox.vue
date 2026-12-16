<template>
  <div class="flex-v-mid self-checkbox-container" @click="methods.tap">
    <div
      class="voyo-checkbox2"
      :class="[
        props.modelValue ? '__active' : '',
        '__color-' + props.color
      ]"
    >
      <div class="voyo-checkbox2-frame abs-full">
        <div class="voyo-checkbox2-selected abs-full" v-if="props.modelValue">
          <yo-icon-check />
        </div>
        <ripple-radio :color="props.color"  :disabled="props.disabled" />
      </div>
    </div>
    <slot></slot>
  </div>
</template>

<script setup lang="ts">
import {withDefaults} from "vue";
import RippleRadio from "./rippleRadio.vue";
import { YoIconCheck } from "./yo-icon";


const props=withDefaults(defineProps<{
  modelValue: boolean|undefined;
  color?: string;
  disabled?: boolean
}>(),{
  color: 'primary',
  disabled: false,
});

const emits=defineEmits<{
  "update:modelValue": [val:boolean]
}>();

const methods={
  tap(){
    emits("update:modelValue",!props.modelValue)
  }
}


</script>
