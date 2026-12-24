<template>
  <div class="page">
    <h1 class="page-title">YoInput 输入框</h1>
    <p class="lead">支持 label / placeholder / v-model / prefix / suffix slot。</p>

    <yo-card>
      <yo-card-header>基础用法</yo-card-header>
      <div class="yo-card-body">
        <yo-input v-model="state.value" placeholder="请输入..." />
        <div class="output">值：{{ state.value }}</div>
      </div>
    </yo-card>

    <yo-card>
      <yo-card-header>label / placeholder</yo-card-header>
      <div class="yo-card-body">
        <div class="field">
          <yo-input v-model="state.value1" label="用户名" placeholder="请输入用户名" />
        </div>
        <div class="field">
          <yo-input v-model="state.value2" label="无 placeholder" />
        </div>
      </div>
    </yo-card>

    <yo-card>
      <yo-card-header>Prefix / Suffix slot 演示</yo-card-header>
      <div class="yo-card-body">
        <yo-input v-model="state.search" placeholder="搜索内容">
          <template #prefix>
            <i class="fa-solid fa-magnifying-glass"></i>
          </template>
          <template #suffix>
            <i class="fa-solid fa-magnifying-glass"></i>
          </template>
        </yo-input>
      </div>
    </yo-card>

    <yo-card>
      <yo-card-header>asBtn 模式</yo-card-header>
      <div class="yo-card-body">
        <yo-input v-model="state.btnVal" :as-btn="false" placeholder="普通输入" />
        <yo-input v-model="state.btnVal2" :as-btn="true" placeholder="按钮样式" />
        <div class="output">btnVal: {{ state.btnVal }}</div>
        <div class="output">btnVal2: {{ state.btnVal2 }}</div>
      </div>
    </yo-card>

    <yo-card>
      <yo-card-header>size 尺寸</yo-card-header>
      <div class="yo-card-body">
        <yo-input v-model="state.size1" size="mini" placeholder="mini" />
        <yo-input v-model="state.size2" size="small" placeholder="small" />
        <yo-input v-model="state.size3" size="now" placeholder="now" />
        <yo-input v-model="state.size4" size="medium" placeholder="medium" />
        <yo-input v-model="state.size5" size="strong" placeholder="strong" />
        <yo-input v-model="state.size6" size="large" clear placeholder="large + clear" />
      </div>
    </yo-card>

    <yo-card>
      <yo-card-header>clear 一键清空</yo-card-header>
      <div class="yo-card-body">
        <yo-input v-model="state.clearVal" clear placeholder="输入后出现清空按钮" data-test="input-clear" />
        <div class="output">clearVal: {{ state.clearVal }}</div>
      </div>
    </yo-card>

    <yo-card>
      <yo-card-header>type 原生类型</yo-card-header>
      <div class="yo-card-body">
        <div class="field">
          <yo-input v-model="state.typeNum" type="number" clear placeholder="type=number" />
        </div>
        <div class="field">
          <yo-input v-model="state.typePwd" type="password" placeholder="type=password" />
        </div>
        <div class="output">typeNum: {{ state.typeNum }}</div>
        <div class="output">typePwd: {{ state.typePwd }}</div>
      </div>
    </yo-card>

    <yo-card>
      <yo-card-header>linearBorder 炫彩边框</yo-card-header>
      <div class="yo-card-body">
        <yo-input v-model="state.linearVal" :linear-border="state.linearBorder" placeholder="炫彩流动边框（focus 时停流光变描边）" />
        <label class="check">
          <input type="checkbox" v-model="state.linearBorder" />
          开启炫彩边框
        </label>
        <yo-input v-model="state.colorVal" color="secondary" placeholder="focus 态 secondary 描边" />
      </div>
    </yo-card>

    <yo-card>
      <yo-card-header>Event</yo-card-header>
      <div class="yo-card-body">
        <yo-input v-model="state.eventVal" placeholder="focus 计数" data-test="input-event" />
        <div class="output">输入：{{ state.eventVal }}</div>
      </div>
    </yo-card>
  </div>
</template>

<script setup lang="ts">
import { reactive } from 'vue'

const state = reactive({
  value: '',
  value1: '',
  value2: '',
  search: '',
  btnVal: '',
  btnVal2: '',
  eventVal: '',
  clearVal: '',
  size1: '',
  size2: '',
  size3: '',
  size4: '',
  size5: '',
  size6: '',
  typeNum: '',
  typePwd: '',
  linearVal: '',
  linearBorder: true,
  colorVal: '',
})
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
  color: var(--color-font-content);
  font-size: 14px;
  margin: 0 0 24px;
}
.field {
  margin-bottom: 12px;
}
.output {
  margin-top: 12px;
  font-size: 13px;
  color: var(--color-font-des);
}
.check {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  margin-top: 12px;
  font-size: 13px;
  color: var(--color-font-content);
}
</style>
