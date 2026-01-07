<script setup lang="ts">
/**
 * @description 資料集 Key 管理主容器
 *
 * 功能包含：
 * - 路由容器，管理 Key 列表和編輯頁面的導航
 * - 支援子路由切換（列表 ↔ 編輯）
 *
 * @props mode - 頁面模式 (create/edit)，必填
 * @props datasetId - 資料集 ID，必填
 */
import type {
  DatasetEditViewDatasetIdType,
  DatasetEditViewModeType,
} from '@/views/DatasetView/DatasetEditView/types'

defineOptions({
  name: 'TabKey',
})

defineProps<TabKeyPropTypes>()

interface TabKeyPropTypes {
  /**
   * 頁面模式
   */
  mode: DatasetEditViewModeType

  /**
   * 資料集 ID（編輯模式時提供）
   */
  datasetId: DatasetEditViewDatasetIdType
}
</script>

<template>
  <div class="space-y-6">
    <!-- 標題 -->
    <div>
      <h2 class="text-xl font-semibold text-slate-700 mb-2">資料 key 管理</h2>
      <p class="text-slate-500">管理資料集的 key 結構和屬性設定</p>
    </div>
    <router-view :mode="mode" :dataset-id="datasetId" />
  </div>
</template>
