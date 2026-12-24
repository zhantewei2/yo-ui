import { createRouter, createWebHashHistory } from 'vue-router'
import type { RouteRecordRaw } from 'vue-router'

const routes: RouteRecordRaw[] = [
  { path: '/', name: 'home', component: () => import('./pages/Home.vue') },
  { path: '/yo-btn', name: 'yo-btn', component: () => import('./pages/YoBtnPage.vue') },
  { path: '/yo-card', name: 'yo-card', component: () => import('./pages/YoCardPage.vue') },
  { path: '/yo-input', name: 'yo-input', component: () => import('./pages/YoInputPage.vue') },
  { path: '/yo-checkbox', name: 'yo-checkbox', component: () => import('./pages/YoCheckboxPage.vue') },
  { path: '/yo-dropdown', name: 'yo-dropdown', component: () => import('./pages/YoDropdownPage.vue') },
  { path: '/yo-select', name: 'yo-select', component: () => import('./pages/YoSelectPage.vue') },
  { path: '/yo-select-cascader', name: 'yo-select-cascader', component: () => import('./pages/YoSelectCascaderPage.vue') },
  { path: '/yo-table', name: 'yo-table', component: () => import('./pages/YoTablePage.vue') },
  { path: '/yo-modal', name: 'yo-modal', component: () => import('./pages/YoModalPage.vue') },
  { path: '/yo-toast', name: 'yo-toast', component: () => import('./pages/YoToastPage.vue') },
  { path: '/yo-snack', name: 'yo-snack', component: () => import('./pages/YoSnackPage.vue') },
  { path: '/yo-img', name: 'yo-img', component: () => import('./pages/YoImgPage.vue') },
  { path: '/yo-confirm', name: 'yo-confirm', component: () => import('./pages/YoConfirmPage.vue') },
  { path: '/yo-switch', name: 'yo-switch', component: () => import('./pages/YoSwitchPage.vue') },
  { path: '/yo-tag', name: 'yo-tag', component: () => import('./pages/YoTagPage.vue') },
  { path: '/yo-badge', name: 'yo-badge', component: () => import('./pages/YoBadgePage.vue') },
  { path: '/yo-divider', name: 'yo-divider', component: () => import('./pages/YoDividerPage.vue') },
  { path: '/yo-loading', name: 'yo-loading', component: () => import('./pages/YoLoadingPage.vue') },
  { path: '/yo-empty', name: 'yo-empty', component: () => import('./pages/YoEmptyPage.vue') },
  { path: '/yo-avatar', name: 'yo-avatar', component: () => import('./pages/YoAvatarPage.vue') },
  { path: '/yo-md-render', name: 'yo-md-render', component: () => import('./pages/YoMdRenderPage.vue') },
  { path: '/yo-drawer', name: 'yo-drawer', component: () => import('./pages/YoDrawerPage.vue') },
  { path: '/yo-icon', name: 'yo-icon', component: () => import('./pages/YoIconPage.vue') },
  { path: '/yo-tab-btns', name: 'yo-tab-btns', component: () => import('./pages/YoTabBtnsPage.vue') },
  { path: '/directives', name: 'directives', component: () => import('./pages/DirectivesPage.vue') },
]

export const router = createRouter({
  history: createWebHashHistory(),
  routes,
})
