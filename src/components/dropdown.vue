<template>
  <span @click="trigger" class="rel" :ref="mountedSpan">
    <slot></slot>
    <teleport to="body">
      <transition name="yo-an-fade">
      <div class="yo-back-bg fixFull" v-if="state.isMobile&&state.show"></div>
      </transition>
    </teleport>
    <teleport to="body">
      <transition name="yo-dropdown">
        <article
          v-if="state.show"
          :style="{
            top: state.top,
            left: state.left,
             transformOrigin: state.transformOrigin
          }"
          class="yo-dropdown-container"
          :class="['__'+props.position]"
          :ref="mountedContainer"
          @click="contentClick"
        >
          <slot name="content"></slot>
        </article>
      </transition>
    </teleport>
  </span>
</template>

<script setup lang="ts">
import {reactive,withDefaults} from "vue";
import {decideRect,decideTransformOrigin} from "../utils/posUtils";
import {IsMobile} from "../utils/yoUtils";

import type {AssignPos} from "../utils/posUtils";

const props=withDefaults(defineProps<{
  position: "top"|"left"|"right"|"bottom",
  preventContentClose?: boolean,
  assignPos?: AssignPos
}>(),{
  position: "bottom",
  preventContentClose: false,
  assignPos: undefined,
});

const emits= defineEmits<{
  open: [],
  close: []
}>();

const state=reactive({
  top: undefined,
  left: undefined,
  right: undefined,
  bottom: undefined,
  show: false,
  transformOrigin: "",
  isMobile: false,
})

let btnEl:HTMLElement;
let readyContainerMounted=false;
const mountedSpan=(el:any)=>{
  btnEl=el;
}

const mountedContainer=(el:any)=>{
  if(!el||!readyContainerMounted)return;
  readyContainerMounted=false;
  state.isMobile=IsMobile();
  const rect=decideRect(btnEl,el,props.position,props.assignPos,state.isMobile? -20: 4);
  Object.entries(rect).forEach(([key,value]) => {
    if(value!=null){
      (state as any)[key]= value + "px";
    }
  });
  state.transformOrigin=decideTransformOrigin(props.position,el,props.assignPos);
}

const contentClick=(e:any)=>{
  if(props.preventContentClose) e.stopPropagation();
}
let outClickEvent:any=()=>{};


let cleanOutClick=()=>{
  if(outClickEvent){
    document.documentElement.removeEventListener("click",outClickEvent);
    outClickEvent=null;
  }
}
const open=()=>{
  readyContainerMounted=true;
  state.show=true;
  setTimeout(()=>{
    outClickEvent=()=>{
      outClickEvent=null;
      state.show=false;
      emits("close");
    }
    document.documentElement.addEventListener("click",outClickEvent,{once:true});
  });
  emits("open");
}


const close=()=>{
  state.show=false;
  cleanOutClick();
  emits("close");
}

const trigger=(e:any)=>{
  !state.show? open():close();
  e['yoFromDropDownBtn']=true;
 }

defineExpose({ open, close, state });


</script>

<style lang="scss" scoped>

</style>