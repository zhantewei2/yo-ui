# yo-select 单元测试（4 个核心用例）

测试文件：`unit-tests/yo-select.spec.ts`（vitest + @vue/test-utils，节点用 `data-test` 定位）

- [x] 1. dropdown 暴露 open()/close()：调用后弹层开合（`state.show` 变化）
- [x] 2. 点击外部关闭：展开后点外部收起，触发一次 close
- [x] 3. 选中回显：点选项后 `update:modelValue` 为该 value，触发器显示其 label，弹层收起；disabled 选项点击无效
- [x] 4. 选中态高亮：仅当前 `modelValue` 对应选项高亮，变更后同步
