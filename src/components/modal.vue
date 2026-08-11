<template>
  <teleport to="body">
    <transition name="yo-modal">
      <div class="yo-modal-bg" v-if="props.visible">
        <main :style="{
          width: props.width
        }" class="yo-modal">
          <header class="flex-v-between yo-modal-header">
            <span class="yo-modal-header-title">{{title}}</span>
            <button class="yo-btn-icon __small" @click="close">
              <i class="za za-close"></i>
            </button>
          </header>
          <div>
            <slot></slot>
          </div>
        </main>
      </div>
    </transition>
  </teleport>
</template>

<script lang="ts" setup>
import {withDefaults} from "vue";


const props=withDefaults(defineProps<{
  visible: boolean;
  title?: string;
  width?: string;
}>(),{
  "visible": false,
  title: "",
  width: undefined
});

const emits=defineEmits<{
  "update:visible": [val:boolean]
}>();

const close=()=>{
  emits("update:visible",false);
}




</script>

<style lang="scss" scoped>

</style>