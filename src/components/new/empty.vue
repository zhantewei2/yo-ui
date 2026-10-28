<template>
  <div class="yo-empty">
    <div class="yo-empty-img">
      <img v-if="isUrl" :src="img" :alt="props.type" />
      <div v-else class="yo-empty-svg" v-html="img"></div>
    </div>
    <div class="yo-empty-title">
      <slot>{{ props.description || (props.type === "error" ? "加载失败" : "暂无内容") }}</slot>
    </div>
    <div v-if="slots.action" class="yo-empty-action">
      <slot name="action"></slot>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, useSlots, withDefaults } from "vue";
import { yoGlobal } from "../../global";

const props = withDefaults(defineProps<{
  type?: "empty" | "error";
  description?: string;
}>(), {
  type: "empty",
  description: "",
});

const slots = useSlots();

const img = computed(() => props.type === "error" ? yoGlobal.errorImg : yoGlobal.emptyImg);
// 以 "<" 开头视为 SVG 源码，内联渲染以继承主题 CSS 变量；否则视为 URL
const isUrl = computed(() => !!img.value && !img.value.trim().startsWith("<"));
</script>
