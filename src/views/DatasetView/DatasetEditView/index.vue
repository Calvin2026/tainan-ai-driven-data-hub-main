<script setup lang="ts">
/**
 * @description 資料集編輯頁面 Layout
 *
 * 功能包含：
 * - 根據模式（create/edit）顯示不同的標題
 * - 在編輯模式下提供 Tab 導航
 * - 使用 router-view 渲染子路由組件
 */
import { computed, provide } from 'vue'
import { useRoute } from 'vue-router'

import AIDatasetPageTitle from '@/components/AIDatasetPageTitle/index.vue'
import TabNavigation from '@/views/DatasetView/DatasetEditView/components/TabNavigation/index.vue'
import { useDatasetEdit } from '@/views/DatasetView/DatasetEditView/composables/useDatasetEdit'
import { useDatasetTabs } from '@/views/DatasetView/DatasetEditView/composables/useDatasetTabs'
import {
  DATASET_EDIT_PAGE_TITLES,
  DATASET_INJECTION_KEY,
  IS_LOADING_DATASET_INJECTION_KEY,
} from '@/views/DatasetView/DatasetEditView/constants'
import TabBaseInfo from '@/views/DatasetView/DatasetEditView/tabs/TabBaseInfo/index.vue'
import type { DatasetEditViewModeType } from '@/views/DatasetView/DatasetEditView/types'

defineOptions({
  name: 'DatasetEditView',
})

const route = useRoute()

// 根據路由參數判斷模式
const mode = computed<DatasetEditViewModeType>(() => {
  return datasetId.value ? 'edit' : 'create'
})

// 取得資料集 ID
const datasetId = computed(() => {
  return route.params.id ? Number(route.params.id) : null
})

// 統一管理 dataset 載入（供所有子組件共用）
const { dataset, isLoading: isLoadingDataset } = useDatasetEdit(mode, datasetId)

// Tab 管理（只在編輯模式使用）
const { availableTabs } = useDatasetTabs(mode)

// 向下傳遞 dataset 給所有子組件（透過 provide/inject）
provide(DATASET_INJECTION_KEY, dataset)
provide(IS_LOADING_DATASET_INJECTION_KEY, isLoadingDataset)

// 頁面標題
const pageTitle = computed(() => {
  if (mode.value === 'create') {
    return DATASET_EDIT_PAGE_TITLES.CREATE
  } else {
    // 編輯模式：預設標題，實際應由後端資料動態更新
    return DATASET_EDIT_PAGE_TITLES.EDIT_PLACEHOLDER
  }
})
</script>

<template>
  <div>
    <!-- Page Title -->
    <div class="px-6 pt-6 pb-4">
      <AIDatasetPageTitle :text="pageTitle" />
    </div>

    <div class="px-6 py-4 space-y-8">
      <!-- Tab Navigation (只在編輯模式顯示) -->
      <TabNavigation
        v-if="mode === 'edit'"
        :available-tabs="availableTabs"
        :dataset-id="datasetId"
      />

      <!-- 子路由渲染區域 -->
      <div>
        <!-- 編輯模式：使用子路由 -->
        <router-view v-if="mode === 'edit'" :mode="mode" :dataset-id="datasetId" />

        <!-- 新增模式：直接顯示基本資訊 -->
        <TabBaseInfo v-else :mode="mode" :dataset-id="datasetId" />
      </div>
    </div>
  </div>
</template>
