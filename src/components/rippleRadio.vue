<template>
  <div
    class="voyo-ripple-radio"
    @click="methods.tap"
    @touchstart="methods.touchstart"
    @touchend="methods.touchend"
    @touchcancel="methods.touchend"
    @mousedown="methods.mousedown"
    :class="[
        state.active? '__active': '',
        state.active && state.activeLeaving? '__enter': '',
        state.activeLeaving? '__leave': '',
        '__color-'+ props.color
    ]"
  >
    <div class="voyo-ripple-radio-bg"></div>
    <div
        class="voyo-ripple-radio-bubbling"
        v-for="i in state.list"
        :key="i.index"
    ></div>
    <slot></slot>
  </div>
</template>

<script setup lang="ts">

import {reactive,withDefaults} from "vue";

const state=reactive<{
  list: any[],
  active:boolean,
  activeLeaving: boolean,
  hasStarted:boolean
}>({
  list: [],
  active: false,
  activeLeaving: false,
  hasStarted: false,
})

const bubblingLeaveDelay = 1000;
const activeLeaveDelay1 = 300;
const activeLeaveDelay2 = 150;

let count=0, activeTimeout:any,activeTimeout2:any,timeout:any;


const cleanActiveTimeout=()=>{
  if(activeTimeout){
    clearTimeout(activeTimeout);
    activeTimeout=null;
  }
}
const cleanActiveTimeout2=()=>{
  if(activeTimeout2) {
    clearTimeout(activeTimeout2);
    activeTimeout2 = null;
  }
}

const cleanTimeout=()=>{
  if(timeout){
    clearTimeout(timeout);
    timeout = null;
  }
}

const props=withDefaults(defineProps<{
  color: string,
  disableTrigger?: boolean,
  disabled?: boolean
}>(),{
  color: "primary",
  disableTrigger: false,
  disabled: false
});

const emits=defineEmits<{
  rippleTap: [val:void]
}>();



const methods={
  tap(e:any){
    if(props.disableTrigger) return;
    this.rippleStart();
    this.touchend(e);
    !props.disabled && emits("rippleTap");
  },
  touchstart(e:any){
    if(props.disableTrigger || props.disabled) return;
    state.hasStarted= true;
    this.activeStart();
  },
  mousedown(e){
    if(props.disableTrigger || props.disabled) return;
    this.touchstart(e);
    document.documentElement.addEventListener("mouseup",()=>{
      this.touchend(e);
    },{once:true})

  },
  touchend(e:any){
    if(props.disableTrigger || props.disabled) return;

    state.hasStarted=false;
    this.activeClose();
  },
  rippleStart(){
    cleanTimeout();
    const i:any={
      index: count++,
      timeout: setTimeout(()=>{
        i.timeout= null;
        const itemIndex: number= state.list.indexOf(i);
        if(itemIndex>=0) state.list.splice(itemIndex,1);
      },bubblingLeaveDelay)
    }
    state.list.push(i);
  },
  activeStart(){
    state.activeLeaving =false;
    cleanActiveTimeout();
    cleanActiveTimeout2();
    state.active=true;
  },
  activeClose(){
    cleanActiveTimeout();
    cleanActiveTimeout2();
    if(!state.active) return;
    activeTimeout = setTimeout(()=>{
      state.activeLeaving =true;
      activeTimeout=null;
      activeTimeout2 = setTimeout(()=>{
        state.activeLeaving=false;
        state.active=false;
        activeTimeout2 =null;

      }, activeLeaveDelay2)
    },activeLeaveDelay1)
  }

}

</script>

<style lang="scss" scoped>

</style>