<template>
  <div class="page">
    <h1 class="page-title">YoTag 标签</h1>
    <p class="lead">轻量标签，支持 color / closable。</p>

    <yo-card>
      <yo-card-header>颜色</yo-card-header>
      <div class="yo-card-body">
        <div class="variant-row">
          <yo-tag v-for="c in colors" :key="c" :color="c">{{ c }}</yo-tag>
        </div>
      </div>
    </yo-card>

    <yo-card>
      <yo-card-header>可关闭</yo-card-header>
      <div class="yo-card-body">
        <div class="variant-row">
          <yo-tag v-for="t in state.tags" :key="t" closable @close="remove(t)">{{ t }}</yo-tag>
          <span v-if="!state.tags.length" class="output">全部已关闭</span>
        </div>
        <div class="output" style="margin-top: 12px">最近关闭：{{ state.lastClosed || '无' }}</div>
      </div>
    </yo-card>
  </div>
</template>

<script setup lang="ts">
import { reactive } from 'vue'

const colors = ['primary', 'secondary', 'success', 'warn', 'error', 'gentle']

const state = reactive({
  tags: ['Vue', 'TypeScript', 'Vite'],
  lastClosed: '',
})

const remove = (t: string) => {
  state.lastClosed = t
  state.tags = state.tags.filter((x) => x !== t)
}
</script>

<style scoped>
.page { max-width: 720px; }
.page-title { font-size: 26px; font-weight: 700; margin: 0 0 8px; }
.lead { color: var(--color-font-content, #666); font-size: 14px; margin: 0 0 24px; }
.variant-row { display: flex; flex-wrap: wrap; gap: 12px; align-items: center; }
.output { font-size: 13px; color: var(--color-font-des, #889297); }
</style>
