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

## 样式类

- `.yo-card`: 卡片容器，带边框与圆角
- `.yo-card-header`: 卡片头部，底部带一条分隔线
- `.yo-card-body`: 卡片主体区块（普通 class，非组件）

## 特性

- 相邻卡片自动保持间距
- 边框颜色统一使用 `var(--color-after-border)`
- 圆角、内边距等在 `styles/_theme-vars.scss` 的 `$yo-card` map 中调整
