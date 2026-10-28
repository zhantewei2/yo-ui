<template>
  <div class="page">
    <h1 class="page-title">YoConfirm 确认弹窗</h1>
    <p class="lead">通过命令式 <code>yoConfirm(params)</code> 触发，返回 Promise。</p>

    <yo-card>
      <yo-card-header>基础用法</yo-card-header>
      <div class="yo-card-body">
        <div class="variant-row">
          <yo-btn color="primary" @click="basic" data-test="confirm-basic">基础确认</yo-btn>
          <yo-btn color="error" @click="dangerConfirm">危险操作</yo-btn>
          <yo-btn color="warn" @click="customText">自定义文案</yo-btn>
        </div>
      </div>
    </yo-card>

    <yo-card>
      <yo-card-header>confirmType 切换</yo-card-header>
      <div class="yo-card-body">
        <div class="variant-row">
          <yo-btn v-for="t in confirmTypes" :key="t" :color="t" @click="confirmWithType(t)">
            {{ t }}
          </yo-btn>
        </div>
      </div>
    </yo-card>

    <yo-card>
      <yo-card-header>异步 cb</yo-card-header>
      <div class="yo-card-body">
        <yo-btn color="primary2" @click="asyncConfirm" data-test="confirm-async">异步操作</yo-btn>
        <div class="output">{{ state.log }}</div>
      </div>
    </yo-card>

    <yo-card>
      <yo-card-header>回调结果</yo-card-header>
      <div class="yo-card-body">
        <div class="output">最近结果：{{ state.lastResult || '-' }}</div>
        <div class="output">最近标题：{{ state.lastTitle || '-' }}</div>
      </div>
    </yo-card>

    <YoConfirmContainer />
  </div>
</template>

<script setup lang="ts">
import { reactive } from 'vue'
import { yoConfirm, type ColorType } from '../../../src'
import YoConfirmContainer from './_YoConfirmContainer.vue'

const confirmTypes: ColorType[] = ['primary', 'secondary', 'success', 'warn', 'error', 'gentle']

const state = reactive({
  log: '',
  lastResult: '',
  lastTitle: '',
})

const basic = () => {
  state.lastTitle = '基础确认'
  yoConfirm({
    title: '基础确认',
    html: '是否继续？',
    cb: async (v) => {
      state.lastResult = v ? '确认' : '取消'
    },
  })
}

const dangerConfirm = () => {
  state.lastTitle = '危险操作'
  yoConfirm({
    title: '危险操作',
    html: '<span style="color:#ee0a24">此操作不可撤销</span>',
    confirmText: '我已知晓',
    cancelText: '放弃',
    confirmType: 'error',
    cb: async (v) => {
      state.lastResult = v ? '已执行' : '已放弃'
    },
  })
}

const customText = () => {
  state.lastTitle = '自定义文案'
  yoConfirm({
    title: '自定义文案',
    html: '使用自定义按钮文案',
    confirmText: 'OK',
    cancelText: 'NO',
    cb: async (v) => {
      state.lastResult = v ? 'OK' : 'NO'
    },
  })
}

const confirmWithType = (type: ColorType) => {
  state.lastTitle = `${type} 按钮`
  yoConfirm({
    title: `${type} 按钮`,
    html: `按钮颜色：${type}`,
    confirmType: type,
    cb: async (v) => {
      state.lastResult = v ? `选择了 ${type}` : `取消 ${type}`
    },
  })
}

const asyncConfirm = async () => {
  state.log = '处理中...'
  state.lastTitle = '异步操作'
  yoConfirm({
    title: '异步操作',
    html: '点击确认后等待 1.5s',
    cb: async (v) => {
      if (v) {
        await new Promise((r) => setTimeout(r, 1500))
        state.log = '完成'
      } else {
        state.log = '已取消'
      }
    },
  })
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
.variant-row {
  display: flex;
  gap: 10px;
  flex-wrap: wrap;
}
.output {
  margin-top: 8px;
  font-size: 13px;
  color: var(--color-font-content, #666);
}
</style>
