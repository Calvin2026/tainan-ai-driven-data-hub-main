<script setup lang="ts">
/**
 * @description 通用多行輸入框組件
 *
 * 功能包含：
 * - 多種尺寸變體 (small, medium, full)
 * - Label 標籤支援
 * - v-model 雙向綁定
 * - 錯誤狀態顯示
 * - 可調整行數
 * - 一致的 Glassmorphism 視覺風格
 *
 * @props size - 輸入框尺寸變體，預設 'medium'
 *   - small: 小尺寸輸入框
 *   - medium: 中等尺寸輸入框
 *   - full: 全寬輸入框
 *
 * @props label - 輸入框標籤文字
 *
 * @props placeholder - 輸入框佔位文字
 *
 * @props modelValue - v-model 綁定值
 *
 * @props disabled - 是否禁用輸入框
 *
 * @props id - 輸入框 ID，用於 label 關聯
 *
 * @props rows - 顯示的行數，預設 3
 *
 * @props error - 錯誤訊息文字
 *
 * @props required - 是否為必填欄位，為 true 時在 label 後顯示紅色 *
 *
 * @emits input - 輸入事件，參數為輸入值
 * @emits focus - 焦點事件，參數為 FocusEvent
 * @emits blur - 失焦事件，參數為 FocusEvent
 * @emits update:modelValue - 更新 modelValue 事件，參數為輸入值
 */
import { computed } from 'vue'

import AIDatasetErrorMessage from '@/components/AIDatasetErrorMessage/index.vue'
import { useStyles } from '@/components/AIDatasetTextarea/composables/useStyles'
import type {
  AIDatasetTextareaEmitTypes,
  AIDatasetTextareaPropTypes,
} from '@/components/AIDatasetTextarea/types'

defineOptions({
  name: 'AIDatasetTextarea',
})

const props = withDefaults(defineProps<AIDatasetTextareaPropTypes>(), {
  size: 'medium',
  modelValue: '',
  disabled: false,
  rows: 3,
})

const emit = defineEmits<AIDatasetTextareaEmitTypes>()

const hasError = computed(() => !!props.error)

const { textareaClasses, labelClasses, containerClasses } = useStyles({
  size: props.size,
  disabled: props.disabled,
  hasError: hasError.value,
})

const handleInput = (event: Event): void => {
  const target = event.target as HTMLTextAreaElement
  const value = target.value
  emit('input', value)
  emit('update:modelValue', value)
}

const handleFocus = (event: FocusEvent): void => {
  emit('focus', event)
}

const handleBlur = (event: FocusEvent): void => {
  emit('blur', event)
}
</script>

<template>
  <div :class="containerClasses">
    <!-- Label -->
    <label v-if="label" :for="id" :class="labelClasses">
      {{ label }}
      <span v-if="required" class="text-red-500">*</span>
    </label>

    <!-- Textarea -->
    <textarea
      :id="id"
      :class="textareaClasses"
      :placeholder="placeholder"
      :value="modelValue"
      :disabled="disabled"
      :rows="rows"
      @input="handleInput"
      @focus="handleFocus"
      @blur="handleBlur"
    />

    <!-- 錯誤訊息 -->
    <AIDatasetErrorMessage :error="error" spacing="small" />
  </div>
</template>
