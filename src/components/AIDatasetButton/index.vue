<script setup lang="ts">
/**
 * @description 通用按鈕組件
 *
 * 功能包含：
 * - 多種尺寸變體 (small, medium, large, full)
 * - 多種樣式變體 (default, success, danger)
 * - 圖示支援 (前置)
 * - 載入與禁用狀態
 * - 一致的 Glassmorphism 視覺風格
 *
 * @props size - 按鈕尺寸變體，預設 'medium'
 *   - small: 小尺寸按鈕 (w-8 h-8)
 *   - medium: 中等尺寸按鈕 (px-4 py-2)
 *   - full: 全寬按鈕 (w-full py-3 px-4)
 *
 * @props variant - 按鈕樣式變體，預設 'default'
 *   - default: 預設樣式 (灰色系)
 *   - success: 成功樣式 (綠色系)
 *   - danger: 危險樣式 (紅色系)
 *
 * @props type - 按鈕類型，預設 'button'
 *   - button: 普通按鈕
 *   - submit: 表單提交按鈕
 *
 * @props icon - 按鈕圖示組件
 *
 * @props text - 按鈕文字內容
 *
 * @props disabled - 按鈕禁用狀態，預設 false (禁用時顯示灰階樣式並阻止互動)
 *
 * @emits click - 按鈕點擊事件，參數為 MouseEvent
 */
import { computed } from 'vue'

import { useStyles } from '@/components/AIDatasetButton/composables/useStyles'
import type {
  AIDatasetButtonEmitTypes,
  AIDatasetButtonPropTypes,
} from '@/components/AIDatasetButton/types'

defineOptions({
  name: 'AIDatasetButton',
})

const props = withDefaults(defineProps<AIDatasetButtonPropTypes>(), {
  size: 'medium',
  variant: 'default',
  type: 'button',
})

const emit = defineEmits<AIDatasetButtonEmitTypes>()

const { baseClasses, iconClasses } = useStyles({
  size: computed(() => props.size),
  variant: computed(() => props.variant),
  icon: computed(() => props.icon),
  hasText: computed(() => !!props.text),
  disabled: computed(() => props.disabled),
})

const handleClick = (event: MouseEvent): void => {
  emit('click', event)
}
</script>

<template>
  <button :type="type" :class="baseClasses" :disabled="disabled" @click="handleClick">
    <!-- 圖示 -->
    <component v-if="icon" :is="icon" :class="iconClasses" />

    <!-- 按鈕內容 -->
    <span v-if="text">
      {{ text }}
    </span>
  </button>
</template>
