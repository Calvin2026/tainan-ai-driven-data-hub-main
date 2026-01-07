/**
 * @description 檔案相關工具函數
 *
 * 功能包含：
 * - 檔案大小格式化函數
 * - 檔案類型格式化函數
 * - 檔案操作相關輔助函數
 */
import { FILE_MIME_TYPE_MAP, FILE_SIZE_UNITS } from '@/constants/fileConstants'

/**
 * @description 格式化檔案大小為易讀格式
 *
 * 將 Bytes 格式的檔案大小轉換為適合顯示的格式：
 * - 小於 1KB：顯示為 Bytes
 * - 1KB 到 1MB：顯示為 KB
 * - 1MB 到 1GB：顯示為 MB
 * - 1GB 以上：顯示為 GB
 *
 * @param sizeInBytes - 檔案大小（Bytes）
 * @param decimalPlaces - 小數位數，預設為 1
 * @returns 格式化後的檔案大小字串
 */
export const formatFileSize = (sizeInBytes: number, decimalPlaces: number = 1): string => {
  if (typeof sizeInBytes !== 'number' || sizeInBytes < 0) {
    return '-'
  }

  try {
    // 如果小於 1KB，顯示為 Bytes
    if (sizeInBytes < 1024) {
      return `${Math.round(sizeInBytes)} ${FILE_SIZE_UNITS.BYTES}`
    }

    // 轉換為 KB
    const sizeInKB = sizeInBytes / 1024
    // 如果小於 1MB，顯示為 KB
    if (sizeInKB < 1024) {
      return `${sizeInKB.toFixed(decimalPlaces)} ${FILE_SIZE_UNITS.KB}`
    }

    // 轉換為 MB
    const sizeInMB = sizeInKB / 1024
    // 如果小於 1GB，顯示為 MB
    if (sizeInMB < 1024) {
      return `${sizeInMB.toFixed(decimalPlaces)} ${FILE_SIZE_UNITS.MB}`
    }

    // 顯示為 GB
    const sizeInGB = sizeInMB / 1024
    return `${sizeInGB.toFixed(decimalPlaces)} ${FILE_SIZE_UNITS.GB}`
  } catch (error) {
    console.error('File size formatting error:', error)
    return '-'
  }
}

/**
 * @description 格式化檔案類型為易讀格式
 *
 * 將 MIME type 或檔案路徑轉換為簡化的副檔名顯示：
 * - 優先從 MIME type 對應表查找
 * - 如果是檔案路徑格式（包含副檔名），提取副檔名
 * - 其他情況保持原值
 *
 * @param fileType - 檔案類型（MIME type 或檔案路徑）
 * @returns 格式化後的檔案類型字串
 *
 * @example
 * formatFileType('application/vnd.openxmlformats-officedocument.spreadsheetml.sheet') // 'xlsx'
 * formatFileType('/storage/app/files/709feb80-0a8c-4559-9f23-afcee24c4881.csv') // 'csv'
 * formatFileType('text/csv') // 'csv'
 */
export const formatFileType = (fileType: string): string => {
  if (!fileType) return '-'

  try {
    // 優先從對應表查找
    if (FILE_MIME_TYPE_MAP[fileType]) {
      return FILE_MIME_TYPE_MAP[fileType]
    }

    // 如果包含 '.'，可能是檔案路徑，嘗試提取副檔名
    if (fileType.includes('.')) {
      const match = fileType.match(/\.([a-zA-Z0-9]+)$/)
      if (match && match[1]) {
        return match[1].toLowerCase()
      }
    }

    // 其他情況保持原值
    return fileType
  } catch (error) {
    console.error('File type formatting error:', error)
    return fileType
  }
}
