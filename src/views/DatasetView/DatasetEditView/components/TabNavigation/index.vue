<script setup lang="ts">
/**
 * @description Tab 導航切換組件
 *
 * 功能包含：
 * - 使用 router-link 實現 Tab 切換
 * - 響應式 Tab 顯示與隱藏
 * - 根據路由自動高亮當前 Tab
 * - 無障礙支援與鍵盤導航
 * - 一致的視覺設計風格
 *
 * @props availableTabs - 可用的 Tab 選項陣列，必填
 * @props datasetId - 資料集 ID，必填
 */
import { computed } from 'vue'

import type { TabNavigationPropTypes } from '@/views/DatasetView/DatasetEditView/components/TabNavigation/types'

defineOptions({
  name: 'TabNavigation',
})

const props = defineProps<TabNavigationPropTypes>()

/**
 * 計算每個 Tab 的路由名稱
 */
const getRouteNameForTab = (tabKey: string) => {
  const routeNameMap: Record<string, string> = {
    'base-info': 'datasetEditBaseInfo',
    'key-list': 'datasetEditKeyList',
    'upload-records': 'datasetEditUploadRecords',
    'upload-file': 'datasetEditUploadFile',
  }
  return routeNameMap[tabKey] || 'datasetEditBaseInfo'
}

/**
 * 計算每個 Tab 的路由參數
 */
const getRouteParamsForTab = computed(() => {
  return { id: props.datasetId }
})
</script>

<template>
  <div class="mb-8">
    <nav class="border-b border-slate-200">
      <div class="flex space-x-4 md:space-x-8 overflow-x-auto snap-x snap-mandatory scrollbar-hide">
        <router-link
          v-for="tab in availableTabs"
          :key="tab.key"
          :to="{ name: getRouteNameForTab(tab.key), params: getRouteParamsForTab }"
          custom
          v-slot="{ isActive, navigate }"
        >
          <button
            @click="navigate"
            :class="[
              'py-3 md:py-4 text-xs md:text-sm font-medium transition-colors duration-200 relative cursor-pointer whitespace-nowrap snap-start',
              'focus:outline-none',
              isActive
                ? 'text-blue-600 border-b-2 border-blue-600'
                : 'text-slate-500 hover:text-slate-700',
            ]"
          >
            {{ tab.title }}
          </button>
        </router-link>
      </div>
    </nav>
  </div>
</template>
