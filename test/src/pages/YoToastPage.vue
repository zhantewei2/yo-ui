<template>
  <div class="page">
    <h1 class="page-title">YoToast 轻提示</h1>
    <p class="lead">通过命令式 <code>toast(msg, duration)</code> 触发。</p>

    <yo-card>
      <yo-card-header>基础用法</yo-card-header>
      <div class="yo-card-body">
        <div class="variant-row">
          <yo-btn color="primary" @click="basic" data-test="toast-basic">默认 toast</yo-btn>
          <yo-btn color="success" @click="success">成功 toast</yo-btn>
          <yo-btn color="error" @click="error">错误 toast</yo-btn>
        </div>
      </div>
    </yo-card>

    <yo-card>
      <yo-card-header>duration 切换</yo-card-header>
      <div class="yo-card-body">
        <div class="row">
          <span class="label">duration (ms)</span>
          <input
            type="number"
            v-model.number="state.duration"
            min="500"
            step="500"
            data-test="toast-duration-input"
          />
          <yo-btn color="primary" @click="customDuration">触发</yo-btn>
        </div>
      </div>
    </yo-card>

    <yo-card>
      <yo-card-header>HTML 内容</yo-card-header>
      <div class="yo-card-body">
        <yo-btn color="warn" @click="htmlMsg">HTML toast</yo-btn>
      </div>
    </yo-card>

    <YoToastContainer />
  </div>
</template>

<script setup lang="ts">
import { reactive, h, defineComponent, onUnmounted } from 'vue'
import { toast, toastSuccess } from '../../../src'
import YoToastContainer from './_YoToastContainer.vue'

const state = reactive({
  duration: 2000,
})

const basic = () => {
  toast('这是一条普通提示')
}

const success = () => {
  toastSuccess('操作成功')
}

const error = () => {
  toast('<span style="color:#ee0a24">操作失败</span>', 3000)
}

const customDuration = () => {
  toast(`持续 ${state.duration}ms`, state.duration)
}

const htmlMsg = () => {
  toast('<b>加粗</b> + <i style="color:#2C698D">斜体</i>')
}
</script>

<style scoped>
.page {
  max-width: 720px;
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
.lead code {
  background: var(--color-bg8, rgb(248, 248, 248));
  padding: 2px 6px;
  border-radius: 3px;
  font-family: monospace;
  font-size: 13px;
}
.row {
  display: flex;
  align-items: center;
  gap: 12px;
}
.label {
  width: 110px;
  font-size: 13px;
  color: var(--color-font-des, #889297);
}
.variant-row {
  display: flex;
  gap: 10px;
  flex-wrap: wrap;
}
input[type='number'] {
  padding: 4px 8px;
  border: 1px solid var(--color-after-border, rgb(230, 230, 230));
  border-radius: var(--radius-base, 3px);
  width: 120px;
}
</style>
