<script setup lang="ts">
/**
 * @description AIDatasetBadge - 通用 Badge 元件
 *
 * 功能包含：
 * - 支援多種樣式變體 (狀態、資料集群組、資料類型、必填等)
 * - 支援兩種尺寸 (small, medium)
 * - 自動套用設計系統的顏色和樣式
 * - 完美垂直置中的容器支援
 * - 響應式字級支援
 *
 * @props text - Badge 顯示文字
 * @props variant - Badge 樣式變體，預設為 'datasetGroup'
 *   - status: 狀態 badge (需搭配 status prop)
 *   - datasetGroup: 資料集群組 badge (藍色)
 *   - dataType: 資料類型 badge (藍色)
 *   - required: 必填 badge (紅色)
 *   - optional: 選填 badge (灰色)
 *
 * @props size - Badge 尺寸，預設為 'small'
 *   - small: px-2 py-1 + rounded-md
 *   - medium: px-3 py-1 + rounded-lg
 *
 * @props status - 狀態值 (只在 variant='status' 時使用)
 */
import { computed } from 'vue'

import type {
  AIDatasetBadgeProps,
  AIDatasetBadgeSize,
  AIDatasetBadgeVariant,
} from '@/components/AIDatasetBadge/types'
import type { BaseStatusType } from '@/constants/statusConstants'
import { BADGE_TEXT_SIZE } from '@/constants/typographyConstants'
import { getStatusClass } from '@/utils/statusUtils'

defineOptions({
  name: 'AIDatasetBadge',
})

const props = withDefaults(defineProps<AIDatasetBadgeProps>(), {
  variant: 'datasetGroup',
  size: 'small',
})

const textClass = BADGE_TEXT_SIZE

/**
 * 計算 Badge 的 CSS 類別
 */
const badgeClasses = computed(() => {
  const baseClasses = 'font-normal'

  // 尺寸相關樣式
  const sizeClasses: Record<AIDatasetBadgeSize, string> = {
    small: 'px-2 py-1 rounded-md',
    medium: 'px-3 py-1 rounded-lg',
  }

  // 變體相關樣式
  const variantClasses: Record<AIDatasetBadgeVariant, string> = {
    status: props.status
      ? getStatusClass(props.status as BaseStatusType)
      : 'bg-gray-100/80 text-gray-600',
    datasetGroup: 'bg-blue-100/80 text-blue-700',
    dataType: 'bg-blue-100/80 text-blue-700',
    required: 'bg-red-100/80 text-red-700',
    optional: 'bg-gray-100/80 text-gray-600',
  }

  return [baseClasses, textClass, sizeClasses[props.size], variantClasses[props.variant]].join(' ')
})
</script>

<template>
  <span :class="badgeClasses">
    {{ text }}
  </span>
</template>
