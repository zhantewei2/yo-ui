<template>
  <div class="page">
    <h1 class="page-title">指令 Directives</h1>
    <p class="lead">
      yo-ui 提供的交互增强指令：波纹、提示气泡、节流点击。
    </p>

    <!-- v-voyo-ripple -->
    <yo-card>
      <yo-card-header>v-voyo-ripple 波纹</yo-card-header>
      <div class="yo-card-body">
        <div class="variant-row">
          <button class="ripple-btn" v-voyo-ripple>默认浅色波纹</button>
          <button class="ripple-btn ripple-deep" v-voyo-ripple="{ deep: true }">
            深色波纹
          </button>
          <button class="ripple-btn" v-voyo-ripple="{ size: 40 }">
            指定 size=40
          </button>
          <button class="ripple-btn" v-voyo-ripple="{ autoSize: true }">
            autoSize
          </button>
          <button class="ripple-btn" v-voyo-ripple="{ disabled: true }">
            禁用波纹
          </button>
        </div>

        <p class="hint">
          提示：内部组件如 YoCheckbox 使用 <code>yo-ripple-radio</code> 实现波纹，
          业务侧统一用 <code>v-voyo-ripple</code> 指令即可。
        </p>
      </div>
    </yo-card>

    <!-- v-yo-tooltip -->
    <yo-card>
      <yo-card-header>v-yo-tooltip 提示气泡</yo-card-header>
      <div class="yo-card-body">
        <div class="variant-row">
          <button
            class="tip-btn"
            v-yo-tooltip="{ pos: 'top', message: '上方提示' }"
          >
            top
          </button>
          <button
            class="tip-btn"
            v-yo-tooltip="{ pos: 'bottom', message: '下方提示' }"
          >
            bottom
          </button>
          <button
            class="tip-btn"
            v-yo-tooltip="{ pos: 'left', message: '左侧提示' }"
          >
            left
          </button>
          <button
            class="tip-btn"
            v-yo-tooltip="{ pos: 'right', message: '右侧提示' }"
          >
            right
          </button>
        </div>
      </div>
    </yo-card>

    <!-- v-yo-throttle-click -->
    <yo-card>
      <yo-card-header>v-yo-throttle-click 节流点击</yo-card-header>
      <div class="yo-card-body">
        <div class="row">
          <span class="label">time</span>
          <input
            type="number"
            v-model.number="state.throttle"
            min="100"
            step="100"
            style="width: 100px"
          />
          <span class="ms">ms</span>
        </div>
        <div class="variant-row">
          <button
            class="throttle-btn"
            v-yo-throttle-click="{ time: state.throttle, handler: onThrottleTap }"
          >
            节流点击（{{ state.throttle }}ms）
          </button>
          <span class="counter">实际触发：{{ state.throttleCount }}</span>
          <button class="throttle-btn" @click="onNormalTap">普通 click</button>
          <span class="counter">实际触发：{{ state.normalCount }}</span>
        </div>
        <p class="hint">
          快速连点，节流按钮只在窗口结束时执行一次。
        </p>
      </div>
    </yo-card>
  </div>
</template>

<script setup lang="ts">
import { reactive } from 'vue'

const state = reactive({
  throttle: 500,
  throttleCount: 0,
  normalCount: 0,
})

const onThrottleTap = () => {
  state.throttleCount++
}

const onNormalTap = () => {
  state.normalCount++
}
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
.row {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 12px;
}
.label {
  font-size: 13px;
  color: var(--color-font-des, #889297);
  width: 50px;
}
.ms {
  font-size: 13px;
  color: var(--color-font-des, #889297);
}
.hint {
  margin: 12px 0 0;
  font-size: 12px;
  color: var(--color-font-des, #889297);
}
.hint code {
  background: var(--color-bg8, rgb(248, 248, 248));
  padding: 1px 6px;
  border-radius: 3px;
  font-family: monospace;
}
.counter {
  font-size: 13px;
  color: var(--color-primary, #2c698d);
}
button.ripple-btn,
button.tip-btn,
button.throttle-btn {
  padding: 8px 16px;
  border: 1px solid var(--color-after-border, rgb(200, 200, 200));
  background: white;
  border-radius: var(--radius-base, 3px);
  cursor: pointer;
  font-size: 14px;
  position: relative;
  overflow: hidden;
}
button.ripple-deep {
  background: var(--color-primary, #2c698d);
  color: white;
  border-color: var(--color-primary, #2c698d);
}
</style>
