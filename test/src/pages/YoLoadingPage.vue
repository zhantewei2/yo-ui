<template>
  <div class="page">
    <h1 class="page-title">YoLoading 加载</h1>
    <p class="lead">两种形态：inline 小 spinner（按钮级）与 block 区域加载（card 级）。yo-btn 也内置 loading prop。</p>

    <yo-card>
      <yo-card-header>inline（按钮级）</yo-card-header>
      <div class="yo-card-body">
        <div class="row">
          <yo-loading />
          <span class="output">加载中…</span>
        </div>
      </div>
    </yo-card>

    <yo-card>
      <yo-card-header>block（card 级）</yo-card-header>
      <div class="yo-card-body">
        <yo-btn data-test="loading-block-btn" @click="loadBlock">加载区域数据</yo-btn>
        <div class="block-demo">
          <yo-loading v-if="state.blockLoading" block />
          <div v-else class="output">数据内容（加载完成）</div>
        </div>
      </div>
    </yo-card>

    <yo-card>
      <yo-card-header>按钮 loading</yo-card-header>
      <div class="yo-card-body">
        <div class="row">
          <yo-btn data-test="loading-btn" :loading="state.saving" @click="save">保存</yo-btn>
          <span class="output">点击后按钮进入 loading 并禁用 1.5s</span>
        </div>
      </div>
    </yo-card>
  </div>
</template>

<script setup lang="ts">
import { reactive } from 'vue'

const state = reactive({ blockLoading: false, saving: false })

const loadBlock = () => {
  state.blockLoading = true
  setTimeout(() => (state.blockLoading = false), 1500)
}

const save = () => {
  state.saving = true
  setTimeout(() => (state.saving = false), 1500)
}
</script>

<style scoped>
.page { max-width: 720px; }
.page-title { font-size: 26px; font-weight: 700; margin: 0 0 8px; }
.lead { color: var(--color-font-content, #666); font-size: 14px; margin: 0 0 24px; }
.row { display: flex; align-items: center; gap: 12px; }
.block-demo { margin-top: 16px; border: 1px solid var(--color-after-border); border-radius: var(--radius-base); }
.output { font-size: 13px; color: var(--color-font-des, #889297); }
</style>
