import { type Ref, computed } from 'vue'

import { FILE_UPLOAD_VALIDATION_MESSAGES } from '@/views/UploadView/components/FileUpload/composables/useFileValidation/constants'
import { FILE_UPLOAD_FILE_TYPE_CONFIGS } from '@/views/UploadView/components/FileUpload/constants'
import type { FileUploadSupportedFileTypesArrayType } from '@/views/UploadView/components/FileUpload/types'

/**
 * @description 檔案驗證 Composable
 *
 * 提供檔案驗證相關功能：
 * - 支援的 MIME 類型計算
 * - 檔案類型與大小驗證
 * - 錯誤訊息生成
 *
 * @param maxFileSizeMb - 最大檔案大小限制（單位：MB）
 * @param supportedFileTypes - 支援的檔案副檔名陣列
 * @returns 驗證相關的函數與狀態
 */
export const useFileValidation = (
  maxFileSizeMb: Ref<number>,
  supportedFileTypes: Ref<FileUploadSupportedFileTypesArrayType>,
) => {
  /**
   * 建立檔案類型與 MIME 類型的對應關係
   */
  const supportedMimeTypes = computed(() => {
    return FILE_UPLOAD_FILE_TYPE_CONFIGS.filter((config) =>
      supportedFileTypes.value.includes(config.extension),
    ).flatMap((config) => config.mimeTypes)
  })

  /**
   * 最大檔案大小顯示字串
   */
  const maxFileSizeString = computed(() => `${maxFileSizeMb.value.toFixed(2)} MB`)

  /**
   * 支援的檔案類型顯示字串
   */
  const acceptedFileTypesString = computed(() => {
    const configs = FILE_UPLOAD_FILE_TYPE_CONFIGS.filter((config) =>
      supportedFileTypes.value.includes(config.extension),
    )
    return configs.map((config) => config.description).join('、')
  })

  /**
   * 驗證檔案是否符合限制條件
   * @param file - 要驗證的檔案
   * @returns 錯誤訊息字串，null 表示驗證通過
   */
  const validateFile = (file: File): string | null => {
    // 將 File.size (bytes) 轉換為 MB 進行比較
    const fileSizeMb = file.size / (1024 * 1024)
    if (fileSizeMb > maxFileSizeMb.value) {
      return FILE_UPLOAD_VALIDATION_MESSAGES.size({
        maxSize: maxFileSizeString.value,
        supportedTypes: acceptedFileTypesString.value,
      })
    }

    // 檢查 MIME 類型
    const isMimeTypeValid = supportedMimeTypes.value.includes(file.type)

    // 檢查副檔名
    const extension = file.name.split('.').pop()?.toLowerCase()
    const isExtensionValid = supportedFileTypes.value.includes(extension || '')

    if (!isMimeTypeValid && !isExtensionValid) {
      return FILE_UPLOAD_VALIDATION_MESSAGES.type({
        maxSize: maxFileSizeString.value,
        supportedTypes: acceptedFileTypesString.value,
      })
    }

    return null
  }

  return {
    supportedMimeTypes,
    validateFile,
  }
}

// 導出類型
export type { FileUploadFileValidationErrorType } from '@/views/UploadView/components/FileUpload/composables/useFileValidation/types'

// 導出常數
export { FILE_UPLOAD_VALIDATION_MESSAGES } from '@/views/UploadView/components/FileUpload/composables/useFileValidation/constants'
