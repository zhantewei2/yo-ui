<template>
  <div class="yo-input-wrapper" >
    <div class="_label" v-if="props.label">{{props.label}}</div>
    <div :class="['yo-input-appear',props.linearBorder?'__linear-border':'','__color-'+props.color,props.size?'__size-'+props.size:'']">
      <span class="_input-prefix flex-center" v-if="state.usePrefix">
        <slot name="prefix"></slot>
      </span>
      <input
          :placeholder
          v-if="!props.asBtn"
          class="_input"
          :type="props.type"
          data-test="input-native"
          :value="props.modelValue"
          @input="update"
          :ref="getInput"
      />
      <span v-else class="_input">
        <span v-if="!props.modelValue&&props.placeholder" class="_input-placeholder">{{props.placeholder}}</span>
        {{props.modelValue}}
      </span>
      <button
        v-if="props.clear && props.modelValue"
        type="button"
        class="_input-clear"
        aria-label="clear"
        data-test="input-clear-button"
        @mousedown.prevent
        @click="clearValue"
      >
        <yo-icon-close />
      </button>
      <span class="_input-suffix flex-center" v-if="state.useSuffix">
        <slot name="suffix"></slot>
      </span>
    </div>
  </div>

</template>

<script lang="ts" setup>
import {defineEmits,watch,defineProps,useSlots,reactive,defineExpose,withDefaults} from "vue";
import { YoIconClose } from "./yo-icon";

let inputEl:HTMLInputElement;

const state=reactive({
  usePrefix: false,
  useSuffix: false
})

const props=withDefaults(defineProps<{
  modelValue: string;
  label?: string;
  asBtn?: false;
  placeholder?: string;
  clear?: boolean;
  linearBorder?: boolean;
  color?: "primary" | "secondary";
  size?: "mini"|"small"|"now"|"medium"|"strong"|"large";
  type?: string;
}>(),{
  clear: false,
  linearBorder: false,
  color: "primary",
  type: "text"
})

const emits=defineEmits<{
  "update:modelValue": [val:string]
}>();

const slots=useSlots();

watch(()=>slots.prefix,(prefixFn:any)=>{
  state.usePrefix=!!prefixFn;
},{immediate:true})

watch(()=>slots.suffix,(suffixFn:any)=>{
  state.useSuffix=!!suffixFn;
},{immediate:true})

const update=(e:any)=>{
  emits("update:modelValue",e.target.value);
}

const getInput=(el:HTMLInputElement)=>inputEl=el;

const toFocus=()=>{
  inputEl&&inputEl.focus();
}

const clearValue=()=>{
  emits("update:modelValue","");
  toFocus();
}

defineExpose({
  toFocus
});
</script>