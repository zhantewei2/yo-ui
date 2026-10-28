<template>
  <div class="page">
    <h1 class="page-title">YoSnack Snackbar</h1>
    <p class="lead">通过命令式 <code>snack(message | params)</code> 触发，支持 warn / info / error 类型。</p>

    <yo-card>
      <yo-card-header>基础用法</yo-card-header>
      <div class="yo-card-body">
        <div class="variant-row">
          <yo-btn color="primary" @click="defaultSnack" data-test="snack-default">默认 snack</yo-btn>
          <yo-btn color="primary2" @click="infoSnack">info 类型</yo-btn>
          <yo-btn color="warn" @click="warnSnack">warn 类型</yo-btn>
          <yo-btn color="error" @click="errorSnack">error 类型</yo-btn>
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
          />
          <yo-btn color="primary" @click="customSnack">触发</yo-btn>
        </div>
      </div>
    </yo-card>

    <yo-card>
      <yo-card-header>Params 对象传参</yo-card-header>
      <div class="yo-card-body">
        <yo-btn color="gentle" @click="paramsSnack">对象参数</yo-btn>
      </div>
    </yo-card>

    <YoSnackContainer />
  </div>
</template>

<script setup lang="ts">
import { reactive } from 'vue'
import { snack } from '../../../src'
import YoSnackContainer from './_YoSnackContainer.vue'

const state = reactive({
  duration: 3500,
})

const defaultSnack = () => {
  snack('默认提示信息')
}

const infoSnack = () => {
  snack({ type: 'info', message: '信息提示' })
}

const warnSnack = () => {
  snack({ type: 'warn', message: '警告提示' })
}

const errorSnack = () => {
  snack({ type: 'error', message: '错误提示' })
}

const customSnack = () => {
  snack({ message: `持续 ${state.duration}ms`, duration: state.duration })
}

const paramsSnack = () => {
  snack({ type: 'info', message: '对象参数示例', duration: 4000 })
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
