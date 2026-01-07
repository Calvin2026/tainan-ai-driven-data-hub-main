<script setup lang="ts">
/**
 * @description 通用核取方塊組件
 *
 * 功能包含：
 * - 單個核取方塊和核取方塊群組支援
 * - 多種尺寸變體 (small, medium, full)
 * - 標籤支援與正確關聯
 * - v-model 雙向綁定
 * - 錯誤狀態顯示
 * - 水平和垂直佈局選項
 * - 一致的 Glassmorphism 視覺風格
 *
 * @props size - 核取方塊尺寸變體，預設 'medium'
 *   - small: 小尺寸核取方塊
 *   - medium: 中等尺寸核取方塊
 *   - full: 全寬核取方塊
 *
 * @props label - 核取方塊/群組的主要標籤文字
 *
 * @props modelValue - v-model 綁定值
 *   - boolean: 用於單個核取方塊
 *   - string[]: 用於核取方塊群組
 *
 * @props options - 群組模式的核取方塊選項
 *
 * @props direction - 核取方塊群組的佈局方向，預設 'vertical'
 *   - horizontal: 水平佈局
 *   - vertical: 垂直佈局
 *
 * @props disabled - 是否禁用核取方塊
 *
 * @props id - 核取方塊 ID，用於標籤關聯
 *
 * @props error - 錯誤訊息文字
 *
 * @props name - 核取方塊 name 屬性
 *
 * @props required - 是否為必填欄位，為 true 時在 label 後顯示紅色 *
 *
 * @emits update:modelValue - 更新 modelValue 事件，參數為新值
 * @emits change - 變更事件，參數為新值
 */
import { computed } from 'vue'

import { useStyles } from '@/components/AIDatasetCheckbox/composables/useStyles'
import type {
  AIDatasetCheckboxEmitTypes,
  AIDatasetCheckboxPropTypes,
} from '@/components/AIDatasetCheckbox/types'
import AIDatasetErrorMessage from '@/components/AIDatasetErrorMessage/index.vue'

defineOptions({
  name: 'AIDatasetCheckbox',
})

const props = withDefaults(defineProps<AIDatasetCheckboxPropTypes>(), {
  size: 'medium',
  direction: 'vertical',
  disabled: false,
  modelValue: undefined,
})

const emit = defineEmits<AIDatasetCheckboxEmitTypes>()

// Determine if this is a group or single checkbox
const isGroup = computed(() => !!props.options?.length)
const isSingleCheckbox = computed(() => !isGroup.value)

// Handle single checkbox value
const singleCheckboxValue = computed(() => {
  return isSingleCheckbox.value ? (props.modelValue as boolean) || false : false
})

// Handle checkbox group values
const groupValues = computed(() => {
  return isGroup.value ? (props.modelValue as string[]) || [] : []
})

const hasError = computed(() => !!props.error)

const {
  containerClasses,
  labelClasses,
  groupContainerClasses,
  checkboxWrapperClasses,
  getCheckboxClasses,
  getCheckmarkClasses,
  checkboxLabelClasses,
} = useStyles({
  size: props.size,
  direction: props.direction,
  disabled: props.disabled,
  hasError: hasError.value,
  isGroup: isGroup.value,
})

// Handle single checkbox change
const handleSingleCheckboxChange = (): void => {
  if (props.disabled) return

  const newValue = !singleCheckboxValue.value
  emit('update:modelValue', newValue)
  emit('change', newValue)
}

// Handle checkbox group change
const handleGroupCheckboxChange = (optionValue: string, optionDisabled?: boolean): void => {
  if (props.disabled || optionDisabled) return

  const currentValues = [...groupValues.value]
  const isCurrentlyChecked = currentValues.includes(optionValue)

  if (isCurrentlyChecked) {
    const index = currentValues.indexOf(optionValue)
    if (index > -1) {
      currentValues.splice(index, 1)
    }
  } else {
    currentValues.push(optionValue)
  }

  emit('update:modelValue', currentValues)
  emit('change', currentValues)
}

// Handle keyboard events
const handleKeydown = (event: KeyboardEvent, callback: () => void) => {
  if (event.key === 'Enter' || event.key === ' ') {
    event.preventDefault()
    callback()
  }
}

// Check if a specific option is checked in group mode
const isOptionChecked = (optionValue: string): boolean => {
  return groupValues.value.includes(optionValue)
}
</script>

<template>
  <div :class="containerClasses">
    <!-- 主要標籤 -->
    <label v-if="label" :class="labelClasses">
      {{ label }}
      <span v-if="required" class="text-red-500">*</span>
    </label>

    <!-- 單個核取方塊 -->
    <label
      v-if="isSingleCheckbox"
      :class="checkboxWrapperClasses"
      @click="handleSingleCheckboxChange"
      @keydown="handleKeydown($event, handleSingleCheckboxChange)"
      tabindex="0"
      role="checkbox"
      :aria-checked="singleCheckboxValue"
      :aria-disabled="disabled"
    >
      <!-- 隱藏的原生 checkbox input (用於表單提交和無障礙) -->
      <input
        :id="id"
        type="checkbox"
        :name="name"
        :checked="singleCheckboxValue"
        :disabled="disabled"
        class="sr-only"
        @change="handleSingleCheckboxChange"
      />

      <!-- 自定義核取方塊 -->
      <div :class="getCheckboxClasses(singleCheckboxValue, disabled)">
        <!-- 勾選標記 -->
        <div :class="getCheckmarkClasses(singleCheckboxValue, disabled)">
          <svg
            class="w-4 h-4"
            fill="none"
            stroke="currentColor"
            stroke-width="3.5"
            viewBox="0 0 24 24"
          >
            <path stroke-linecap="round" stroke-linejoin="round" d="M5 13l4 4L19 7" />
          </svg>
        </div>
      </div>

      <!-- 選項標籤 -->
      <span v-if="!label" :class="checkboxLabelClasses">
        <slot />
      </span>
    </label>

    <!-- 核取方塊群組 -->
    <div v-if="isGroup" :class="groupContainerClasses">
      <label
        v-for="(option, index) in options"
        :key="option.value"
        :class="checkboxWrapperClasses"
        @click="handleGroupCheckboxChange(option.value, option.disabled)"
        @keydown="
          handleKeydown($event, () => handleGroupCheckboxChange(option.value, option.disabled))
        "
        tabindex="0"
        role="checkbox"
        :aria-checked="isOptionChecked(option.value)"
        :aria-disabled="disabled || option.disabled"
      >
        <!-- 隱藏的原生 checkbox input (用於表單提交和無障礙) -->
        <input
          :id="`${id || name || 'checkbox'}-${index}`"
          type="checkbox"
          :name="name"
          :checked="isOptionChecked(option.value)"
          :disabled="disabled || option.disabled"
          :value="option.value"
          class="sr-only"
          @change="() => handleGroupCheckboxChange(option.value, option.disabled)"
        />

        <!-- 自定義核取方塊 -->
        <div
          :class="
            getCheckboxClasses(isOptionChecked(option.value), !!(disabled || option.disabled))
          "
        >
          <!-- 勾選標記 -->
          <div
            :class="
              getCheckmarkClasses(isOptionChecked(option.value), !!(disabled || option.disabled))
            "
          >
            <svg
              class="w-3 h-3"
              fill="none"
              stroke="currentColor"
              stroke-width="2.5"
              viewBox="0 0 24 24"
            >
              <path stroke-linecap="round" stroke-linejoin="round" d="M5 13l4 4L19 7" />
            </svg>
          </div>
        </div>

        <!-- 選項標籤 -->
        <span :class="checkboxLabelClasses">
          {{ option.label }}
        </span>
      </label>
    </div>

    <!-- 錯誤訊息 -->
    <AIDatasetErrorMessage :error="error" spacing="small" />
  </div>
</template>
