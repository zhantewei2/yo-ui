<template>
  <yo-modal v-model:visible="state.show" :title="state.title" width="350px">
    <main v-html="state.html" class="my-4">
    </main>
    <footer class="text-right">
      <span class="mr-2">
        <yo-btn size="small" @click="close" type="candy" color="gentle">{{state.cancelText}}</yo-btn>
      </span>
      <yo-btn :color="state.confirmType" size="small" @click="confirm">{{state.confirmText}}</yo-btn>
    </footer>
  </yo-modal>
</template>

<script lang="ts" setup>
import {reactive} from "vue";
import {confirmSubject} from "../utils";

const state=reactive({
  show:false,
  html:"",
  loading:false,
  title: "",
  confirmText: "确认",
  cancelText: "取消",
  confirmType: "primary"
})

let cb:(v:boolean)=>Promise<void>;

const order=confirmSubject.subscribe(params=>{
  cb=params.cb;
  state.html=params.html;
  state.show=true;
  state.title=params.title;
  state.confirmText=params.confirmText||"确认";
  state.cancelText=params.cancelText||"取消";
  state.confirmType=params.confirmType || "primary";
})
const close=async()=>{
  state.show=false;
  state.loading=true;
  try {
    if (cb) await cb(false);
  }finally {
    state.loading=false;
  }
}
const confirm=async()=>{
  state.show=false;
  state.loading=true;
  try {
    if (cb) await cb(true);
  }finally {
    state.loading=false;
  }
}

</script>

<style lang="scss" scoped>

</style>