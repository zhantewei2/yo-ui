<template>
  <div class="yo-card-header">
    <slot name="left">
      <slot></slot>
    </slot>
    <div v-if="$slots.right" class="yo-card-header-right">
      <slot name="right"></slot>
    </div>
  </div>
</template>
