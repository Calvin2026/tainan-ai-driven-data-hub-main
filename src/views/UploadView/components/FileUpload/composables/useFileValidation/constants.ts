import type { FileUploadFileValidationErrorType } from '@/views/UploadView/components/FileUpload/composables/useFileValidation/types'

/**
 * 檔案驗證錯誤訊息模板
 */
export const FILE_UPLOAD_VALIDATION_MESSAGES: Record<
  FileUploadFileValidationErrorType,
  (params?: { maxSize?: string; supportedTypes?: string }) => string
> = {
  size: (params) => `檔案大小超過限制（最大 ${params?.maxSize || '未知'}）`,
  type: (params) => `不支援的檔案格式（支援格式：${params?.supportedTypes || '未知'}）`,
  unknown: () => '檔案驗證失敗，請重新選擇檔案',
}
