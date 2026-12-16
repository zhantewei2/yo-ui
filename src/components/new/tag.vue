<template>
  <span class="yo-tag" :class="'__' + props.color">
    <slot></slot>
    <yo-icon-close
      v-if="props.closable"
      class="yo-tag-close"
      @click.stop="emits('close')"
    />
  </span>
</template>

<script setup lang="ts">
import { withDefaults } from "vue";
import { YoIconClose } from "../yo-icon";

const props = withDefaults(defineProps<{
  color?: string;
  closable?: boolean;
}>(), {
  color: "primary",
  closable: false,
});

const emits = defineEmits<{ close: [] }>();
</script>
