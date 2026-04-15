<script setup>
import { nextTick, reactive, ref } from 'vue'
import { ElMessage } from 'element-plus'
import { createStudent, updateStudent } from '../../api/students'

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
  studentNo: '',
  name: '',
  email: '',
  className: '',
  status: true,
})

const rules = {
  studentNo: [{ required: true, message: '请输入学号', trigger: 'blur' }],
  name: [{ required: true, message: '请输入姓名', trigger: 'blur' }],
  email: [
    { required: true, message: '请输入邮箱', trigger: 'blur' },
    { type: 'email', message: '邮箱格式不正确', trigger: 'blur' },
  ],
  className: [{ required: true, message: '请输入班级', trigger: 'blur' }],
}

function resetForm() {
  formDataRef.id = null
  formDataRef.studentNo = ''
  formDataRef.name = ''
  formDataRef.email = ''
  formDataRef.className = ''
  formDataRef.status = true
}

async function openDialog(row) {
  const source = row ?? props.row
  modeRef.value = source ? 'edit' : 'create'
  resetForm()
  if (source) {
    formDataRef.id = source.id
    formDataRef.studentNo = source.studentNo
    formDataRef.name = source.name
    formDataRef.email = source.email
    formDataRef.className = source.className
    formDataRef.status = source.status
  }
  visibleRef.value = true
  await nextTick()
  formRef.value?.clearValidate?.()
}

defineExpose({ openDialog })

const titleText = () => (modeRef.value === 'create' ? '新增学生' : '编辑学生')

async function onSubmit() {
  await formRef.value?.validate?.()
  try {
    if (modeRef.value === 'create') {
      await createStudent({ ...formDataRef })
      ElMessage.success('新增成功（演示接口不持久化）')
    } else {
      await updateStudent(formDataRef.id, { ...formDataRef })
      ElMessage.success('保存成功（演示接口不持久化）')
    }
    visibleRef.value = false
    emit('refresh')
  } catch (e) {
    ElMessage.error(e?.message || '提交失败')
  }
}

function onClosed() {
  resetForm()
}
</script>

<template>
  <el-dialog
    v-model="visibleRef"
    :title="titleText()"
    width="520px"
    destroy-on-close
    @closed="onClosed"
  >
    <el-form ref="formRef" :model="formDataRef" :rules="rules" label-width="88px">
      <el-form-item label="学号" prop="studentNo">
        <el-input v-model="formDataRef.studentNo" placeholder="请输入学号" maxlength="32" show-word-limit />
      </el-form-item>
      <el-form-item label="姓名" prop="name">
        <el-input v-model="formDataRef.name" placeholder="请输入姓名" maxlength="32" />
      </el-form-item>
      <el-form-item label="邮箱" prop="email">
        <el-input v-model="formDataRef.email" placeholder="请输入邮箱" />
      </el-form-item>
      <el-form-item label="班级" prop="className">
        <el-input v-model="formDataRef.className" placeholder="请输入班级" maxlength="32" />
      </el-form-item>
      <el-form-item label="状态" prop="status">
        <el-switch v-model="formDataRef.status" active-text="在校" inactive-text="离校" />
      </el-form-item>
    </el-form>

    <template #footer>
      <el-button @click="visibleRef = false">取消</el-button>
      <el-button type="primary" @click="onSubmit">确定</el-button>
    </template>
  </el-dialog>
</template>

<style scoped>
/* 预留样式 */
</style>
