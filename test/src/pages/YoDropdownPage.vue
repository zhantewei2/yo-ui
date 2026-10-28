<template>
  <div class="page">
    <h1 class="page-title">YoDropdown 下拉菜单</h1>
    <p class="lead">基于 teleport 渲染的下拉，支持 position / open / close 事件。</p>

    <yo-card>
      <yo-card-header>基础用法</yo-card-header>
      <div class="yo-card-body">
        <yo-dropdown
          position="bottom"
          @open="state.lastEvent = 'open'"
          @close="state.lastEvent = 'close'"
        >
          <yo-btn color="primary">点击展开</yo-btn>
          <template #content>
            <div class="yo-dropdown-item">菜单项 1</div>
            <div class="yo-dropdown-item">菜单项 2</div>
            <div class="yo-dropdown-item">菜单项 3</div>
          </template>
        </yo-dropdown>
        <div class="output">最近事件：{{ state.lastEvent || '-' }}</div>
      </div>
    </yo-card>

    <yo-card>
      <yo-card-header>position 切换</yo-card-header>
      <div class="yo-card-body">
        <div class="variant-row">
          <yo-dropdown v-for="p in positions" :key="p" :position="p">
            <yo-btn :color="p === state.color ? 'primary' : 'gentle'">{{ p }}</yo-btn>
            <template #content>
              <div class="yo-dropdown-item">{{ p }} 内容</div>
            </template>
          </yo-dropdown>
        </div>
      </div>
    </yo-card>

    <yo-card>
      <yo-card-header>preventContentClose</yo-card-header>
      <div class="yo-card-body">
        <yo-dropdown position="bottom" :prevent-content-close="true">
          <yo-btn color="warn">点击内容不关闭</yo-btn>
          <template #content>
            <div class="yo-dropdown-item">点我也不会关闭</div>
            <div class="yo-dropdown-item">点外面才会关闭</div>
          </template>
        </yo-dropdown>
      </div>
    </yo-card>
  </div>
</template>

<script setup lang="ts">
import { reactive } from 'vue'

const positions = ['top', 'bottom', 'left', 'right'] as const

const state = reactive({
  lastEvent: '',
  color: 'primary',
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
.variant-row {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  align-items: center;
}

.output {
  margin-top: 12px;
  font-size: 13px;
  color: var(--color-font-des, #889297);
}
</style>
