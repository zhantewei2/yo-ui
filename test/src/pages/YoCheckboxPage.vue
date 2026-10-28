<template>
  <div class="page">
    <h1 class="page-title">YoCheckbox 复选框</h1>
    <p class="lead">基于 rippleRadio 实现，支持 color / disabled。</p>

    <yo-card>
      <yo-card-header>基础用法</yo-card-header>
      <div class="yo-card-body">
        <yo-checkbox v-model="state.checked" @update:modelValue="onChange">
          同意协议
        </yo-checkbox>
        <div class="output">勾选：{{ state.checked }}</div>
      </div>
    </yo-card>

    <yo-card>
      <yo-card-header>color 切换</yo-card-header>
      <div class="yo-card-body">
        <div class="row">
          <span class="label">color</span>
          <select v-model="state.color" data-test="checkbox-color-select">
            <option v-for="c in colors" :key="c" :value="c">{{ c }}</option>
          </select>
        </div>
        <div class="variant-row">
          <yo-checkbox v-for="c in colors" :key="c" :color="c" v-model="state.checkMap[c]">
            {{ c }}
          </yo-checkbox>
        </div>
      </div>
    </yo-card>

    <yo-card>
      <yo-card-header>disabled</yo-card-header>
      <div class="yo-card-body">
        <yo-checkbox :modelValue="true" disabled>已勾选且禁用</yo-checkbox>
        <yo-checkbox :modelValue="false" disabled>未勾选且禁用</yo-checkbox>
        <label class="check">
          <input type="checkbox" v-model="state.globalDisabled" />
          全部禁用
        </label>
        <yo-checkbox v-model="state.check2" :disabled="state.globalDisabled">动态禁用</yo-checkbox>
      </div>
    </yo-card>

    <yo-card>
      <yo-card-header>Slot 演示</yo-card-header>
      <div class="yo-card-body">
        <yo-checkbox v-model="state.slotChecked">
          <span style="color: var(--color-primary, #2c698d)">自定义文案 slot</span>
        </yo-checkbox>
      </div>
    </yo-card>
  </div>
</template>

<script setup lang="ts">
import { reactive } from 'vue'

const colors = ['primary', 'secondary', 'success', 'warn', 'error', 'gentle']

const state = reactive({
  checked: false,
  color: 'primary',
  globalDisabled: false,
  check2: true,
  slotChecked: false,
  checkMap: {} as Record<string, boolean>,
})

const onChange = (v: boolean) => {
  console.log('checkbox change:', v)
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
.variant-row {
  display: flex;
  flex-wrap: wrap;
  gap: 16px;
  align-items: center;
}
.check {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  font-size: 13px;
  margin-left: 12px;
}
.output {
  margin-top: 12px;
  font-size: 13px;
  color: var(--color-font-des, #889297);
}
select {
  padding: 4px 8px;
  border: 1px solid var(--color-after-border, rgb(230, 230, 230));
  border-radius: var(--radius-base, 3px);
}
</style>
