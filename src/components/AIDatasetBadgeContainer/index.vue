<script setup lang="ts">
/**
 * @description AIDatasetBadgeContainer - Badge 容器元件
 *
 * 功能包含：
 * - 提供完美的垂直置中容器
 * - 使用 gap-1 處理間距
 * - 支援自動換行
 * - 支援對齊方式設定
 *
 * @props align - 容器對齊方式，預設為 'left'
 *   - left: justify-start
 *   - center: justify-center
 *   - right: justify-end
 */
import { computed } from 'vue'

import type { AIDatasetBadgeContainerProps } from '@/components/AIDatasetBadge/types'

defineOptions({
  name: 'AIDatasetBadgeContainer',
})

const props = withDefaults(defineProps<AIDatasetBadgeContainerProps>(), {
  align: 'left',
})

/**
 * 計算容器的 CSS 類別
 */
const containerClasses = computed(() => {
  const baseClasses = 'flex flex-wrap items-center gap-1'

  const alignClasses = {
    left: 'justify-start',
    center: 'justify-center',
    right: 'justify-end',
  }

  return [baseClasses, alignClasses[props.align]].join(' ')
})
</script>

<template>
  <div :class="containerClasses">
    <slot />
  </div>
</template>
