<template>
  <div class="yo-img-container" :ref="getContainer"
    :class="{
      __loading: state.loading,
      __success: state.loadEnd,
      __fail: state.loadFail,
      __intersection: state.inIntersection,
      __alwaysShow: props.noIntersection
    }"
   :style="{
    contain: state.contain,
    height: state.computedHeight,
    width: state.computedWidth
   }"
  >
    <img
      v-if="state.startLoad"
      @load="loadEnd"
      @error="loadFail"
      class="voyo-an-fadeIn0"
     :style="Object.assign({
      objectFit: props.mode,
      float: 'left',
      height:  '100%',
      width: '100%'
     },props.imgStyle)"
     :src="props.src" />
    <i v-if="state.loading"
       class="za za-loading voyo-an-loading _loading"
    ></i>
  </div>
</template>

<script lang="ts" setup>
import {reactive,onMounted,onUnmounted,withDefaults} from "vue";
import {imgObservable, type ObserverItem} from "../utils/imgUtils";


let containerEl:HTMLElement;
let watchItem: ObserverItem;

const state=reactive({
  loading: false,
  startLoad: false,
  loadFail: false,
  loadEnd: false,
  inIntersection: false,
  contain: "",
  computedHeight: "",
  computedWidth: ""
})


const props=withDefaults(defineProps<{
  src:string,
  noIntersection?: boolean; //不使用intersection
  mode?: "cover"| "contain" | "fill" |"none" |"scale-down",
  intersectionOperateShow?:boolean;  //通过intersection 控制是否显示， 适合固定高宽的图片
  computedContainer?: Array<"x"|"y">;
  imgStyle?:Record<string, string>;
}>(),{
  mode: "fill",
  computedContainer: ["x","y"] as any,
  imgStyle: {} as any,
  noIntersection: false
})

const getContainer=(el:any)=>containerEl=el;

const computedRect=(imgEl:HTMLElement)=>{
  if(props.computedContainer.includes("x")) state.computedWidth=imgEl.offsetWidth + "px";
  if(props.computedContainer.includes("y")) state.computedHeight=imgEl.offsetHeight + "px";
}

onMounted(()=>{
  setTimeout(()=>{
    if(!containerEl) return;
    if(!props.noIntersection) {
      watchItem = {
        el: containerEl,
        onEntryOnce: () => {
          state.startLoad = true;
          state.loading = true;
          state.loadEnd = false;
        },
        onEntry: (entry)=>{
          state.inIntersection=entry;
        }
      }
      imgObservable.watch(watchItem)
    }else{
      state.startLoad=true;
      state.loading = true;
      state.loadEnd = false;
    }
  })
})

onUnmounted(()=>{
  watchItem && imgObservable.unwatch(watchItem);
})

const loadEnd=(el:any)=>{
    state.loadEnd=true;
    state.loading=false;
    if(props.intersectionOperateShow){
      state.contain= "content";
      computedRect(el.target);
    }
}

const loadFail=()=>{
  state.loadFail=true;
  state.loading=false;
}


</script>

<style lang="scss">

</style>