import { defineStore } from 'pinia'
import { api } from '../utils/http'

export const useAppStore = defineStore('app', {
  state: () => ({
    sidebarCollapsed: false,
    loading: false,
    sampleData: null,
    errorMessage: '',
  }),
  actions: {
    toggleSidebar() {
      this.sidebarCollapsed = !this.sidebarCollapsed
    },
    async fetchSampleData() {
      this.loading = true
      this.errorMessage = ''
      try {
        // 公开可访问的示例接口：用于演示 axios 调用与状态更新
        this.sampleData = await api.get('https://jsonplaceholder.typicode.com/todos/1')
      } catch (e) {
        this.errorMessage = e?.message || '请求失败'
        throw e
      } finally {
        this.loading = false
      }
    },
  },
})

