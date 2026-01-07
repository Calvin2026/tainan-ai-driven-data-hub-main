/**
 * @description 上傳表單狀態管理 Composable
 *
 * 功能包含：
 * - 檔案上傳狀態管理
 * - 備註欄位管理
 * - 表單重置功能
 *
 * @returns uploadedFileInfo - 已上傳的檔案資訊
 * @returns note - 備註內容
 * @returns formData - 表單數據物件（不含 appendDate，由 vee-validate 管理）
 * @returns setUploadedFileInfo - 設定已上傳檔案資訊
 * @returns handleFileRemoved - 檔案移除處理函數
 * @returns resetForm - 重置表單函數
 */
import { computed, ref } from 'vue'

import type { FileInfoType } from '@/types/fileTypes'
import type { UploadFormDataType } from '@/views/UploadView/types'

export function useUploadForm() {
  const uploadedFileInfo = ref<FileInfoType | null>(null)
  const note = ref<string>('')

  const formData = computed<UploadFormDataType>(() => ({
    uploadedFileInfo: uploadedFileInfo.value,
    note: note.value,
  }))

  const setUploadedFileInfo = (fileInfo: FileInfoType | null) => {
    uploadedFileInfo.value = fileInfo
  }

  const handleFileRemoved = () => {
    uploadedFileInfo.value = null
  }

  const resetForm = () => {
    uploadedFileInfo.value = null
    note.value = ''
  }

  return {
    uploadedFileInfo,
    note,
    formData,
    setUploadedFileInfo,
    handleFileRemoved,
    resetForm,
  }
}
