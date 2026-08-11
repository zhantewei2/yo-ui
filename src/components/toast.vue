<template>
  <div>
    <transition-group name="voyo-toast" tag="div">
      <div class="voyo-toast" v-for="(i,index) in list"
           v-html="i.message"
           :key="index">
      </div>
    </transition-group>
  </div>
</template>
<script lang="ts" setup>
import {onUnmounted,ref} from "vue";
import {toastSubject} from "../utils";

export interface ToastItem{
  id: number;
  message: string;
}
const list=ref<Array<ToastItem>>([]);



const toastSub=toastSubject.subscribe(({message,duration})=>{
  const item:ToastItem={
    id: ++index,
    message
  };
  list.value.push(item);
  setTimeout(()=>{
    list.value.splice(list.value.findIndex((item)=>item.id===item.id),1);
  },duration);

});

let index=0;



onUnmounted(()=>{
  toastSub.unsubscribe();
})



</script>

<style lang="scss" scoped>
</style>