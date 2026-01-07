/**
 * @description TabUploadRecords API operations composable
 *
 * 功能包含：
 * - 上傳紀錄列表載入
 * - 檔案刪除功能
 * - 載入狀態管理
 * - API 錯誤處理
 */
import { type Ref, ref } from 'vue'

import {
  deleteFileUploadRecordAPI,
  getFileUploadRecordListByDatasetIdAPI,
} from '@/apiService/apis/fileAPI'
import type { UploadRecordTableRowType } from '@/views/DatasetView/DatasetEditView/tabs/TabUploadRecords/types'

/**
 * @description useTabUploadRecordsApi 回傳類型
 */
export interface UseTabUploadRecordsApiReturnType {
  uploadRecords: Ref<UploadRecordTableRowType[]>
  isLoading: Ref<boolean>
  isDeleting: Ref<boolean>
  loadUploadRecords: (datasetId: number) => Promise<void>
  deleteFile: (record: UploadRecordTableRowType) => Promise<void>
}

/**
 * @description TabUploadRecords API operations composable
 */
export function useTabUploadRecordsApi(): UseTabUploadRecordsApiReturnType {
  // 狀態管理
  const uploadRecords = ref<UploadRecordTableRowType[]>([])
  const isLoading = ref<boolean>(false)
  const isDeleting = ref<boolean>(false)

  // 記錄當前的 datasetId 用於重新整理
  let currentDatasetId: number | null = null

  /**
   * 載入上傳紀錄列表
   */
  const loadUploadRecords = async (datasetId: number): Promise<void> => {
    try {
      isLoading.value = true
      currentDatasetId = datasetId

      const { response } = await getFileUploadRecordListByDatasetIdAPI(datasetId)
      uploadRecords.value = response.list
    } catch (err) {
      console.error('Failed to load upload records:', err)
    } finally {
      isLoading.value = false
    }
  }

  /**
   * 刪除檔案
   */
  const deleteFile = async (record: UploadRecordTableRowType): Promise<void> => {
    try {
      isDeleting.value = true

      await deleteFileUploadRecordAPI(record.id)

      // 刪除成功後重新載入列表
      if (currentDatasetId !== null) {
        await loadUploadRecords(currentDatasetId)
      }
    } catch (err) {
      console.error('Failed to delete file:', err)
    } finally {
      isDeleting.value = false
    }
  }

  return {
    uploadRecords,
    isLoading,
    isDeleting,
    loadUploadRecords,
    deleteFile,
  }
}
