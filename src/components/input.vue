<template>
  <div class="yo-input-wrapper" >
    <div class="_label" v-if="props.label">{{props.label}}</div>
    <div :class="['yo-input-appear',state.isFocus?'__focus':'']">
      <input
          :placeholder
          v-if="!props.asBtn"
          class="_input"
          :value="props.modelValue"
          @input="update"
          @blur="blur"
          @focus="focus"
          :ref="getInput"
      />
      <span v-else class="_input">
        <span v-if="!props.modelValue&&props.placeholder" class="_input-placeholder">{{props.placeholder}}</span>
        {{props.modelValue}}
      </span>
      <span class="_input-suffix flex-center" v-if="state.useSuffix">
        <slot name="suffix"></slot>
      </span>
    </div>
  </div>

</template>

<script lang="ts" setup>
import {defineEmits,watch,defineProps,useSlots,reactive,defineExpose} from "vue";

let inputEl:HTMLInputElement;

const state=reactive({
  useSuffix: false,
  isFocus: false
})

const props=defineProps<{
  modelValue: string;
  label?: string;
  asBtn?: false;
  placeholder?: string;
}>()

const emits=defineEmits<{
  "update:modelValue": [val:string]
}>();

const slots=useSlots();

const focus=()=>state.isFocus=true;
const blur=()=>state.isFocus=false;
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

defineExpose({
  toFocus
});
</script>