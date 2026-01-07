<script setup lang="ts">
/**
 * @description 通用輸入框組件
 *
 * 功能包含：
 * - 多種輸入類型支援 (text, password, email, number 等)
 * - 多種尺寸變體 (small, medium, full)
 * - Label 標籤支援
 * - 右側圖示按鈕支援
 * - v-model 雙向綁定
 * - 一致的 Glassmorphism 視覺風格
 *
 * @props type - 輸入類型，預設 'text'
 *   - text: 文字輸入
 *   - password: 密碼輸入
 *   - email: 電子郵件輸入
 *   - number: 數字輸入
 *   - tel: 電話號碼輸入
 *   - url: 網址輸入
 *   - date: 日期輸入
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
 * @props rightIcon - 右側圖示組件
 *
 * @props error - 錯誤訊息文字
 *
 * @props required - 是否為必填欄位，為 true 時在 label 後顯示紅色 *
 *
 * @props autocomplete - HTML autocomplete 屬性，用於密碼管理器和自動填充
 *   - off: 禁用自動填充
 *   - on: 啟用自動填充
 *   - username: 用戶名稱
 *   - email: 電子郵件
 *   - current-password: 當前密碼（登入時使用）
 *   - new-password: 新密碼（註冊或重設密碼時使用）
 *   - 及其他標準 autocomplete 值
 *
 * @emits input - 輸入事件，參數為輸入值
 * @emits focus - 焦點事件，參數為 FocusEvent
 * @emits blur - 失焦事件，參數為 FocusEvent
 * @emits rightIconClick - 右側圖示點擊事件，參數為 MouseEvent
 * @emits update:modelValue - 更新 modelValue 事件，參數為輸入值
 */
import { computed } from 'vue'

import AIDatasetErrorMessage from '@/components/AIDatasetErrorMessage/index.vue'
import { useStyles } from '@/components/AIDatasetInput/composables/useStyles'
import type {
  AIDatasetInputEmitTypes,
  AIDatasetInputPropTypes,
} from '@/components/AIDatasetInput/types'

defineOptions({
  name: 'AIDatasetInput',
})

const props = withDefaults(defineProps<AIDatasetInputPropTypes>(), {
  type: 'text',
  size: 'medium',
  modelValue: '',
  disabled: false,
})

const emit = defineEmits<AIDatasetInputEmitTypes>()

const hasRightIcon = computed(() => !!props.rightIcon)

const hasError = computed(() => !!props.error)

const { inputClasses, labelClasses, containerClasses, rightIconButtonClasses } = useStyles({
  size: props.size,
  hasRightIcon: hasRightIcon.value,
  disabled: props.disabled,
  hasError: hasError.value,
})

const handleInput = (event: Event): void => {
  const target = event.target as HTMLInputElement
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

const handleRightIconClick = (event: MouseEvent): void => {
  emit('rightIconClick', event)
}
</script>

<template>
  <div>
    <!-- Label -->
    <label v-if="label" :for="id" :class="labelClasses">
      {{ label }}
      <span v-if="required" class="text-red-500">*</span>
    </label>

    <!-- 輸入框容器 -->
    <div :class="containerClasses">
      <!-- 輸入框 -->
      <input
        :id="id"
        :type="type"
        :class="inputClasses"
        :placeholder="placeholder"
        :value="modelValue"
        :disabled="disabled"
        :autocomplete="autocomplete"
        @input="handleInput"
        @focus="handleFocus"
        @blur="handleBlur"
      />

      <!-- 右側圖示按鈕 -->
      <button
        v-if="rightIcon"
        type="button"
        :class="rightIconButtonClasses"
        @click="handleRightIconClick"
      >
        <component :is="rightIcon" class="w-5 h-5 text-slate-500" />
      </button>
    </div>

    <!-- 錯誤訊息 -->
    <AIDatasetErrorMessage :error="error" />
  </div>
</template>
