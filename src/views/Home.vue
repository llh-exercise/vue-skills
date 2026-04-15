<script setup>
import { onMounted } from 'vue'
import { useAppStore } from '../stores/app'

const store = useAppStore()

onMounted(() => {
  // 首次进入首页时拉一次数据，展示“首屏通过 router 渲染的模块内容”
  if (!store.sampleData && !store.loading) {
    store.fetchSampleData().catch(() => {})
  }
})
</script>

<template>
  <el-breadcrumb separator="/" class="breadcrumb">
    <el-breadcrumb-item>首页</el-breadcrumb-item>
    <el-breadcrumb-item>概览</el-breadcrumb-item>
  </el-breadcrumb>

  <el-row :gutter="12">
    <el-col :xs="24" :sm="12" :md="8">
      <el-card shadow="never">
        <template #header>
          <div class="card-title">快捷操作</div>
        </template>
        <div class="actions">
          <el-button type="primary" :loading="store.loading" @click="store.fetchSampleData()"
            >重新拉取示例数据</el-button
          >
          <el-button @click="store.toggleSidebar()">切换侧边栏</el-button>
        </div>
        <el-alert
          v-if="store.errorMessage"
          type="error"
          :closable="false"
          show-icon
          :title="store.errorMessage"
          class="mt12"
        />
      </el-card>
    </el-col>

    <el-col :xs="24" :sm="12" :md="16">
      <el-card shadow="never">
        <template #header>
          <div class="card-title">Axios 请求结果（示例）</div>
        </template>

        <el-skeleton :loading="store.loading" animated>
          <template #template>
            <el-skeleton-item variant="h3" style="width: 40%" />
            <el-skeleton-item variant="text" />
            <el-skeleton-item variant="text" />
            <el-skeleton-item variant="text" />
          </template>
          <template #default>
            <el-empty v-if="!store.sampleData" description="暂无数据" />
            <el-descriptions v-else :column="1" border>
              <el-descriptions-item label="userId">
                {{ store.sampleData.userId }}
              </el-descriptions-item>
              <el-descriptions-item label="id">
                {{ store.sampleData.id }}
              </el-descriptions-item>
              <el-descriptions-item label="title">
                {{ store.sampleData.title }}
              </el-descriptions-item>
              <el-descriptions-item label="completed">
                <el-tag :type="store.sampleData.completed ? 'success' : 'info'">
                  {{ store.sampleData.completed }}
                </el-tag>
              </el-descriptions-item>
            </el-descriptions>
          </template>
        </el-skeleton>
      </el-card>
    </el-col>
  </el-row>
</template>

<style scoped>
.breadcrumb {
  margin-bottom: 12px;
}

.card-title {
  font-weight: 600;
}

.actions {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.mt12 {
  margin-top: 12px;
}
</style>

