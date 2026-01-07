/**
 * useDatasetTabs Composable
 *
 * 這個 composable 負責處理資料集編輯頁面的 Tab 顯示邏輯，包括：
 * - 根據模式顯示不同的 Tab
 * - 根據權限過濾 Tab
 * - 根據群組權限過濾上傳 Tab
 */
import { type ComputedRef, type MaybeRef, computed, toRef } from 'vue'

import { useAuthStore } from '@/stores/authStore'
import { DATASET_EDIT_TABS } from '@/views/DatasetView/DatasetEditView/constants'
import type {
  DatasetEditViewModeType,
  DatasetEditViewTabItemType,
} from '@/views/DatasetView/DatasetEditView/types'

/**
 * useDatasetTabs Composable 回傳類型
 */
export interface UseDatasetTabsReturnType {
  availableTabs: ComputedRef<DatasetEditViewTabItemType[]>
}

/**
 * useDatasetTabs Composable
 *
 * @param mode - 頁面模式（create/edit）或響應式 Ref
 * @returns Tab 管理相關的響應式狀態和方法 (UseDatasetTabsReturnType)
 */
export function useDatasetTabs(mode: MaybeRef<DatasetEditViewModeType>): UseDatasetTabsReturnType {
  // 將參數轉為 Ref
  const modeRef = toRef(mode)
  const authStore = useAuthStore()

  // 根據模式和權限計算可用的 Tab 列表
  const availableTabs = computed<DatasetEditViewTabItemType[]>(() => {
    return DATASET_EDIT_TABS.filter((tab) => {
      // 根據模式過濾
      const showByMode = modeRef.value === 'create' ? tab.showInCreateMode : tab.showInEditMode

      if (!showByMode) {
        return false
      }

      // upload-file tab 始終顯示（跳過所有權限檢查，在頁面內說明不能上傳的原因）
      if (tab.key === 'upload-file') {
        return true
      }

      // 根據權限過濾（其他 tabs）
      if (tab.permission) {
        if (!authStore.hasPermission(tab.permission)) {
          return false
        }
      }

      return true
    })
  })

  return {
    availableTabs,
  }
}
