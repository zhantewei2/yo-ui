<template>
  <div class="yo-loading" :class="{ '__block': props.block }">
    <span class="yo-loading-spinner"></span>
  </div>
</template>

<script setup lang="ts">
import { withDefaults } from "vue";

// block: card 级区域加载（居中大 spinner）；默认 inline：按钮级小 spinner
const props = withDefaults(defineProps<{
  block?: boolean;
}>(), {
  block: false,
});
</script>
