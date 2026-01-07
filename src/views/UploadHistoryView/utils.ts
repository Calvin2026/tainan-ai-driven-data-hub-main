/**
 * @description UploadHistoryView 工具函數
 *
 * 功能包含：
 * - 檔案大小格式化函數
 * - 上傳紀錄資料格式化函數
 */
import { formatCreatedAt } from '@/utils/dateUtils'
import { formatFileSize } from '@/utils/fileUtils'
import type { UploadHistoryTableRowType } from '@/views/UploadHistoryView/types'

/**
 * @description 格式化表格顯示的上傳歷史紀錄資料
 *
 * 將原始上傳紀錄資料轉換為表格顯示所需的格式
 *
 * @param record - 原始上傳紀錄資料
 * @returns 格式化後的表格行資料
 */
export const formatUploadHistoryForTable = (
  record: UploadHistoryTableRowType,
): Record<string, unknown> => {
  return {
    ...record,
    // 格式化顯示用的欄位
    datasetName: record.dataset.name,
    name: record.file.originFileName,
    uploadUserName: record.user.name,
    uploadUserDepartment: record.user.department,
    formattedUploadTime: formatCreatedAt(record.file.createdAt),
    formattedFileSize: formatFileSize(record.file.fileSize, 2),
    note: record.note,
  }
}
