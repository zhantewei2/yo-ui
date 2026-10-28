<template>
  <div class="app-layout">
    <aside class="sidebar">
      <div class="sidebar-header">
        <div class="logo">yo-ui</div>
        <div class="subtitle">组件预览

          <i class="yui-icon yui-icon-close"> </i>
        </div>
      </div>
      <nav class="nav">
        <RouterLink to="/" class="nav-item" exact-active-class="active">
          <i class="fa-solid fa-house"></i>
          <span>首页</span>
        </RouterLink>
        <RouterLink to="/yo-btn" class="nav-item" active-class="active">
          <i class="fa-solid fa-square"></i>
          <span>YoBtn</span>
        </RouterLink>
        <RouterLink to="/yo-input" class="nav-item" active-class="active">
          <i class="fa-solid fa-i-cursor"></i>
          <span>YoInput</span>
        </RouterLink>
        <RouterLink to="/yo-checkbox" class="nav-item" active-class="active">
          <i class="fa-solid fa-check-square"></i>
          <span>YoCheckbox</span>
        </RouterLink>
        <RouterLink to="/yo-dropdown" class="nav-item" active-class="active">
          <i class="fa-solid fa-caret-down"></i>
          <span>YoDropdown</span>
        </RouterLink>
        <RouterLink to="/yo-select" class="nav-item" active-class="active">
          <i class="fa-solid fa-list"></i>
          <span>YoSelect</span>
        </RouterLink>
        <RouterLink to="/yo-modal" class="nav-item" active-class="active">
          <i class="fa-regular fa-window-maximize"></i>
          <span>YoModal</span>
        </RouterLink>
        <RouterLink to="/yo-toast" class="nav-item" active-class="active">
          <i class="fa-solid fa-comment-dots"></i>
          <span>YoToast</span>
        </RouterLink>
        <RouterLink to="/yo-snack" class="nav-item" active-class="active">
          <i class="fa-solid fa-bell"></i>
          <span>YoSnack</span>
        </RouterLink>
        <RouterLink to="/yo-img" class="nav-item" active-class="active">
          <i class="fa-regular fa-image"></i>
          <span>YoImg</span>
        </RouterLink>
        <RouterLink to="/yo-confirm" class="nav-item" active-class="active">
          <i class="fa-solid fa-circle-question"></i>
          <span>YoConfirm</span>
        </RouterLink>
        <RouterLink to="/yo-switch" class="nav-item" active-class="active">
          <i class="fa-solid fa-toggle-on"></i>
          <span>YoSwitch</span>
        </RouterLink>
        <RouterLink to="/yo-tag" class="nav-item" active-class="active">
          <i class="fa-solid fa-tag"></i>
          <span>YoTag</span>
        </RouterLink>
        <RouterLink to="/yo-badge" class="nav-item" active-class="active">
          <i class="fa-solid fa-certificate"></i>
          <span>YoBadge</span>
        </RouterLink>
        <RouterLink to="/yo-divider" class="nav-item" active-class="active">
          <i class="fa-solid fa-grip-lines"></i>
          <span>YoDivider</span>
        </RouterLink>
        <RouterLink to="/yo-loading" class="nav-item" active-class="active">
          <i class="fa-solid fa-spinner"></i>
          <span>YoLoading</span>
        </RouterLink>
        <RouterLink to="/yo-empty" class="nav-item" active-class="active">
          <i class="fa-regular fa-folder-open"></i>
          <span>YoEmpty</span>
        </RouterLink>
        <RouterLink to="/yo-avatar" class="nav-item" active-class="active">
          <i class="fa-regular fa-user"></i>
          <span>YoAvatar</span>
        </RouterLink>
        <RouterLink to="/directives" class="nav-item" active-class="active">
          <i class="fa-solid fa-magic"></i>
          <span>Directives</span>
        </RouterLink>
      </nav>
    </aside>
    <main class="content">
      <RouterView />
    </main>
  </div>
</template>

<script setup lang="ts">
import { RouterLink, RouterView } from 'vue-router'
</script>

<style scoped>
.app-layout {
  display: flex;
  min-height: 100vh;
}
.sidebar {
  width: 240px;
  background: var(--color-bg, white);
  border-right: 1px solid var(--color-after-border, rgb(230, 230, 230));
  display: flex;
  flex-direction: column;
  position: sticky;
  top: 0;
  height: 100vh;
  overflow-y: auto;
}
.sidebar-header {
  padding: 24px 20px 16px;
  border-bottom: 1px solid var(--color-after-border, rgb(230, 230, 230));
}
.logo {
  font-size: 22px;
  font-weight: 700;
  color: var(--color-primary, #2c698d);
}
.subtitle {
  font-size: 12px;
  color: var(--color-font-des, #889297);
  margin-top: 4px;
}
.nav {
  display: flex;
  flex-direction: column;
  padding: 8px 0;
}
.nav-item {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 10px 20px;
  color: var(--color-font-content, #666);
  text-decoration: none;
  font-size: 14px;
  transition: background 0.15s;
}
.nav-item:hover {
  background: var(--color-bg-hover, rgba(25, 25, 25, 0.06));
}
.nav-item.active {
  background: var(--color-primary-gentle, rgba(44, 105, 141, 0.15));
  color: var(--color-primary, #2c698d);
  font-weight: 600;
}
.nav-item i {
  width: 16px;
  text-align: center;
}
.content {
  flex: 1;
  padding: 32px 40px;
  overflow-x: auto;
}
</style>
