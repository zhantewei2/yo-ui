<template>
  <div class="yo-avatar" :class="sizeCls">
    <img v-if="props.src && !state.error" :src="props.src" :alt="props.alt" @error="state.error = true" />
    <slot v-else></slot>
  </div>
</template>

<script setup lang="ts">
import { computed, reactive, withDefaults } from "vue";

const props = withDefaults(defineProps<{
  src?: string;
  alt?: string;
  size?: "mini" | "small" | "now" | "medium" | "strong" | "large";
}>(), {
  src: "",
  alt: "",
  size: "now",
});

const state = reactive({ error: false });
const sizeCls = computed(() => "__size-" + props.size);
</script>
