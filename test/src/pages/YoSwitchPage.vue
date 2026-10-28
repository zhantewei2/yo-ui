<template>
  <div class="page">
    <h1 class="page-title">YoSwitch 开关</h1>
    <p class="lead">v-model 双向绑定，支持 color / disabled。</p>

    <yo-card>
      <yo-card-header>基础用法</yo-card-header>
      <div class="yo-card-body">
        <div class="row">
          <yo-switch v-model="state.on" data-test="switch-basic" />
          <span class="output">当前：{{ state.on }}</span>
        </div>
      </div>
    </yo-card>

    <yo-card>
      <yo-card-header>color</yo-card-header>
      <div class="yo-card-body">
        <div class="variant-row">
          <yo-switch v-for="c in colors" :key="c" v-model="state.map[c]" :color="c" />
        </div>
      </div>
    </yo-card>

    <yo-card>
      <yo-card-header>disabled</yo-card-header>
      <div class="yo-card-body">
        <div class="variant-row">
          <yo-switch :model-value="true" disabled />
          <yo-switch :model-value="false" disabled />
        </div>
      </div>
    </yo-card>
  </div>
</template>

<script setup lang="ts">
import { reactive } from 'vue'

const colors = ['primary', 'secondary', 'success', 'warn', 'error']

const state = reactive({
  on: true,
  map: { primary: true, secondary: false, success: true, warn: false, error: false } as Record<string, boolean>,
})
</script>

<style scoped>
.page { max-width: 720px; }
.page-title { font-size: 26px; font-weight: 700; margin: 0 0 8px; }
.lead { color: var(--color-font-content, #666); font-size: 14px; margin: 0 0 24px; }
.row { display: flex; align-items: center; gap: 12px; }
.variant-row { display: flex; flex-wrap: wrap; gap: 16px; align-items: center; }
.output { font-size: 13px; color: var(--color-font-des, #889297); }
</style>
