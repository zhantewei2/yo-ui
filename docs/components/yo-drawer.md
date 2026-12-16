# YoDrawer 抽屉组件

从屏幕边缘滑入/滑出的浮层面板，适合承载大表单等需要独立滚动与固定操作区的场景。

## 使用方式

```vue
<template>
  <yo-drawer v-model:visible="show" title="填写大表单" placement="right">
    <div class="form">
      <!-- 内容区可滚动 -->
    </div>

    <template #footer>
      <yo-btn @click="show = false">取消</yo-btn>
      <yo-btn color="primary" @click="show = false">提交</yo-btn>
    </template>
  </yo-drawer>
</template>

<script setup lang="ts">
import { ref } from 'vue'
const show = ref(false)
</script>
```

四个方向：

```html
<yo-drawer v-model:visible="show" placement="right">右侧滑入</yo-drawer>
<yo-drawer v-model:visible="show" placement="left">左侧滑入</yo-drawer>
<yo-drawer v-model:visible="show" placement="top">顶部滑入</yo-drawer>
<yo-drawer v-model:visible="show" placement="bottom">底部滑入</yo-drawer>
```

自定义尺寸（左右为宽度，上下为高度）：

```html
<yo-drawer v-model:visible="show" placement="right" size="480px">宽 480px</yo-drawer>
```

## Props

| Prop | 类型 | 默认值 | 说明 |
|---|---|---|---|
| `visible` | `boolean` | `false` | 是否显示，支持 `v-model:visible` |
| `title` | `string` | `""` | 标题文字，被 `title` 插槽覆盖 |
| `placement` | `'right' \| 'left' \| 'top' \| 'bottom'` | `'right'` | 滑入方向，同时决定尺寸语义 |
| `size` | `string` | - | 尺寸；`right`/`left` 为宽度，`top`/`bottom` 为高度；未传取各方向默认值 |
| `showClose` | `boolean` | `true` | 是否显示右上角关闭按钮 |
| `closeOnClickModal` | `boolean` | `true` | 点击遮罩是否关闭 |
| `closeOnEsc` | `boolean` | `true` | 是否允许 ESC 键关闭；受全局 overlay 栈调度，后打开的先关闭 |

## Events

| Event | 说明 |
|---|---|
| `update:visible` | 显示状态变化时触发，关闭时传 `false` |

## Slots

| Slot | 说明 |
|---|---|
| `default` | 抽屉主体内容（**唯一可滚动区域**） |
| `title` | 自定义标题内容，优先级高于 `title` prop |
| `footer` | 底部操作区，固定在面板底部，不随主体滚动；未提供时不渲染 footer 容器 |

## 结构

```
.yo-drawer-mask                  遮罩层
└─ .yo-drawer.__placement-*      面板本体
   ├─ .yo-drawer-header          标题 + 关闭按钮（不滚动）
   ├─ .yo-drawer-body            主体内容，overflow-y: auto（唯一滚动区）
   └─ .yo-drawer-footer          底部操作区（不滚动）
```

## 特性

- 面板 `role="dialog"`，关闭按钮带 `aria-label`
- 主体滚动、header / footer 固定，适合长表单
- 遮罩半透明 + 背景模糊，与 `yo-modal` 视觉一致
- 入场/离场为方向性滑入滑出动画
