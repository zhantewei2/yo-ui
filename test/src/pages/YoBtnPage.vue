<template>
  <div class="page">
    <h1 class="page-title">YoBtn 按钮</h1>
    <p class="lead">带波纹效果的按钮，支持 color / size / type / linear / block / disabled。</p>

    <yo-card>
      <yo-card-header>基础用法</yo-card-header>
      <div class="yo-card-body">
        <yo-btn @click="onClick">默认按钮</yo-btn>
      </div>
    </yo-card>

    <yo-card>
      <yo-card-header>color 切换</yo-card-header>
      <div class="yo-card-body">
        <div class="row">
          <span class="label">color</span>
          <yo-select v-model="state.color" data-test="btn-color-select" style="width: 140px">
            <yo-option v-for="c in colorOptions" :key="c" :value="c" :label="c" />
          </yo-select>
          <yo-btn :color="state.color" @click="onClick">{{ state.color }} 按钮</yo-btn>
        </div>
        <div class="variant-row">
          <yo-btn v-for="c in colorOptions" :key="c" :color="c" @click="onClick">{{ c }}</yo-btn>
        </div>
      </div>
    </yo-card>

    <yo-card>
      <yo-card-header>type 切换</yo-card-header>
      <div class="yo-card-body">
        <div class="row">
          <span class="label">type</span>
          <yo-select v-model="state.type" data-test="btn-type-select" style="width: 140px">
            <yo-option v-for="t in typeOptions" :key="t" :value="t" :label="t" />
          </yo-select>
          <yo-btn :type="state.type" :color="state.color" @click="onClick">{{ state.type }}</yo-btn>
        </div>
        <div class="variant-row">
          <yo-btn v-for="t in typeOptions" :key="t" :type="t" :color="state.color" @click="onClick">{{ t }}</yo-btn>
        </div>
      </div>
    </yo-card>

    <yo-card>
      <yo-card-header>linear 渐变</yo-card-header>
      <div class="yo-card-body">
        <div class="variant-row">
          <yo-btn linear dots @click="onClick">linear dots</yo-btn>
          <yo-btn linear @click="onClick">linear 纯渐变</yo-btn>
          <yo-btn linear dots round @click="onClick">linear dots round</yo-btn>
          <yo-btn linear dots :disabled="state.disabled" @click="onClick">linear disabled</yo-btn>
        </div>
        <div class="variant-row">
          <yo-btn dots @click="onClick">dots 默认</yo-btn>
          <yo-btn dots color="primary" @click="onClick">dots primary</yo-btn>
          <yo-btn dots style="--yo-btn-dots-color: rgba(0, 0, 0, .2)" color="primary" type="candy" @click="onClick">dots candy</yo-btn>
          <label class="check">
            <input type="checkbox" v-model="state.disabled" />
            禁用
          </label>
        </div>
      </div>
    </yo-card>

    <yo-card>
      <yo-card-header>size 切换</yo-card-header>
      <div class="yo-card-body">
        <div class="row">
          <span class="label">size</span>
          <yo-select v-model="state.size" data-test="btn-size-select" style="width: 140px">
            <yo-option v-for="s in sizeOptions" :key="s" :value="s" :label="s" />
          </yo-select>
          <yo-btn :size="state.size" :color="state.color" @click="onClick">{{ state.size }}</yo-btn>
        </div>
        <div class="variant-row">
          <yo-btn v-for="s in sizeOptions" :key="s" :size="s" :color="state.color" @click="onClick">{{ s }}</yo-btn>
        </div>
      </div>
    </yo-card>

    <yo-card>
      <yo-card-header>block / disabled</yo-card-header>
      <div class="yo-card-body">
        <yo-btn block :color="state.color" @click="onClick" style="margin-bottom: 12px">
          block 按钮（铺满父容器）
        </yo-btn>
        <div class="variant-row">
          <yo-btn :disabled="state.disabled" :color="state.color" @click="onClick">disabled 按钮</yo-btn>
          <label class="check">
            <input type="checkbox" v-model="state.disabled" />
            禁用
          </label>
        </div>
      </div>
    </yo-card>

    <yo-card>
      <yo-card-header>round 圆角胶囊</yo-card-header>
      <div class="yo-card-body">
        <div class="variant-row">
          <yo-btn round :color="state.color" @click="onClick">{{ state.color }} round</yo-btn>
          <yo-btn v-for="c in colorOptions" :key="'r-'+c" round :color="c" @click="onClick">{{ c }}</yo-btn>
          <yo-btn round type="outline" color="primary" @click="onClick">outline</yo-btn>
          <yo-btn round type="candy" color="success" @click="onClick">candy</yo-btn>
        </div>
      </div>
    </yo-card>

    <yo-card>
      <yo-card-header>icon 图标按钮</yo-card-header>
      <div class="yo-card-body">
        <div class="variant-row">
          <yo-btn icon v-for="s in sizeOptions" :key="'icon-'+s" :size="s" @click="onClick">
            <yo-icon-car />
          </yo-btn>
        </div>
        <div class="variant-row">
          <yo-btn icon v-for="c in colorOptions" :key="'icon-c-'+c" :color="c" @click="onClick">
            <yo-icon-car />
          </yo-btn>
          <yo-btn icon type="outline" @click="onClick"><yo-icon-close /></yo-btn>
          <yo-btn icon type="candy" color="success" @click="onClick"><yo-icon-check /></yo-btn>
          <yo-btn icon disabled @click="onClick"><yo-icon-car /></yo-btn>
        </div>
      </div>
    </yo-card>

    <yo-card>
      <yo-card-header>Slots 演示</yo-card-header>
      <div class="yo-card-body">
        <div class="variant-row">
          <yo-btn color="primary" @click="onClick">
            <yo-icon-car style="margin-right:6px" />
            带图标
          </yo-btn>
          <yo-btn color="success" @click="onClick">
            <span style="margin-right:6px">+1</span>
            自定义节点
          </yo-btn>
          <yo-btn color="warn" @click="onClick">
            <template #default>
              <span>slot-default</span>
            </template>
          </yo-btn>
        </div>
      </div>
    </yo-card>

    <yo-card>
      <yo-card-header>Event 演示</yo-card-header>
      <div class="yo-card-body">
        <yo-btn color="primary" @click="onClick" data-test="btn-event-trigger">
          点击计数
        </yo-btn>
        <span class="counter">点击次数：{{ state.count }}</span>
      </div>
    </yo-card>
  </div>
</template>

<script setup lang="ts">
import { reactive } from 'vue'
import { YoIconCar, YoIconCheck, YoIconClose } from '../../../src'

const colorOptions = ['dark', 'primary', 'secondary', 'success', 'warn', 'error', 'gentle']
const typeOptions = ['appear', 'outline', 'candy', 'pure']
const sizeOptions = ['mini', 'small', 'now', 'medium', 'strong', 'large']

const state = reactive({
  color: 'primary',
  type: 'appear',
  size: 'now',
  disabled: false,
  count: 0,
})

const onClick = () => {
  state.count++
}
</script>

<style scoped>
.page {
  max-width: 960px;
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
.row {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 12px;
}
.label {
  width: 60px;
  font-size: 13px;
  color: var(--color-font-des);
}
.variant-row {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  align-items: center;
}
.check {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  font-size: 13px;
  color: var(--color-font-content);
}
.counter {
  margin-left: 12px;
  font-size: 13px;
  color: var(--color-primary);
}
</style>
