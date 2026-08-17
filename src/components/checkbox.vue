<template>
  <div class="iflex-v-mid self-checkbox-container" @click="methods.tap">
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