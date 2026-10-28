<template>
  <div class="page">
    <h1 class="page-title">YoBadge 角标</h1>
    <p class="lead">包裹任意元素显示数量角标或红点，独立使用时直接展示。</p>

    <yo-card>
      <yo-card-header>基础用法</yo-card-header>
      <div class="yo-card-body">
        <div class="variant-row">
          <yo-badge :value="6"><yo-btn type="outline">消息</yo-btn></yo-badge>
          <yo-badge :value="120" :max="99"><yo-btn type="outline">通知</yo-btn></yo-badge>
          <yo-badge dot><yo-btn type="outline">红点</yo-btn></yo-badge>
          <yo-badge :value="0"><yo-btn type="outline">无角标(value=0)</yo-btn></yo-badge>
        </div>
      </div>
    </yo-card>

    <yo-card>
      <yo-card-header>独立使用</yo-card-header>
      <div class="yo-card-body">
        <div class="variant-row">
          <yo-badge :value="5" />
          <yo-badge :value="32" />
        </div>
      </div>
    </yo-card>
  </div>
</template>

<script setup lang="ts">
</script>

<style scoped>
.page { max-width: 720px; }
.page-title { font-size: 26px; font-weight: 700; margin: 0 0 8px; }
.lead { color: var(--color-font-content, #666); font-size: 14px; margin: 0 0 24px; }
.variant-row { display: flex; flex-wrap: wrap; gap: 28px; align-items: center; }
</style>
