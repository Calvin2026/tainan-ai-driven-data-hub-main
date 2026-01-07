/**
 * @description TabBaseInfo API operations composable
 *
 * Handles:
 * - Dataset saving (create/update)
 * - API error handling
 * - Allowed groups management
 */
import { type Ref, ref } from 'vue'

import type { DatasetInfoForListType } from '@/apiService/apiSchema/datasetAPISchema'
import { createDatasetAPI, updateDatasetListAPI } from '@/apiService/apis/datasetAPI'
import { useToast } from '@/composables/useToast'
import type {
  DatasetEditViewAllowedGroupsType,
  DatasetEditViewDatasetInfoForListType,
  DatasetEditViewDatasetInfoType,
  DatasetEditViewFormDataType,
  DatasetEditViewModeType,
} from '@/views/DatasetView/DatasetEditView/types'

export interface UseTabBaseInfoApiReturnType {
  datasetInfo: Ref<DatasetEditViewDatasetInfoType>
  allowedGroups: Ref<DatasetEditViewAllowedGroupsType>
  isSaving: Ref<boolean>
  saveDataset: (
    mode: DatasetEditViewModeType,
    formData: DatasetEditViewFormDataType,
    datasetId?: number | null,
  ) => Promise<DatasetEditViewDatasetInfoForListType | null>
}

/**
 * TabBaseInfo API operations composable
 *
 * @param injectedDataset - 從父組件 inject 的 dataset (編輯模式時使用)
 */
export function useTabBaseInfoApi(
  injectedDataset?: Ref<DatasetInfoForListType | null> | undefined,
): UseTabBaseInfoApiReturnType {
  const { showSuccess } = useToast()

  // API state
  const datasetInfo = ref<DatasetEditViewDatasetInfoType>(null)
  const allowedGroups = ref<DatasetEditViewAllowedGroupsType>([])
  const isSaving = ref<boolean>(false)

  /**
   * Save dataset (create or update)
   */
  const saveDataset = async (
    mode: DatasetEditViewModeType,
    formData: DatasetEditViewFormDataType,
    datasetId?: number | null,
  ): Promise<DatasetEditViewDatasetInfoForListType | null> => {
    try {
      isSaving.value = true

      let result: DatasetEditViewDatasetInfoForListType

      if (mode === 'create') {
        const createData = {
          ...formData,
          datasetGroupList: allowedGroups.value,
        }
        const apiResponse = await createDatasetAPI(createData)
        const dataset = apiResponse.response
        result = {
          ...dataset,
          allowedGroups: dataset.datasetGroupList,
        }
        showSuccess('已成功新增資料集')
      } else {
        if (!datasetId) {
          throw new Error('Dataset ID is required for update')
        }

        // 使用 injected dataset 或 datasetInfo 來獲取原始資料
        const originalDataset = injectedDataset?.value || datasetInfo.value

        const updateData = {
          ...formData,
          id: datasetId,
          createdAt: originalDataset?.createdAt || new Date(),
          updatedAt: originalDataset?.updatedAt || new Date(),
          datasetGroupList: allowedGroups.value,
        }
        const apiResponse = await updateDatasetListAPI(datasetId, updateData)
        const dataset = apiResponse.response
        result = {
          ...dataset,
          allowedGroups: dataset.datasetGroupList,
        }
        showSuccess(`已成功更新資料集「${formData.name}」`)
      }

      datasetInfo.value = result

      return result
    } catch (error) {
      console.error('Failed to save dataset:', error)
      throw error
    } finally {
      isSaving.value = false
    }
  }

  return {
    datasetInfo,
    allowedGroups,
    isSaving,
    saveDataset,
  }
}
