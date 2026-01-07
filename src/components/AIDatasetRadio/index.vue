<script setup lang="ts">
/**
 * @description AIDatasetRadio 自定義單選按鈕組件
 *
 * 功能包含：
 * - 符合 Glassmorphism 設計風格的單選按鈕
 * - 支援水平/垂直佈局
 * - 完整的鍵盤導航支援
 * - 個別選項或整體禁用功能
 * - 響應式設計適配
 *
 * @props modelValue - 當前選中的值，支援 string | number | null
 * @props options - 單選選項陣列，必填
 *   - value: 選項值
 *   - label: 顯示標籤
 *   - disabled: 是否禁用
 * @props label - 主標籤文字，選填
 * @props disabled - 是否禁用整個單選群組，預設 false
 * @props name - 單選群組名稱，選填
 * @props direction - 佈局方向，預設 'horizontal'
 *   - horizontal: 水平排列
 *   - vertical: 垂直排列
 *
 * @props required - 是否為必填欄位，為 true 時在 label 後顯示紅色 *
 *
 * @emits update:modelValue - 值改變事件，參數為新的選中值
 * @emits change - 選項改變事件，參數為新值和選項物件
 */
import { computed } from 'vue'

import { useRadioStyles } from '@/components/AIDatasetRadio/composables/useStyles'
import type {
  AIDatasetRadioEmitTypes,
  AIDatasetRadioPropTypes,
  RadioOptionType,
} from '@/components/AIDatasetRadio/types'

defineOptions({
  name: 'AIDatasetRadio',
})

const props = withDefaults(defineProps<AIDatasetRadioPropTypes>(), {
  label: '',
  disabled: false,
  name: '',
  direction: 'horizontal',
})

const emit = defineEmits<AIDatasetRadioEmitTypes>()

const {
  containerClasses,
  itemClasses,
  mainLabelClasses,
  getRadioButtonClasses,
  getRadioInnerClasses,
  getLabelClasses,
} = useRadioStyles()

/**
 * 檢查某個選項是否被選中
 */
const isChecked = (optionValue: string | number) => {
  return props.modelValue === optionValue
}

/**
 * 處理選項點擊
 */
const handleOptionClick = (option: RadioOptionType) => {
  if (props.disabled || option.disabled) {
    return
  }

  const newValue = option.value
  emit('update:modelValue', newValue)
  emit('change', newValue, option)
}

/**
 * 處理鍵盤事件
 */
const handleKeydown = (event: KeyboardEvent, option: RadioOptionType) => {
  if (event.key === 'Enter' || event.key === ' ') {
    event.preventDefault()
    handleOptionClick(option)
  }
}

/**
 * 獲取容器的樣式類
 */
const containerClasses_ = computed(() => {
  return containerClasses.value[props.direction]
})
</script>

<template>
  <div>
    <!-- 主標籤 -->
    <label v-if="label" :class="mainLabelClasses">
      {{ label }}
      <span v-if="required" class="text-red-500">*</span>
    </label>

    <!-- 單選選項容器 -->
    <div :class="containerClasses_" role="radiogroup" :aria-label="label">
      <label
        v-for="option in options"
        :key="option.value"
        :class="itemClasses"
        @click="handleOptionClick(option)"
        @keydown="handleKeydown($event, option)"
        tabindex="0"
        role="radio"
        :aria-checked="isChecked(option.value)"
        :aria-disabled="disabled || option.disabled"
      >
        <!-- 隱藏的原生 radio input (用於表單提交和無障礙) -->
        <input
          type="radio"
          :name="name"
          :value="option.value"
          :checked="isChecked(option.value)"
          :disabled="disabled || option.disabled"
          class="sr-only"
          @change="handleOptionClick(option)"
        />

        <!-- 自定義單選按鈕 -->
        <div :class="getRadioButtonClasses(isChecked(option.value), !!option.disabled, disabled)">
          <!-- 內部圓點 -->
          <div
            :class="getRadioInnerClasses(isChecked(option.value), !!option.disabled, disabled)"
          />
        </div>

        <!-- 選項標籤 -->
        <span :class="getLabelClasses(!!option.disabled, disabled)">
          {{ option.label }}
        </span>
      </label>
    </div>
  </div>
</template>
