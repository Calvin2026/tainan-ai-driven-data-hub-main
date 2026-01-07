import { ref } from 'vue'

import { uploadFileAPI } from '@/apiService/apis/fileAPI'
import type { FileInfoType } from '@/types/fileTypes'
import type {
  FileUploadEmitTypes,
  FileUploadStatusType,
} from '@/views/UploadView/components/FileUpload/types'

/**
 * @description 檔案上傳狀態管理 composable
 *
 * 整合檔案上傳的完整流程：
 * - 檔案驗證
 * - 上傳至伺服器
 * - 狀態管理（idle/uploading/success/error）
 * - 錯誤訊息處理
 *
 * @param validateFile - 檔案驗證函數（返回錯誤訊息或 null）
 * @param emit - Vue 組件的 emit 函數
 * @returns 上傳相關狀態與方法
 */
export const useFileUpload = (
  validateFile: (file: File) => string | null,
  emit: <T extends keyof FileUploadEmitTypes>(event: T, ...args: FileUploadEmitTypes[T]) => void,
) => {
  const uploadStatus = ref<FileUploadStatusType>('idle')
  const uploadedFileInfo = ref<FileInfoType | null>(null)
  const errorMessage = ref('')
  let abortController: AbortController | null = null

  /**
   * 處理檔案選擇與上傳流程
   */
  const handleFileSelect = async (file: File) => {
    // 先驗證檔案
    const validationErrorMessage = validateFile(file)
    if (validationErrorMessage) {
      uploadStatus.value = 'error'
      errorMessage.value = validationErrorMessage
      return
    }

    // 創建新的 AbortController
    abortController = new AbortController()

    // 開始上傳
    uploadStatus.value = 'uploading'
    errorMessage.value = ''

    try {
      const response = await uploadFileAPI({ file }, { signal: abortController.signal })
      uploadedFileInfo.value = response.response
      uploadStatus.value = 'success'
      emit('uploadSuccess', response.response)
    } catch (err) {
      // 如果是取消請求，不處理錯誤
      if (err instanceof Error && err.message === 'Request cancelled') {
        return
      }
      const uploadErrorMessage = err instanceof Error ? err.message : '檔案上傳失敗，請稍後再試'
      uploadStatus.value = 'error'
      errorMessage.value = uploadErrorMessage
      console.error('檔案上傳失敗:', err)
    }
  }

  /**
   * 移除檔案並重置狀態
   */
  const removeFile = () => {
    uploadStatus.value = 'idle'
    uploadedFileInfo.value = null
    errorMessage.value = ''
    emit('fileRemoved')
  }

  /**
   * 取消上傳請求
   */
  const abortUpload = () => {
    if (abortController) {
      abortController.abort()
      abortController = null
    }
  }

  return {
    uploadStatus,
    uploadedFileInfo,
    errorMessage,
    handleFileSelect,
    removeFile,
    abortUpload,
  }
}
