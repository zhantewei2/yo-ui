<template>
  <button
    ref="elRef"
    type="button"
    class="yo-tab-btn"
    :class="active ? '__active' : ''"
    role="tab"
    :aria-selected="active"
    @click="select"
  >
    <slot></slot>
  </button>
</template>

<script setup lang="ts">
import { computed, inject, onBeforeUnmount, onMounted, ref } from "vue";

interface TabBtnsCtx {
  value: () => string | undefined;
  select: (val: string) => void;
  register: (val: string, el: HTMLElement) => void;
  unregister: (val: string) => void;
}

const props = defineProps<{
  value: string;
}>();

const ctx = inject<TabBtnsCtx>("yo-tab-btns");
if (!ctx) throw new Error("[yo-tab-btn] 必须放在 yo-tab-btns 内使用");

const elRef = ref<HTMLElement>();

const active = computed(() => ctx.value() === props.value);
const select = () => ctx.select(props.value);

onMounted(() => ctx.register(props.value, elRef.value!));
onBeforeUnmount(() => ctx.unregister(props.value));
</script>
