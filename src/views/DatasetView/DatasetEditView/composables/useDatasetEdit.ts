/**
 * useDatasetEdit Composable
 *
 * 統一管理資料集編輯頁面的 dataset 資料載入和狀態
 * 供所有子組件（Tabs）共用，避免重複載入
 */
import { type ComputedRef, type Ref, computed, ref, toRef, watch } from 'vue'

import type { DatasetInfoForListType } from '@/apiService/apiSchema/datasetAPISchema'
import { getDatasetAPI } from '@/apiService/apis/datasetAPI'
import type { DatasetEditViewModeType } from '@/views/DatasetView/DatasetEditView/types'

/**
 * useDatasetEdit Composable 回傳類型
 */
export interface UseDatasetEditReturnType {
  /** 資料集資訊 */
  dataset: Ref<DatasetInfoForListType | null>
  /** 資料載入中狀態 */
  isLoading: Ref<boolean>
  /** 是否為編輯模式 */
  isEditMode: ComputedRef<boolean>
}

/**
 * useDatasetEdit Composable
 *
 * @param mode - 頁面模式（create/edit）或響應式 Ref
 * @param datasetId - 資料集 ID（可選，edit 模式時提供）
 * @returns Dataset 管理相關的響應式狀態 (UseDatasetEditReturnType)
 */
export function useDatasetEdit(
  mode: DatasetEditViewModeType | Ref<DatasetEditViewModeType>,
  datasetId?: number | null | Ref<number | null>,
): UseDatasetEditReturnType {
  // 將參數轉為 Ref
  const modeRef = toRef(mode)
  const datasetIdRef = toRef(datasetId)

  // 資料集資訊狀態
  const dataset = ref<DatasetInfoForListType | null>(null)
  const isLoading = ref(false)

  // 是否為編輯模式
  const isEditMode = computed(() => modeRef.value === 'edit')

  /**
   * 載入資料集資訊
   */
  const loadDataset = async (id: number): Promise<void> => {
    try {
      isLoading.value = true
      const response = await getDatasetAPI(id)
      dataset.value = response.response
    } catch (error) {
      console.error('Failed to load dataset:', error)
      dataset.value = null
    } finally {
      isLoading.value = false
    }
  }

  // 當 datasetId 變化時，重新載入資料集資訊
  watch(
    datasetIdRef,
    (newId) => {
      if (newId && isEditMode.value) {
        loadDataset(newId)
      } else {
        dataset.value = null
      }
    },
    { immediate: true },
  )

  return {
    dataset,
    isLoading,
    isEditMode,
  }
}
