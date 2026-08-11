<template>
  <transition name="voyo-snack-animation">
    <div class="voyo-snackbar-bg" v-if="state.show">
      <div class="voyo-snackbar-wrapper">
        <div class="_left">
          <img class="_snack-icon" :src="state.icon" />
        </div>
        <div class="_content">
          {{state.content}}
        </div>
      </div>
    </div>
  </transition>
</template>
<script lang="ts" setup>
import warnSvg from "./warn.svg";
import infoSvg from "./info.svg";
import {onUnmounted,reactive} from "vue";
import {snackSubject} from "../../utils";

const state=reactive({
  show: false,
  icon: warnSvg,
  content: ""
});

let timeout:any;
//
const cleanTimeout=()=>{
  if(!timeout)return;
  clearTimeout(timeout);
  timeout=null;
}

const sub=snackSubject.subscribe(p=>{
  cleanTimeout();
  state.show=true;
  state.icon=p.type==="info"? infoSvg: warnSvg;
  state.content=p.message;
  timeout=setTimeout(()=>{
    state.show=false;
  },p.duration as number);
})

onUnmounted(()=>{
  sub.unsubscribe();
})

</script>

<style lang="scss" scoped>


</style>