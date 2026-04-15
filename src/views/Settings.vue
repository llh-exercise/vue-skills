<script setup>
import { computed } from 'vue'
import { useAppStore } from '../stores/app'

const store = useAppStore()
const isCollapsed = computed(() => store.sidebarCollapsed)
</script>

<template>
  <el-breadcrumb separator="/" class="breadcrumb">
    <el-breadcrumb-item>设置</el-breadcrumb-item>
  </el-breadcrumb>

  <el-card shadow="never">
    <template #header>
      <div class="card-title">界面设置（示例）</div>
    </template>

    <el-form label-width="120px">
      <el-form-item label="侧边栏折叠">
        <el-switch :model-value="isCollapsed" @change="store.toggleSidebar()" />
      </el-form-item>
    </el-form>

    <el-alert
      type="info"
      :closable="false"
      show-icon
      title="这是一个通过 vue-router 渲染的模块页面示例。你可以继续在这里扩展更多模块。"
    />
  </el-card>
</template>

<style scoped>
.breadcrumb {
  margin-bottom: 12px;
}

.card-title {
  font-weight: 600;
}
</style>

