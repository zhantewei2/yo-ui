<template>
  <teleport to="body">
    <transition name="yo-drawer">
      <div v-if="props.visible" class="yo-drawer-mask" data-test="drawer-mask" @click.self="onMaskClick">
        <div class="yo-drawer" :class="placementClass" :style="panelStyle" role="dialog" data-test="drawer-panel">
          <header class="yo-drawer-header">
            <slot name="title">
              <span class="yo-drawer-title">{{ props.title }}</span>
            </slot>
            <button
              v-if="props.showClose"
              class="yo-drawer-close"
              type="button"
              aria-label="close"
              data-test="drawer-close-button"
              @click="close"
            >
              <yo-icon-close />
            </button>
          </header>
          <div class="yo-drawer-body" data-test="drawer-body">
            <slot></slot>
          </div>
          <footer v-if="slots.footer" class="yo-drawer-footer" data-test="drawer-footer">
            <slot name="footer"></slot>
          </footer>
        </div>
      </div>
    </transition>
  </teleport>
</template>

<script setup lang="ts">
import { computed, useSlots, watch, onUnmounted } from "vue";
import type { CSSProperties } from "vue";
import { YoIconClose } from "../yo-icon";
import { overlayStack, type OverlayItem } from "../../utils/overlayStack";

const props = withDefaults(defineProps<{
  visible: boolean;
  title?: string;
  placement?: "right" | "left" | "top" | "bottom";
  size?: string;
  showClose?: boolean;
  closeOnClickModal?: boolean;
  closeOnEsc?: boolean;
}>(), {
  visible: false,
  title: "",
  placement: "right",
  size: undefined,
  showClose: true,
  closeOnClickModal: true,
  closeOnEsc: true,
});

const emits = defineEmits<{
  "update:visible": [val: boolean];
}>();

const slots = useSlots();

const placementClass = computed(() => `__placement-${props.placement}`);

// size 语义随方向变化：left/right 作用于宽度，top/bottom 作用于高度
const panelStyle = computed((): CSSProperties => {
  if (!props.size) return {};
  return props.placement === "top" || props.placement === "bottom"
    ? { height: props.size }
    : { width: props.size };
});

const close = () => {
  emits("update:visible", false);
};

const onMaskClick = () => {
  if (props.closeOnClickModal) close();
};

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
