<template>
  <div class="flex-v-mid self-checkbox-container" @click="methods.tap">
    <div
      class="voyo-checkbox"
      :class="{
        __active: props.modelValue
      }"
    >
      <div class="voyo-checkbox-frame abs-full"
        :class="[
            props.modelValue? 'voyo-bg-'+props.color: '',
            props.modelValue? 'voyo-color-'+props.color: ''
        ]"
      >
        <div class="voyo-checkbox-selected abs-full" v-if="props.modelValue">
        </div>
        <ripple-radio :color="props.color"  :disabled="props.disabled" />
      </div>
    </div>
    <slot></slot>
  </div>
</template>

<script setup lang="ts">
import {reactive,withDefaults} from "vue";
import RippleRadio from "./rippleRadio.vue";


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

const state=reactive({

})

const methods={
  tap(){
    emits("update:modelValue",!props.modelValue)
  }
}


</script>

<style lang="scss" scoped>
.self-checkbox-container{
  cursor:pointer;
  user-select: none;
}
.voyo-checkbox-selected{
  background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 1024 1024' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M416.832 798.08C400.64 798.08 384.512 791.872 372.16 779.52L119.424 525.76C94.784 500.992 94.784 460.8 119.424 436.032 144.128 411.264 184.128 411.264 208.768 436.032L416.832 644.928 814.4 245.76C839.04 220.928 879.04 220.928 903.744 245.76 928.384 270.528 928.384 310.656 903.744 335.424L461.504 779.52C449.152 791.872 432.96 798.08 416.832 798.08Z' fill='white'/%3E%3C/svg%3E");
}
.voyo-checkbox{
  --radius-base: 2px;
  contain: size layout;
  background:white;
  font-size: var(--size-small);
  &:not([disabled]){
    cursor:pointer;
  }
}
.voyo-checkbox-frame{
  border: 1px solid;
}
</style>