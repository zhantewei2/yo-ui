<template>
  <div class="page">
    <h1 class="page-title">YoImg 懒加载图片</h1>
    <p class="lead">基于 IntersectionObserver，支持 mode / noIntersection / computedContainer。</p>

    <yo-card>
      <yo-card-header>基础用法</yo-card-header>
      <div class="yo-card-body">
        <yo-img
          :src="state.src"
          style="width:300px;height:200px"
          :no-intersection="true"
        />
      </div>
    </yo-card>

    <yo-card>
      <yo-card-header>mode 切换</yo-card-header>
      <div class="yo-card-body">
        <div class="row">
          <span class="label">mode</span>
          <select v-model="state.mode" data-test="img-mode-select">
            <option v-for="m in modes" :key="m" :value="m">{{ m }}</option>
          </select>
        </div>
        <div class="img-grid">
          <yo-img
            v-for="m in modes"
            :key="m"
            :src="state.src"
            :mode="m"
            :no-intersection="true"
            :style="{ width: '160px', height: '120px', border: '1px solid #ccc' }"
          />
        </div>
      </div>
    </yo-card>

    <yo-card>
      <yo-card-header>noIntersection</yo-card-header>
      <div class="yo-card-body">
        <label class="check">
          <input type="checkbox" v-model="state.noIntersection" />
          noIntersection
        </label>
        <yo-img
          :src="state.src"
          :no-intersection="state.noIntersection"
          style="width:240px;height:160px"
        />
      </div>
    </yo-card>

    <yo-card>
      <yo-card-header>错误回退</yo-card-header>
      <div class="yo-card-body">
        <yo-img
          src="https://invalid.example.com/missing.png"
          :no-intersection="true"
          style="width:240px;height:160px"
        />
      </div>
    </yo-card>
  </div>
</template>

<script setup lang="ts">
import { reactive } from 'vue'

const modes = ['cover', 'contain', 'fill', 'none', 'scale-down'] as const

const state = reactive({
  src: 'https://picsum.photos/id/237/600/400',
  mode: 'fill' as typeof modes[number],
  noIntersection: false,
})
</script>

<style scoped>
.page {
  max-width: 800px;
}
.page-title {
  font-size: 26px;
  font-weight: 700;
  margin: 0 0 8px;
}
.lead {
  color: var(--color-font-content, #666);
  font-size: 14px;
  margin: 0 0 24px;
}
.row {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 12px;
}
.label {
  width: 60px;
  font-size: 13px;
  color: var(--color-font-des, #889297);
}
.img-grid {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
}
.check {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  font-size: 13px;
  margin-bottom: 12px;
}
select {
  padding: 4px 8px;
  border: 1px solid var(--color-after-border, rgb(230, 230, 230));
  border-radius: var(--radius-base, 3px);
}
</style>
