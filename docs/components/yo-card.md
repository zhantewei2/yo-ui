# YoCard 卡片组件

卡片容器，用于内容分组。

## 使用方式

```vue
<yo-card>
  <yo-card-header>标题</yo-card-header>
  <div class="yo-card-body">
    卡片内容
  </div>
</yo-card>
```

## Slots

| Slot | 说明 |
|---|---|
| `default` | 卡片内容 |

## YoCardHeader 卡片头部

`<yo-card-header>` 是独立的全局组件，头部内容分左右两区（`display: flex`，文字加粗）：

```vue
<yo-card>
  <yo-card-header>
    标题（默认 slot 在左侧）
    <template #right>
      <yo-btn type="pure">更多</yo-btn>
    </template>
  </yo-card-header>
  ...
</yo-card>
```

| 名称 | 说明 |
|---|---|
| 注册名 | `yo-card-header` |
| 导出名 | `YoCardHeader` |
| Props | 无 |
| Slots | `default` / `left` —— 左侧标题区（等价，二选一）；`right` —— 右侧操作区，自动推到最右 |

## 样式类

- `.yo-card`: 卡片容器，带边框与圆角
- `.yo-card-header`: 卡片头部，flex 布局，文字加粗
- `.yo-card-header-right`: 右侧区域，`margin-left: auto`
- `.yo-card-body`: 卡片主体区块（普通 class，非组件）

## 特性

- 相邻卡片自动保持间距
- 边框颜色统一使用 `var(--color-after-border)`
- 圆角、内边距等在 `styles/_theme-vars.scss` 的 `$yo-card` map 中调整
