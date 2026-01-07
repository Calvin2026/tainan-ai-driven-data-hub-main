/**
 * @description 上傳歷史紀錄 API 管理 Composable
 *
 * 功能包含：
 * - 載入個人上傳歷史紀錄列表
 * - 刪除檔案功能
 * - 載入狀態管理
 * - API 錯誤處理
 */
import { type Ref, ref } from 'vue'

import {
  deleteFileUploadRecordAPI,
  getFileUploadRecordListByUserIdAPI,
} from '@/apiService/apis/fileAPI'
import { useAuthStore } from '@/stores/authStore'
import type { UploadHistoryTableRowType } from '@/views/UploadHistoryView/types'

/**
 * @description useUploadHistoryApi 回傳類型
 */
export interface UseUploadHistoryApiReturnType {
  uploadHistoryList: Ref<UploadHistoryTableRowType[]>
  isLoading: Ref<boolean>
  isDeleting: Ref<boolean>
  loadUploadHistoryList: () => Promise<void>
  deleteFile: (record: UploadHistoryTableRowType) => Promise<void>
}

/**
 * @description 上傳歷史紀錄 API 管理 Composable
 */
export function useUploadHistoryApi(): UseUploadHistoryApiReturnType {
  // 狀態管理
  const uploadHistoryList = ref<UploadHistoryTableRowType[]>([])
  const isLoading = ref<boolean>(false)
  const isDeleting = ref<boolean>(false)

  // 取得用戶資訊
  const authStore = useAuthStore()

  /**
   * 載入個人上傳歷史紀錄列表
   */
  const loadUploadHistoryList = async (): Promise<void> => {
    try {
      isLoading.value = true

      const userId = authStore.user?.id
      if (!userId) {
        console.error('User ID not found')
        return
      }

      const { response } = await getFileUploadRecordListByUserIdAPI(userId)
      uploadHistoryList.value = response.list
    } catch (err) {
      console.error('Failed to load upload history list:', err)
    } finally {
      isLoading.value = false
    }
  }

  /**
   * 刪除檔案
   */
  const deleteFile = async (record: UploadHistoryTableRowType): Promise<void> => {
    try {
      isDeleting.value = true

      await deleteFileUploadRecordAPI(record.id)

      // 刪除成功後重新載入列表
      await loadUploadHistoryList()
    } catch (err) {
      console.error('Failed to delete file:', err)
    } finally {
      isDeleting.value = false
    }
  }

  return {
    uploadHistoryList,
    isLoading,
    isDeleting,
    loadUploadHistoryList,
    deleteFile,
  }
}
