<script setup lang="ts">
/**
 * @author lwlianghehe@gmail.com
 * @date 2025/01/08
 */
import { ref, computed } from "vue";
import { ElDialog, ElButton, ElInput, ElForm, ElFormItem } from 'element-plus';
import { LatexData } from './types';

const props = withDefaults(defineProps<{
  modelValue?: boolean
  title?: string
  width?: string | number
  initialData?: LatexData
}>(), {
  modelValue: false,
  title: 'LaTeX',
  width: '500px',
  initialData: () => ({
    content: ''
  })
})

const emit = defineEmits<{
  (e: 'update:modelValue', value: boolean): void
  (e: 'confirm', data: LatexData): void
  (e: 'cancel'): void
}>()

const dialogVisible = computed({
  get: () => props.modelValue,
  set: (val: boolean) => {
    emit('update:modelValue', val)
  }
})

const formRef = ref()
const formData = ref<LatexData>({
  content: ''
})

// 表单验证规则
const rules = {
  content: [
    { required: true, message: '请输入LaTeX文本', trigger: 'blur' }
  ]
}

// 确认处理
const handleConfirm = async () => {
  try {
    await formRef.value.validate()
    emit('confirm', formData.value)
    dialogVisible.value = false
  } catch (error) {
    // 验证失败，不关闭对话框
  }
}

// 取消处理
const handleCancel = () => {
  emit('cancel')
  dialogVisible.value = false
  resetFormData()
}

// 重置表单数据
const resetFormData = () => {
  formData.value = {
    content: ''
  }
}

// 当对话框打开时重置数据
const handleOpen = () => {
  resetFormData()
  
  // 如果有初始数据，设置到表单
  if (props.initialData) {
    formData.value = { ...props.initialData }
  }
}
</script>

<template>
  <el-dialog
    v-model="dialogVisible"
    :title="title"
    :width="width"
    :close-on-click-modal="false"
    :close-on-press-escape="true"
    @open="handleOpen">
    
    <el-form
      ref="formRef"
      :model="formData"
      :rules="rules"
      label-width="0px">
      
      <el-form-item prop="content">
        <el-input
          v-model="formData.content"
          type="textarea"
          :rows="6"
          placeholder="请输入LaTeX文本"
          resize="none"
          clearable />
      </el-form-item>
    </el-form>
    
    <template #footer>
      <el-button @click="handleCancel">取消</el-button>
      <el-button type="primary" @click="handleConfirm">确定</el-button>
    </template>
  </el-dialog>
</template>

<style scoped>
.el-form-item {
  margin-bottom: 0;
}

.el-textarea {
  font-family: 'Courier New', Consolas, 'Liberation Mono', Menlo, monospace;
}

:deep(.el-textarea__inner) {
  font-family: 'Courier New', Consolas, 'Liberation Mono', Menlo, monospace;
  font-size: 14px;
  line-height: 1.5;
}

:deep(.el-input__wrapper) {
  border-radius: 4px;
}

:deep(.el-dialog__header) {
  padding: 20px 20px 10px 20px;
}

:deep(.el-dialog__body) {
  padding: 10px 20px 20px 20px;
}

:deep(.el-dialog__footer) {
  padding: 10px 20px 20px 20px;
  text-align: right;
}
</style>