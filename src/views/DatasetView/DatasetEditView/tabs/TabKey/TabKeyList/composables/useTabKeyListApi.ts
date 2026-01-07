/**
 * @description DatasetKey API 管理 composable (資料集專屬鍵值)
 *
 * 功能包含：
 * - 資料集專屬鍵值列表載入（過濾 isGlobal: false）
 * - 資料集鍵值狀態更新
 * - 資料集鍵值刪除
 * - 資料集鍵值資料管理
 */
import { ref } from 'vue'

import {
  deleteDatasetKeyAPI,
  getDatasetKeyListByFilterAPI,
  updateDatasetKeyAPI,
} from '@/apiService/apis/datasetKeyAPI'
import type { DatasetKeyInfoForListType } from '@/views/DatasetView/DatasetEditView/tabs/TabKey/TabKeyList/types'

/**
 * @description 資料集專屬鍵值 API 管理 composable
 *
 * @returns 包含資料集鍵值 API 操作的方法和資料
 */
export const useTabKeyListApi = () => {
  const datasetKeys = ref<DatasetKeyInfoForListType[]>([])
  const isLoading = ref(false)

  /**
   * 載入資料集專屬鍵值列表
   * 過濾條件：isGlobal: false 且 datasetId 符合
   */
  const loadDatasetKeys = async (datasetId: number): Promise<void> => {
    isLoading.value = true
    try {
      const response = await getDatasetKeyListByFilterAPI({
        datasetIds: datasetId.toString(),
        isGlobal: false,
      })
      datasetKeys.value = response.response.list
    } catch (error) {
      console.error('載入資料集鍵值列表時發生錯誤:', error)
    } finally {
      isLoading.value = false
    }
  }

  /**
   * 根據 ID 尋找資料集鍵值
   */
  const findDatasetKeyById = (id: number): DatasetKeyInfoForListType | undefined => {
    return datasetKeys.value.find((key) => key.id === id)
  }

  /**
   * 更新資料集鍵值
   */
  const updateDatasetKey = async (
    id: number,
    data: DatasetKeyInfoForListType,
  ): Promise<boolean> => {
    try {
      await updateDatasetKeyAPI(id, data)
      const index = datasetKeys.value.findIndex((key) => key.id === id)
      if (index !== -1) {
        datasetKeys.value[index] = data
      }
      return true
    } catch (error) {
      console.error('更新資料集鍵值時發生錯誤:', error)
      return false
    }
  }

  /**
   * 刪除資料集鍵值
   */
  const deleteDatasetKey = async (id: number): Promise<boolean> => {
    try {
      await deleteDatasetKeyAPI(id)
      const index = datasetKeys.value.findIndex((key) => key.id === id)
      if (index !== -1) {
        datasetKeys.value.splice(index, 1)
      }
      return true
    } catch (error) {
      console.error('刪除資料集鍵值時發生錯誤:', error)
      return false
    }
  }

  return {
    isLoading,
    datasetKeys,
    loadDatasetKeys,
    findDatasetKeyById,
    updateDatasetKey,
    deleteDatasetKey,
  }
}
