<template>
  <div class="page">
    <h1 class="page-title">YoSelect 选择器</h1>
    <p class="lead">替代原生下拉框：yo-input 外观触发器 + teleport/fixed 同宽弹层，选项为 yo-option。</p>

    <yo-card>
      <yo-card-header>筛选模式 / 长列表滚动</yo-card-header>
      <div class="yo-card-body">
        <yo-select v-model="value9" filterable placeholder="请选择或输入筛选">
          <yo-option v-for="i in 20" :key="i" :value="`${i}`" :label="`选项 ${i}`" />
        </yo-select>
      </div>
    </yo-card>

    <yo-card>
      <yo-card-header>基础单选</yo-card-header>
      <div class="yo-card-body">
        <yo-select v-model="value" placeholder="请选择" @open="state.lastEvent = 'open'" @close="state.lastEvent = 'close'">
          <yo-option value="1" label="选项一" />
          <yo-option value="2" label="选项二" />
          <yo-option value="3" label="选项三" />
        </yo-select>
        <div class="output">value：{{ value || '-' }}｜最近事件：{{ state.lastEvent || '-' }}</div>
      </div>
    </yo-card>

    <yo-card>
      <yo-card-header>带 label / 禁用</yo-card-header>
      <div class="yo-card-body">
        <yo-select v-model="value2" label="城市" placeholder="请选择城市" style="width: 220px">
          <yo-option value="bj" label="北京" />
          <yo-option value="sh" label="上海" />
          <yo-option value="sz" label="深圳" disabled />
        </yo-select>
        <div style="height: 16px"></div>
        <yo-select v-model="value3" placeholder="禁用状态" disabled>
          <yo-option value="a" label="A" />
        </yo-select>
      </div>
    </yo-card>

    <yo-card>
      <yo-card-header>size 尺寸</yo-card-header>
      <div class="yo-card-body">
        <yo-select v-model="value5" size="mini" placeholder="mini">
          <yo-option value="1" label="选项一" />
        </yo-select>
        <yo-select v-model="value6" size="small" placeholder="small">
          <yo-option value="1" label="选项一" />
        </yo-select>
        <yo-select v-model="value7" size="strong" placeholder="strong">
          <yo-option value="1" label="选项一" />
        </yo-select>
        <yo-select v-model="value8" size="large" placeholder="large">
          <yo-option value="1" label="选项一" />
        </yo-select>
      </div>
    </yo-card>

    <yo-card>
      <yo-card-header>slot 自定义选项内容</yo-card-header>
      <div class="yo-card-body">
        <yo-select v-model="value4" placeholder="请选择">
          <yo-option value="admin">
            <span>管理员</span>
            <span style="color: var(--color-font-des); margin-left: 8px">admin</span>
          </yo-option>
          <yo-option value="user">普通用户</yo-option>
        </yo-select>
        <div class="output">value：{{ value4 || '-' }}</div>
      </div>
    </yo-card>

  </div>
</template>

<script setup lang="ts">
import { reactive, ref } from 'vue'

const value = ref('')
const value2 = ref('bj')
const value3 = ref('')
const value4 = ref('')
const value5 = ref('')
const value6 = ref('')
const value7 = ref('')
const value8 = ref('')
const value9 = ref('')

const state = reactive({
  lastEvent: '',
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
  color: var(--color-font-content);
  font-size: 14px;
  margin: 0 0 24px;
}
.output {
  margin-top: 12px;
  font-size: 13px;
  color: var(--color-font-des);
}
</style>
