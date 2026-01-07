/**
 * @description TabUploadRecords 工具函數
 *
 * 功能包含：
 * - 檔案大小格式化函數
 * - 上傳紀錄資料格式化函數
 */
import { formatCreatedAt } from '@/utils/dateUtils'
import { formatFileSize } from '@/utils/fileUtils'
import type { UploadRecordTableRowType } from '@/views/DatasetView/DatasetEditView/tabs/TabUploadRecords/types'

/**
 * @description 格式化表格顯示的上傳紀錄資料
 *
 * 將原始上傳紀錄資料轉換為表格顯示所需的格式
 *
 * @param record - 原始上傳紀錄資料
 * @returns 格式化後的表格行資料
 */
export const formatUploadRecordForTable = (
  record: UploadRecordTableRowType,
): Record<string, unknown> => {
  return {
    ...record,
    // 格式化顯示用的欄位
    name: record.file.originFileName,
    uploadUserName: record.user.name,
    uploadUserDepartment: record.user.department,
    formattedUploadTime: formatCreatedAt(record.file.createdAt),
    formattedFileSize: formatFileSize(record.file.fileSize, 2),
    note: record.note,
  }
}
