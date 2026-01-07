<script setup lang="ts">
/**
 * @description 頁面主標題組件
 *
 * 功能包含：
 * - 統一頁面主標題樣式
 * - 固定使用 h1 標籤
 * - Glassmorphism 視覺風格
 * - 響應式字級支援
 *
 * @props text - 標題文字內容
 */
import type { AIDatasetPageTitlePropTypes } from '@/components/AIDatasetPageTitle/types'
import { PAGE_TITLE_TEXT_SIZE } from '@/constants/typographyConstants'

defineOptions({
  name: 'AIDatasetPageTitle',
})

defineProps<AIDatasetPageTitlePropTypes>()

const textClass = PAGE_TITLE_TEXT_SIZE
</script>

<template>
  <h1 :class="['font-semibold text-slate-600', textClass]">{{ text }}</h1>
</template>
