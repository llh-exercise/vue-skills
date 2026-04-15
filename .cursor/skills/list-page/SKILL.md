---
name: list-page
title: 生成后台列表页
trigger: 列表页, 表格页, 用户管理, 角色管理
---

## 生成规则（必须严格遵守）
1. **生成两个独立文件**，结构如下：
   - 列表页：`src/views/模块名/index.vue`
   - 弹窗表单：`src/views/模块名/FormDialog.vue`
   - 两个文件必须分开，**弹窗不能写在列表页内**

2. **列表页 index.vue 包含**
   - 查询条件表单
   - ElTable 表格
   - ElPagination 分页
   - 新增、编辑、删除按钮
   - 引入并使用 FormDialog 弹窗组件
   - 编辑时向弹窗传递 row 参数
   - 弹窗关闭后刷新列表
   - 使用 ref 定义表格、分页、查询数据
   - 接口从 src/api 引入
   - 删除前确认
   - 操作成功使用 ElMessage 提示
   - 样式 scoped
   - 代码使用 <script setup>

3. **弹窗组件 FormDialog.vue 包含**
   - ElDialog 弹窗
   - ElForm 表单
   - 表单校验规则
   - 支持新增/编辑自动回显
   - 提交时调用新增/编辑接口
   - 提交成功后关闭弹窗并向外触发 refresh 事件
   - 通过 defineProps 接收 row
   - 通过 defineEmits 触发刷新
   - 样式 scoped
   - 代码使用 <script setup>

4. **组件通信规则**
   - 列表页调用 formRef.value.openDialog(row) 打开弹窗
   - 弹窗通过 @refresh 事件通知列表页刷新
   - 弹窗使用 defineExpose 暴露 openDialog