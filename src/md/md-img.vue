<template>
  <div class="yo-md-img-line flex-center">

    <div class="yo-md-img-container rel"
         :ref="getContainer"
         :class="{
           _error: state.imgError
         }"
         :title="state.imgError?props.src:''"
    >
      <img
          :ref="getImg"
          class="yo-md-img voyo-an-fadeIn0"
          :class="{
            'no-display': !state.displayImg
          }"
          :src="state.imgSrc" />
      <div v-if="state.imgLoading" class="yo-md-loading __small abs-center"></div>
    </div>
  </div>
</template>

<script setup lang="ts">
import {ref,watch,reactive,inject} from "vue";
import {MdRenderInjectKey, imgNatureProportion, calcImgStyleByProportion} from "./md-render-utils.js";
import type {InjectImgInfo, MdRenderInject} from "./md-render.types.js";
import {QueueRun} from "@ztwx/utils";

const state=reactive<{
  imgSrc: string;
  displayImg: boolean;
  imgLoading: boolean;
  imgWidth?: string;
  imgHeight?: string;
  imgError: boolean;
}>({
  imgSrc: "",
  displayImg: false,
  imgLoading: false,
  imgWidth: undefined,
  imgHeight: undefined,
  imgError: false,
})

const injectState=inject(MdRenderInjectKey) as MdRenderInject;
const failImg="fail_img.svg";
const queueRun=new QueueRun<number>(); //parent width;
const props=defineProps<{
  src: string;
  widthNature?: number;
  heightNature?: number;
}>();

let containerEl:HTMLElement;
let imgEl:HTMLElement;

const hasCalcSize=()=>(props.widthNature && props.heightNature) || (state.imgWidth && state.imgHeight);
const assignStateImgSize=({width,height}:{width:number,height:number})=>{
  state.imgWidth=width +"px";
  state.imgHeight=height +"px";

  //抢跑，先于vue赋值
  if(containerEl){
    containerEl.style.height=height+"px";
    containerEl.style.width=width+"px";
  }
  if(imgEl){
    imgEl.style.height=height+"px";
    imgEl.style.width=width+"px";
  }
}

let collectionImgInfo:InjectImgInfo|null=null;

watch(()=>props.src,async(v:string)=>{
  state.imgSrc=v;
  state.imgLoading=true;
  state.displayImg=false;
  state.imgError=false;
  if(hasCalcSize()) {
    const parentWidth=await queueRun.awaitPromise();
    assignStateImgSize(
        calcImgStyleByProportion(props.widthNature,props.heightNature,parentWidth)
    );
  }else{
    collectionImgInfo={
      url:v,
      loading: true
    }
    injectState.collectionImgInfo.push(collectionImgInfo);

  }
},{
  immediate: true
})


const getContainer=(el:HTMLElement) => {
  if(!el)return;
  containerEl=el;
  setTimeout(()=>{
    const parentElement=el.parentElement;
    if(parentElement)queueRun.end(parentElement.clientWidth);

  })
}

const getImg=(el:HTMLImageElement)=>{
  if(!el)return;
  imgEl=el;

  el.addEventListener("load",async()=>{
    const parentWidth=await queueRun.awaitPromise();
    if(state.imgSrc==failImg) return;
    if(!hasCalcSize()){
      assignStateImgSize(
          calcImgStyleByProportion(el.naturalWidth,el.naturalHeight,parentWidth)
      );
      if(collectionImgInfo){
        collectionImgInfo.widthNature= el.naturalWidth;
        collectionImgInfo.heightNature=el.naturalHeight;
        collectionImgInfo.success=true;
      }
    }
    state.displayImg=true;
    state.imgError=false;
    state.imgLoading=false;
  });

  el.addEventListener("error",()=>{
    state.imgSrc=failImg;
    state.displayImg=false;
    state.imgLoading=false;
    state.imgError=true;
    if(collectionImgInfo){
      collectionImgInfo.failure=true;
    }
  });
}

</script>

<style lang="scss" scoped>
</style>
