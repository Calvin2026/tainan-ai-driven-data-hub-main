import type { FILE_UPLOAD_FILE_TYPE_CONFIGS } from '@/views/UploadView/components/FileUpload/constants'

/**
 * FileUpload 組件類型定義
 *
 * 當需要在父組件中傳遞 props 給 FileUpload 時：
 * ```typescript
 * interface ParentComponentProps {
 *   fileMaxSizeMb?: FileUploadPropTypes['maxFileSizeMb']
 *   fileSupportedTypes?: FileUploadPropTypes['supportedFileTypes']
 * }
 * ```
 */

// 從 constants 中動態提取支援的檔案類型
type SupportedFileTypesType = (typeof FILE_UPLOAD_FILE_TYPE_CONFIGS)[number]['extension']

// 支援檔案類型陣列類型 - 提供給 composables 使用
export type FileUploadSupportedFileTypesArrayType = readonly SupportedFileTypesType[]

// 上傳狀態類型
export type FileUploadStatusType = 'idle' | 'uploading' | 'success' | 'error'

// 整體 props 介面
export interface FileUploadPropTypes {
  /** 檔案大小限制（單位：MB） */
  maxFileSizeMb: number
  supportedFileTypes: FileUploadSupportedFileTypesArrayType
}

// 上傳成功 emit 類型
export type UploadSuccessEmitType = [fileInfo: import('@/types/fileTypes').FileInfoType]

// 組件 emit 事件類型
export interface FileUploadEmitTypes {
  uploadSuccess: UploadSuccessEmitType
  fileRemoved: []
}
