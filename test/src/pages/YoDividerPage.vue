<template>
  <div class="page">
    <h1 class="page-title">YoDivider 分割线</h1>
    <p class="lead">水平 / 垂直分割线，支持文字分割。</p>

    <yo-card>
      <yo-card-header>基础用法</yo-card-header>
      <div class="yo-card-body">
        <div>上方内容</div>
        <yo-divider />
        <div>下方内容</div>
      </div>
    </yo-card>

    <yo-card>
      <yo-card-header>文字分割</yo-card-header>
      <div class="yo-card-body">
        <yo-divider>章节一</yo-divider>
        <div>正文内容</div>
        <yo-divider>章节二</yo-divider>
      </div>
    </yo-card>

    <yo-card>
      <yo-card-header>垂直</yo-card-header>
      <div class="yo-card-body">
        <div class="row">
          <span>首页</span>
          <yo-divider vertical />
          <span>列表</span>
          <yo-divider vertical />
          <span>详情</span>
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
.row { display: flex; align-items: center; font-size: 14px; }
</style>
