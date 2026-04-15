import { createRouter, createWebHistory } from 'vue-router'

const Home = () => import('../views/Home.vue')
const Settings = () => import('../views/Settings.vue')
const Students = () => import('../views/students/index.vue')
const NovelCharacters = () => import('../views/novelCharacters/index.vue')

export const router = createRouter({
  history: createWebHistory(),
  routes: [
    { path: '/', redirect: '/home' },
    { path: '/home', name: 'home', component: Home, meta: { title: '首页' } },
    { path: '/students', name: 'students', component: Students, meta: { title: '学生管理' } },
    {
      path: '/novel-characters',
      name: 'novelCharacters',
      component: NovelCharacters,
      meta: { title: '小说人物' },
    },
    { path: '/settings', name: 'settings', component: Settings, meta: { title: '设置' } },
  ],
})

