import type { FileUploadRecordForListType } from '@/apiService/apiSchema/fileAPISchema'
import type { AIDatasetTableColumnType } from '@/components/AIDatasetTable/types'

export interface TabUploadRecordsPropTypes {
  datasetId: number
}

/**
 * @description 上傳紀錄表格行類型
 */
export type UploadRecordTableRowType = FileUploadRecordForListType

/**
 * @description 上傳紀錄表格欄位類型
 */
export type UploadRecordTableColumnType = AIDatasetTableColumnType

/**
 * @description 確認對話框狀態類型
 */
export interface ConfirmDialogStateType {
  isOpen: boolean
  record: UploadRecordTableRowType | null
}
