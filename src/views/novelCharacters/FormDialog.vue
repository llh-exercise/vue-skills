<script setup>
import { computed, nextTick, reactive, ref } from 'vue'
import { ElMessage } from 'element-plus'
import { createNovelCharacter, updateNovelCharacter } from '../../api/novelCharacters'

const props = defineProps({
  row: {
    type: Object,
    default: null,
  },
})

const emit = defineEmits(['refresh'])

const visibleRef = ref(false)
const modeRef = ref('create')
const formRef = ref(null)

const formDataRef = reactive({
  id: null,
  name: '',
  novelTitle: '',
  role: 'protagonist',
  desc: '',
  alive: true,
})

const rules = {
  name: [{ required: true, message: '请输入人物名称', trigger: 'blur' }],
  novelTitle: [{ required: true, message: '请输入作品名', trigger: 'blur' }],
  role: [{ required: true, message: '请选择角色类型', trigger: 'change' }],
  desc: [{ required: true, message: '请输入简介', trigger: 'blur' }],
}

const resetForm = () => {
  formDataRef.id = null
  formDataRef.name = ''
  formDataRef.novelTitle = ''
  formDataRef.role = 'protagonist'
  formDataRef.desc = ''
  formDataRef.alive = true
}

const openDialog = async (row) => {
  const source = row ?? props.row
  modeRef.value = source ? 'edit' : 'create'
  resetForm()
  if (source) {
    formDataRef.id = source.id
    formDataRef.name = source.name
    formDataRef.novelTitle = source.novelTitle
    formDataRef.role = source.role
    formDataRef.desc = source.desc
    formDataRef.alive = source.alive
  }
  visibleRef.value = true
  await nextTick()
  formRef.value?.clearValidate?.()
}

defineExpose({ openDialog })

const dialogTitle = computed(() => (modeRef.value === 'create' ? '新增人物' : '编辑人物'))

const onSubmit = async () => {
  await formRef.value?.validate?.()
  try {
    if (modeRef.value === 'create') {
      await createNovelCharacter({ ...formDataRef })
      ElMessage.success('新增成功（演示接口不持久化）')
    } else {
      await updateNovelCharacter(formDataRef.id, { ...formDataRef })
      ElMessage.success('保存成功（演示接口不持久化）')
    }
    visibleRef.value = false
    emit('refresh')
  } catch (e) {
    ElMessage.error(e?.message || '提交失败')
  }
}

const onClosed = () => {
  resetForm()
}
</script>

<template>
  <el-dialog
    v-model="visibleRef"
    :title="dialogTitle"
    width="560px"
    destroy-on-close
    @closed="onClosed"
  >
    <el-form ref="formRef" :model="formDataRef" :rules="rules" label-width="96px">
      <el-form-item label="人物名称" prop="name">
        <el-input v-model="formDataRef.name" placeholder="人物名称" maxlength="80" show-word-limit />
      </el-form-item>
      <el-form-item label="作品名" prop="novelTitle">
        <el-input v-model="formDataRef.novelTitle" placeholder="所属小说/作品" maxlength="80" />
      </el-form-item>
      <el-form-item label="角色类型" prop="role">
        <el-select v-model="formDataRef.role" placeholder="请选择" style="width: 100%">
          <el-option label="主角" value="protagonist" />
          <el-option label="配角" value="supporting" />
          <el-option label="反派" value="antagonist" />
        </el-select>
      </el-form-item>
      <el-form-item label="简介" prop="desc">
        <el-input v-model="formDataRef.desc" type="textarea" :rows="4" placeholder="人物简介" maxlength="500" show-word-limit />
      </el-form-item>
      <el-form-item label="存活" prop="alive">
        <el-switch v-model="formDataRef.alive" active-text="存活" inactive-text="退场" />
      </el-form-item>
    </el-form>

    <template #footer>
      <el-button @click="visibleRef = false">取消</el-button>
      <el-button type="primary" @click="onSubmit">确定</el-button>
    </template>
  </el-dialog>
</template>

<style scoped>
/* layout */
</style>
