<template>
  <teleport to="body">
    <transition name="yo-modal">
      <div class="yo-modal-bg" v-if="props.visible" @click.self="closeOnClickModal && close()">
        <main :style="{
          width: props.width
        }" class="yo-modal">
          <button
            v-if="props.showClose"
            class="yo-modal-close"
            type="button"
            aria-label="close"
            data-test="modal-close-button"
            @click="close"
          >
            <yo-icon-close />
          </button>
          <header class="yo-modal-header">
            <span class="yo-modal-header-title">{{title}}</span>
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
import {withDefaults, watch, onUnmounted} from "vue";
import { YoIconClose } from "./yo-icon";
import { overlayStack, type OverlayItem } from "../utils/overlayStack";


const props=withDefaults(defineProps<{
  visible: boolean;
  title?: string;
  width?: string;
  showClose?: boolean;
  closeOnClickModal?: boolean;
  closeOnEsc?: boolean;
}>(),{
  "visible": false,
  title: "",
  width: undefined,
  showClose: true,
  closeOnClickModal: true,
  closeOnEsc: true
});

const emits=defineEmits<{
  "update:visible": [val:boolean]
}>();

const close=()=>{
  emits("update:visible",false);
}

// ESC 关闭由 overlayStack 总控统一调度（LIFO），组件自身不监听键盘事件
let stackItem: OverlayItem | null = null;

watch(() => props.visible, (v) => {
  if (v) {
    if (props.closeOnEsc) {
      stackItem = { close };
      overlayStack.push(stackItem);
    }
  } else if (stackItem) {
    overlayStack.pop(stackItem);
    stackItem = null;
  }
}, { immediate: true });

onUnmounted(() => {
  if (stackItem) overlayStack.pop(stackItem);
});
</script>

<style lang="scss" scoped>

</style>
