<template>
  <div class="yo-tab-btns" :class="`yo-tab-btns--${props.size}`" role="tablist">
    <div class="yo-tab-btns-indicator" :style="indicatorStyle" aria-hidden="true"></div>
    <slot></slot>
  </div>
</template>

<script setup lang="ts">
import { nextTick, onBeforeUnmount, onMounted, provide, ref, watch, withDefaults } from "vue";
import type { CSSProperties } from "vue";

export type YoTabBtnsSize = "mini" | "small" | "normal";

const props = withDefaults(defineProps<{
  modelValue?: string;
  size?: YoTabBtnsSize;
}>(), {
  size: "normal",
});

const emits = defineEmits<{
  "update:modelValue": [val: string];
}>();

// 分段元素登记：value -> el，供指示器定位
const tabEls = new Map<string, HTMLElement>();
const indicatorStyle = ref<CSSProperties>({});

// 指示器对齐当前选中的分段；首次挂载在首帧内完成，不会产生滑入动画
const moveIndicator = async () => {
  await nextTick();
  const el = props.modelValue !== undefined ? tabEls.get(props.modelValue) : undefined;
  indicatorStyle.value = el
    ? {
        opacity: "1",
        width: `${el.offsetWidth}px`,
        transform: `translateX(${el.offsetLeft}px)`,
      }
    : { opacity: "0" };
};

provide("yo-tab-btns", {
  value: () => props.modelValue,
  select: (val: string) => emits("update:modelValue", val),
  register: (val: string, el: HTMLElement) => tabEls.set(val, el),
  unregister: (val: string) => tabEls.delete(val),
});

watch(() => props.modelValue, moveIndicator);

onMounted(() => {
  moveIndicator();
  window.addEventListener("resize", moveIndicator);
});
onBeforeUnmount(() => window.removeEventListener("resize", moveIndicator));
</script>
