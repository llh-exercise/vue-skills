<script setup>
import { computed } from 'vue'
import { useAppStore } from './stores/app'
import { Avatar, Expand, Fold, HomeFilled, Reading, Setting } from '@element-plus/icons-vue'
import { useRoute, useRouter } from 'vue-router'

const store = useAppStore()
const isCollapsed = computed(() => store.sidebarCollapsed)

const route = useRoute()
const router = useRouter()

const activeMenu = computed(() => {
  return route.name ? String(route.name) : 'home'
})

const onMenuSelect = (index) => {
  // index 对应路由 name：home / students / novelCharacters / settings
  if (index === activeMenu.value) return
  router.push({ name: index }).catch(() => {})
}
</script>

<template>
  <el-container class="app-shell">
    <el-header class="app-header">
      <div class="header-left">
        <el-button link type="primary" @click="store.toggleSidebar()">
          <el-icon>
            <component :is="isCollapsed ? Expand : Fold" />
          </el-icon>
        </el-button>
        <div class="title">Vue Skills</div>
      </div>
      <div class="header-right">
        <el-tag effect="plain">Pinia + Axios + Element Plus</el-tag>
      </div>
    </el-header>

    <el-container>
      <el-aside class="app-aside" :width="isCollapsed ? '64px' : '220px'">
        <el-menu
          :collapse="isCollapsed"
          :default-active="activeMenu"
          :router="false"
          class="aside-menu"
          @select="onMenuSelect"
        >
          <el-menu-item index="home">
            <el-icon><HomeFilled /></el-icon>
            <template #title>首页</template>
          </el-menu-item>
          <el-menu-item index="students">
            <el-icon><Reading /></el-icon>
            <template #title>学生管理</template>
          </el-menu-item>
          <el-menu-item index="novelCharacters">
            <el-icon><Avatar /></el-icon>
            <template #title>小说人物</template>
          </el-menu-item>
          <el-menu-item index="settings">
            <el-icon><Setting /></el-icon>
            <template #title>设置</template>
          </el-menu-item>
        </el-menu>
      </el-aside>

      <el-main class="app-main">
        <router-view />
      </el-main>
    </el-container>
  </el-container>
</template>

<style scoped>
.app-shell {
  min-height: 100vh;
}

.app-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  border-bottom: 1px solid var(--el-border-color-light);
  background: #ffffff;
}

.header-left {
  display: flex;
  align-items: center;
  gap: 8px;
}

.title {
  font-weight: 700;
  letter-spacing: 0.2px;
}

.app-aside {
  background: #ffffff;
  border-right: 1px solid var(--el-border-color-light);
}

.aside-menu {
  border-right: none;
}

.app-main {
  padding: 16px;
}
</style>
