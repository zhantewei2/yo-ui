<template>
  <div class="page">
    <h1 class="page-title">YoModal 模态框</h1>
    <p class="lead">支持 v-model:visible / title / width / slot，默认右上角 pure 关闭按钮 + 点击遮罩关闭。</p>

    <yo-card>
      <yo-card-header>基础用法（默认：右上角关闭按钮 + 点击遮罩关闭）</yo-card-header>
      <div class="yo-card-body">
        <yo-btn color="primary" @click="state.show = true" data-test="modal-open-btn">打开模态框</yo-btn>
        <yo-modal v-model:visible="state.show" title="基础弹窗" width="420px">
          <p>这是弹窗内容区域。</p>
          <p>可点击右上角 × 或遮罩背景关闭。</p>
        </yo-modal>
      </div>
    </yo-card>

    <yo-card>
      <yo-card-header>关闭行为控制</yo-card-header>
      <div class="yo-card-body">
        <div class="variant-row">
          <yo-btn @click="state.showNoClose = true" data-test="modal-no-close-btn">隐藏关闭按钮</yo-btn>
          <yo-btn @click="state.showNoMask = true" data-test="modal-no-mask-btn">禁止点遮罩关闭</yo-btn>
          <yo-btn @click="state.showNone = true" data-test="modal-none-btn">两者都禁用</yo-btn>
        </div>
        <yo-modal
          v-model:visible="state.showNoClose"
          title="无关闭按钮"
          :show-close="false"
        >
          <p>show-close=false：右上角没有 ×，可点击遮罩背景关闭。</p>
        </yo-modal>
        <yo-modal
          v-model:visible="state.showNoMask"
          title="遮罩不可关闭"
          :close-on-click-modal="false"
        >
          <p>close-on-click-modal=false：点击遮罩不会关闭，只能用右上角 ×。</p>
        </yo-modal>
        <yo-modal
          v-model:visible="state.showNone"
          title="两者都禁用"
          :show-close="false"
          :close-on-click-modal="false"
        >
          <p>两者都禁用后，只能通过代码（v-model）关闭，试试点遮罩或找 ×。</p>
          <div style="text-align:right;margin-top:16px">
            <yo-btn color="primary" @click="state.showNone = false">代码关闭</yo-btn>
          </div>
        </yo-modal>
      </div>
    </yo-card>

    <yo-card>
      <yo-card-header>ESC 键关闭（默认开启，可禁用）</yo-card-header>
      <div class="yo-card-body">
        <div class="variant-row">
          <yo-btn @click="state.showEsc = true">默认 ESC 可关闭</yo-btn>
          <yo-btn @click="state.showNoEsc = true">禁用 ESC 关闭</yo-btn>
        </div>
        <yo-modal v-model:visible="state.showEsc" title="ESC 关闭">
          <p>按 ESC 键即可关闭。</p>
        </yo-modal>
        <yo-modal v-model:visible="state.showNoEsc" title="ESC 已禁用" :close-on-esc="false">
          <p>close-on-esc=false：按 ESC 不会关闭，只能点 × 或遮罩。</p>
        </yo-modal>
      </div>
    </yo-card>

    <yo-card>
      <yo-card-header>width 切换</yo-card-header>
      <div class="yo-card-body">
        <div class="variant-row">
          <yo-btn v-for="w in widths" :key="w" @click="openWithWidth(w)">宽度 {{ w }}</yo-btn>
        </div>
        <yo-modal v-model:visible="state.showW" :title="`宽度 ${state.width}`" :width="state.width">
          <p>当前宽度：{{ state.width }}</p>
        </yo-modal>
      </div>
    </yo-card>

    <yo-card>
      <yo-card-header>Slot 内容</yo-card-header>
      <div class="yo-card-body">
        <yo-btn color="warn" @click="state.showSlot = true">打开自定义内容</yo-btn>
        <yo-modal v-model:visible="state.showSlot" title="自定义 slot">
          <ul>
            <li>列表项 A</li>
            <li>列表项 B</li>
            <li>列表项 C</li>
          </ul>
          <div style="text-align:right;margin-top:16px">
            <yo-btn color="primary" @click="state.showSlot = false">确认</yo-btn>
          </div>
        </yo-modal>
      </div>
    </yo-card>
  </div>
</template>

<script setup lang="ts">
import { reactive } from 'vue'

const widths = ['320px', '420px', '560px', '720px']

const state = reactive({
  show: false,
  showW: false,
  showSlot: false,
  showNoClose: false,
  showNoMask: false,
  showNone: false,
  showEsc: false,
  showNoEsc: false,
  width: '420px',
})

const openWithWidth = (w: string) => {
  state.width = w
  state.showW = true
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
  color: var(--color-font-content);
  font-size: 14px;
  margin: 0 0 24px;
}
.variant-row {
  display: flex;
  gap: 10px;
  flex-wrap: wrap;
}
</style>
