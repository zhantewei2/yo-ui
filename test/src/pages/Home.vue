<template>
  <div class="home">
    <h1 class="page-title">yo-ui 组件预览</h1>
    <p class="lead">
      独立测试 package，使用 <code>file:..</code> 引用本地 <code>@voyo/yo-ui</code>。
      点击左侧导航或下方链接进入各组件预览页。
    </p>

    <section class="component-grid">
      <RouterLink
        v-for="item in components"
        :key="item.path"
        :to="item.path"
        class="component-card"
      >
        <div class="component-card-icon">
          <i :class="item.icon"></i>
        </div>
        <div class="component-card-name">{{ item.name }}</div>
        <div class="component-card-desc">{{ item.desc }}</div>
      </RouterLink>
    </section>
  </div>
</template>

<script setup lang="ts">
import { RouterLink } from 'vue-router'

const components = [
  { path: '/yo-btn', name: 'YoBtn', icon: 'fa-solid fa-square', desc: '按钮，支持波纹效果' },
  { path: '/yo-card', name: 'YoCard', icon: 'fa-regular fa-square-full', desc: '卡片容器（header / body）' },
  { path: '/yo-input', name: 'YoInput', icon: 'fa-solid fa-i-cursor', desc: '输入框' },
  { path: '/yo-checkbox', name: 'YoCheckbox', icon: 'fa-solid fa-check-square', desc: '复选框' },
  { path: '/yo-dropdown', name: 'YoDropdown', icon: 'fa-solid fa-caret-down', desc: '下拉菜单' },
  { path: '/yo-select', name: 'YoSelect', icon: 'fa-solid fa-list', desc: '下拉选择器（替代原生 select）' },
  { path: '/yo-select-cascader', name: 'YoSelectCascader', icon: 'fa-solid fa-sitemap', desc: '级联选择器（单选、支持筛选）' },
  { path: '/yo-table', name: 'YoTable', icon: 'fa-solid fa-table', desc: '数据表格，支持左右固定列' },
  { path: '/yo-modal', name: 'YoModal', icon: 'fa-regular fa-window-maximize', desc: '模态框' },
  { path: '/yo-toast', name: 'YoToast', icon: 'fa-solid fa-comment-dots', desc: '轻提示（命令式）' },
  { path: '/yo-snack', name: 'YoSnack', icon: 'fa-solid fa-bell', desc: '顶部 snackbar（命令式）' },
  { path: '/yo-img', name: 'YoImg', icon: 'fa-regular fa-image', desc: '懒加载图片' },
  { path: '/yo-confirm', name: 'YoConfirm', icon: 'fa-solid fa-circle-question', desc: '确认弹窗（命令式）' },
  { path: '/yo-switch', name: 'YoSwitch', icon: 'fa-solid fa-toggle-on', desc: '开关' },
  { path: '/yo-tag', name: 'YoTag', icon: 'fa-solid fa-tag', desc: '标签，支持关闭' },
  { path: '/yo-badge', name: 'YoBadge', icon: 'fa-solid fa-certificate', desc: '角标 / 红点' },
  { path: '/yo-divider', name: 'YoDivider', icon: 'fa-solid fa-grip-lines', desc: '分割线（水平 / 垂直）' },
  { path: '/yo-loading', name: 'YoLoading', icon: 'fa-solid fa-spinner', desc: '加载（inline / block）' },
  { path: '/yo-empty', name: 'YoEmpty', icon: 'fa-regular fa-folder-open', desc: '空状态 / 错误状态' },
  { path: '/yo-avatar', name: 'YoAvatar', icon: 'fa-regular fa-user', desc: '头像' },
  { path: '/yo-md-render', name: 'MdRender', icon: 'fa-solid fa-file-lines', desc: 'Markdown 渲染（流式输出）' },
  { path: '/yo-drawer', name: 'YoDrawer', icon: 'fa-solid fa-table-columns', desc: '抽屉（滑入滑出浮窗）' },
  { path: '/yo-icon', name: 'YoIcon', icon: 'fa-solid fa-icons', desc: '图标（SVG 组件 / 可换色）' },
  { path: '/yo-tab-btns', name: 'YoTabBtns', icon: 'fa-solid fa-toggle-off', desc: '分段按钮组（胶囊切换）' },
  { path: '/directives', name: 'Directives', icon: 'fa-solid fa-magic', desc: '指令（波纹 / 气泡 / 节流）' },
]
</script>

<style scoped>
.home {
  max-width: 1100px;
}
.page-title {
  font-size: 28px;
  font-weight: 700;
  margin: 0 0 12px;
  color: var(--color-font-title);
}
.lead {
  color: var(--color-font-content);
  font-size: 14px;
  margin: 0 0 32px;
  line-height: 1.6;
}
.lead code {
  background: var(--color-bg8);
  padding: 2px 6px;
  border-radius: 3px;
  font-family: monospace;
  font-size: 13px;
  color: var(--color-primary);
}
.component-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
  gap: 16px;
}
.component-card {
  background: var(--color-bg);
  border: 1px solid var(--color-after-border);
  border-radius: var(--radius-medium);
  padding: 20px;
  text-decoration: none;
  color: inherit;
  transition: all 0.15s ease;
  display: flex;
  flex-direction: column;
  gap: 8px;
}
.component-card:hover {
  border-color: var(--color-primary);
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.06);
}
.component-card-icon {
  width: 36px;
  height: 36px;
  background: var(--color-primary-gentle);
  border-radius: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--color-primary);
  font-size: 16px;
}
.component-card-name {
  font-size: 16px;
  font-weight: 600;
  color: var(--color-font-title);
  margin-top: 4px;
}
.component-card-desc {
  font-size: 13px;
  color: var(--color-font-des);
}
</style>
