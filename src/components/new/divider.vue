<template>
  <div v-if="props.vertical" class="yo-divider __vertical"></div>
  <div v-else class="yo-divider" :class="{ '__with-text': !!slots.default }">
    <span class="_line"></span>
    <span v-if="slots.default" class="_text"><slot></slot></span>
    <span v-if="slots.default" class="_line"></span>
  </div>
</template>

<script setup lang="ts">
import { useSlots, withDefaults } from "vue";

const props = withDefaults(defineProps<{
  vertical?: boolean;
}>(), {
  vertical: false,
});

const slots = useSlots();
</script>
