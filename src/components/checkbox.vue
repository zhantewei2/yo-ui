<template>
  <div class="flex-v-mid self-checkbox-container" @click="methods.tap">
    <div
      class="voyo-checkbox"
      :class="{
        __active: props.modelValue
      }"
    >
      <div class="voyo-checkbox-frame abs-full"
        :class="props.modelValue? 'voyo-bg-'+props.color: ''"
      >
        <div class="voyo-checkbox-selected abs-full" v-if="props.modelValue">
          <i class="yui-icon yui-icon-check"></i>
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
  display: flex;
  align-items: center;
  justify-content: center;
}
.voyo-checkbox-selected .yui-icon{
  color: #fff;
  font-size: 75%;
  line-height: 1;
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
  color: var(--color-white);
}
</style>