<template>
  <div class="page">
    <h1 class="page-title">YoTable 表格</h1>
    <p class="lead">列定义与数据行分离，支持横向滚动及左右固定列。</p>

    <yo-card>
      <yo-card-header>左右固定列</yo-card-header>
      <div class="yo-card-body">
        <yo-table>
          <template #columns>
            <yo-table-column prop="id" label="ID" :width="80" fixed="left" />
            <yo-table-column prop="name" label="姓名" :width="140" fixed="left" />
            <yo-table-column prop="department" label="部门" :width="180" />
            <yo-table-column prop="role" label="职位" :width="180" />
            <yo-table-column prop="email" label="邮箱" :width="240" />
            <yo-table-column prop="phone" label="电话" :width="180" />
            <yo-table-column prop="address" label="地址" :width="280" />
            <yo-table-column prop="status" label="状态" :width="120" fixed="right" />
          </template>
          <yo-table-row v-for="row in rows" :key="row.id" :data="row" />
        </yo-table>
      </div>
    </yo-card>
  </div>
</template>

<script setup lang="ts">
const rows = [
  { id: 1, name: '张明', department: '产品部', role: '产品经理', email: 'zhangming@example.com', phone: '13800000001', address: '北京市海淀区', status: '在职' },
  { id: 2, name: '李华', department: '研发部', role: '前端工程师', email: 'lihua@example.com', phone: '13800000002', address: '上海市浦东新区', status: '在职' },
  { id: 3, name: '王芳', department: '设计部', role: 'UI 设计师', email: 'wangfang@example.com', phone: '13800000003', address: '广州市天河区', status: '休假' },
  { id: 4, name: '赵强', department: '研发部', role: '后端工程师', email: 'zhaoqiang@example.com', phone: '13800000004', address: '深圳市南山区', status: '在职' },
  { id: 5, name: '陈静', department: '运营部', role: '运营专员', email: 'chenjing@example.com', phone: '13800000005', address: '杭州市西湖区', status: '离职' },
]
</script>

<style scoped>
.page {
  max-width: 1000px;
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
</style>
