<template>
  <div class="page">
    <h1 class="page-title">YoAvatar 头像</h1>
    <p class="lead">图片头像，size 驱动尺寸，加载失败时回退到 slot 内容。</p>

    <yo-card>
      <yo-card-header>尺寸</yo-card-header>
      <div class="yo-card-body">
        <div class="variant-row">
          <yo-avatar v-for="s in sizes" :key="s" :size="s" :src="img" />
        </div>
        <div class="output">mini / small / now / medium / strong / large</div>
      </div>
    </yo-card>

    <yo-card>
      <yo-card-header>加载失败回退</yo-card-header>
      <div class="yo-card-body">
        <div class="variant-row">
          <yo-avatar src="https://broken.example/none.png" data-test="avatar-fallback">图</yo-avatar>
          <yo-avatar>yo</yo-avatar>
        </div>
      </div>
    </yo-card>
  </div>
</template>

<script setup lang="ts">
const sizes = ['mini', 'small', 'now', 'medium', 'strong', 'large']

// 离线可用的内联 SVG 占位头像
const img =
  'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 40"><rect width="40" height="40" rx="20" fill="%232C698D"/><circle cx="20" cy="15" r="7" fill="white"/><path d="M6 40c0-8 6-12 14-12s14 4 14 12" fill="white"/></svg>'
</script>

<style scoped>
.page { max-width: 720px; }
.page-title { font-size: 26px; font-weight: 700; margin: 0 0 8px; }
.lead { color: var(--color-font-content, #666); font-size: 14px; margin: 0 0 24px; }
.variant-row { display: flex; flex-wrap: wrap; gap: 16px; align-items: center; }
.output { margin-top: 12px; font-size: 13px; color: var(--color-font-des, #889297); }
</style>
