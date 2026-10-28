<template>
  <span class="yo-tag" :class="'__' + props.color">
    <slot></slot>
    <i
      v-if="props.closable"
      class="yui-icon yui-icon-close yo-tag-close"
      @click.stop="emits('close')"
    ></i>
  </span>
</template>

<script setup lang="ts">
import { withDefaults } from "vue";

const props = withDefaults(defineProps<{
  color?: string;
  closable?: boolean;
}>(), {
  color: "primary",
  closable: false,
});

const emits = defineEmits<{ close: [] }>();
</script>
