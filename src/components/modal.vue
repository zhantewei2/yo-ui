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
            <i class="yui-icon yui-icon-close"></i>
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
import {withDefaults} from "vue";


const props=withDefaults(defineProps<{
  visible: boolean;
  title?: string;
  width?: string;
  showClose?: boolean;
  closeOnClickModal?: boolean;
}>(),{
  "visible": false,
  title: "",
  width: undefined,
  showClose: true,
  closeOnClickModal: true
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
