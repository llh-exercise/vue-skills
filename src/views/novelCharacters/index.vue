<script setup>
import { ref } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import { fetchNovelCharactersPage, deleteNovelCharacter } from '../../api/novelCharacters'
import FormDialog from './FormDialog.vue'

const queryRef = ref({
  keyword: '',
})

const pagerRef = ref({
  page: 1,
  pageSize: 10,
  total: 0,
})

const tableDataRef = ref([])
const loadingRef = ref(false)
const formDialogRef = ref(null)

const roleLabel = (v) => {
  if (v === 'protagonist') return '主角'
  if (v === 'supporting') return '配角'
  if (v === 'antagonist') return '反派'
  return v || '-'
}

const loadList = async () => {
  loadingRef.value = true
  try {
    const { items, total } = await fetchNovelCharactersPage({
      page: pagerRef.value.page,
      pageSize: pagerRef.value.pageSize,
      keyword: queryRef.value.keyword,
    })
    tableDataRef.value = items
    pagerRef.value.total = total
  } finally {
    loadingRef.value = false
  }
}

const onSearch = () => {
  pagerRef.value.page = 1
  loadList().catch((e) => ElMessage.error(e?.message || '加载失败'))
}

const onReset = () => {
  queryRef.value.keyword = ''
  pagerRef.value.page = 1
  loadList().catch((e) => ElMessage.error(e?.message || '加载失败'))
}

const onAdd = () => {
  formDialogRef.value?.openDialog(null)
}

const onEdit = (row) => {
  formDialogRef.value?.openDialog(row)
}

const onDelete = async (row) => {
  await ElMessageBox.confirm(`确定删除人物「${row.name}」吗？`, '删除确认', {
    type: 'warning',
    confirmButtonText: '删除',
    cancelButtonText: '取消',
  })
  await deleteNovelCharacter(row.id)
  ElMessage.success('删除成功（演示接口不持久化）')
  await loadList()
}

const onFormRefresh = () => {
  loadList().catch((e) => ElMessage.error(e?.message || '加载失败'))
}

loadList().catch((e) => ElMessage.error(e?.message || '加载失败'))
</script>

<template>
  <el-breadcrumb separator="/" class="breadcrumb">
    <el-breadcrumb-item>小说人物</el-breadcrumb-item>
  </el-breadcrumb>

  <el-card shadow="never" class="card">
    <template #header>
      <div class="card-title">查询</div>
    </template>
    <el-form :inline="true" label-width="72px">
      <el-form-item label="关键词">
        <el-input
          v-model="queryRef.keyword"
          placeholder="人物 / 作品 / 简介"
          clearable
          style="width: 260px"
          @keyup.enter="onSearch"
        />
      </el-form-item>
      <el-form-item>
        <el-button type="primary" @click="onSearch">查询</el-button>
        <el-button @click="onReset">重置</el-button>
        <el-button type="success" @click="onAdd">新增</el-button>
      </el-form-item>
    </el-form>
  </el-card>

  <el-card shadow="never" class="card">
    <template #header>
      <div class="card-title">人物列表</div>
    </template>

    <el-table :data="tableDataRef" v-loading="loadingRef" border height="520">
      <el-table-column prop="name" label="人物名称" min-width="160" show-overflow-tooltip />
      <el-table-column prop="novelTitle" label="作品" width="160" show-overflow-tooltip />
      <el-table-column label="角色类型" width="100">
        <template #default="{ row }">
          {{ roleLabel(row.role) }}
        </template>
      </el-table-column>
      <el-table-column prop="desc" label="简介" min-width="220" show-overflow-tooltip />
      <el-table-column label="存活" width="90">
        <template #default="{ row }">
          <el-tag :type="row.alive ? 'success' : 'info'">
            {{ row.alive ? '存活' : '退场' }}
          </el-tag>
        </template>
      </el-table-column>
      <el-table-column label="操作" width="180" fixed="right">
        <template #default="{ row }">
          <el-button link type="primary" @click="onEdit(row)">编辑</el-button>
          <el-button link type="danger" @click="onDelete(row)">删除</el-button>
        </template>
      </el-table-column>
    </el-table>

    <div class="pager">
      <el-pagination
        v-model:current-page="pagerRef.page"
        v-model:page-size="pagerRef.pageSize"
        :total="pagerRef.total"
        layout="total, sizes, prev, pager, next, jumper"
        :page-sizes="[10, 20, 50, 100]"
        @size-change="loadList"
        @current-change="loadList"
      />
    </div>
  </el-card>

  <FormDialog ref="formDialogRef" @refresh="onFormRefresh" />
</template>

<style scoped>
.breadcrumb {
  margin-bottom: 12px;
}
.card {
  margin-bottom: 12px;
}
.card-title {
  font-weight: 600;
}
.pager {
  display: flex;
  justify-content: flex-end;
  margin-top: 12px;
}
</style>
