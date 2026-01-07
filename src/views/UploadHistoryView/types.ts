/**
 * @description UploadHistoryView 類型定義
 */
import type { FileUploadRecordForListType } from '@/apiService/apiSchema/fileAPISchema'
import type { AIDatasetTableColumnType } from '@/components/AIDatasetTable/types'

/**
 * @description 上傳歷史紀錄表格行類型
 */
export type UploadHistoryTableRowType = FileUploadRecordForListType

/**
 * @description 上傳歷史紀錄表格欄位類型
 */
export type UploadHistoryTableColumnType = AIDatasetTableColumnType

/**
 * @description 確認對話框狀態類型
 */
export interface ConfirmDialogStateType {
  isOpen: boolean
  record: UploadHistoryTableRowType | null
}
