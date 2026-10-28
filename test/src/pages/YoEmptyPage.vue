<template>
  <div class="page">
    <h1 class="page-title">YoEmpty 空状态</h1>
    <p class="lead">
      card 级空状态 / 错误状态。默认插画来自 <code>yoGlobal.emptyImg / errorImg</code>（SVG 内联渲染，颜色随主题变量），
      使用方可直接覆盖为自定义 SVG 或图片 URL。
    </p>

    <yo-card>
      <yo-card-header>empty（默认）</yo-card-header>
      <div class="yo-card-body">
        <yo-empty data-test="empty-default" />
      </div>
    </yo-card>

    <yo-card>
      <yo-card-header>error</yo-card-header>
      <div class="yo-card-body">
        <yo-empty type="error" data-test="empty-error" />
      </div>
    </yo-card>

    <yo-card>
      <yo-card-header>自定义文案 + action</yo-card-header>
      <div class="yo-card-body">
        <yo-empty description="暂无订单记录">
          <yo-btn type="outline" size="small">去下单</yo-btn>
        </yo-empty>
      </div>
    </yo-card>

    <yo-card>
      <yo-card-header>action slot</yo-card-header>
      <div class="yo-card-body">
        <yo-empty type="error" description="网络连接失败">
          <template #action>
            <yo-btn size="small" @click="state.retried = true">重新加载</yo-btn>
          </template>
        </yo-empty>
        <div v-if="state.retried" class="output">已触发重新加载</div>
      </div>
    </yo-card>
  </div>
</template>

<script setup lang="ts">
import { reactive } from 'vue'

const state = reactive({ retried: false })
</script>

<style scoped>
.page { max-width: 720px; }
.page-title { font-size: 26px; font-weight: 700; margin: 0 0 8px; }
.lead { color: var(--color-font-content, #666); font-size: 14px; margin: 0 0 24px; line-height: 1.6; }
.lead code { background: var(--color-bg8); padding: 2px 6px; border-radius: 3px; font-size: 13px; color: var(--color-primary); }
.output { margin-top: 12px; font-size: 13px; color: var(--color-font-des, #889297); }
</style>
