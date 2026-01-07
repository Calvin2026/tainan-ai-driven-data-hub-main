/**
 * @description 檔案相關常數定義
 *
 * 功能包含：
 * - 檔案大小單位配置
 * - 檔案操作相關常數
 */

/**
 * @description 檔案大小單位配置
 */
export const FILE_SIZE_UNITS = {
  BYTES: 'Bytes',
  KB: 'KB',
  MB: 'MB',
  GB: 'GB',
} as const

/**
 * @description 檔案大小單位類型
 */
export type FileSizeUnitType = (typeof FILE_SIZE_UNITS)[keyof typeof FILE_SIZE_UNITS]

/**
 * @description MIME type 對應表
 * 將常見的 MIME type 對應到簡化的副檔名顯示
 */
export const FILE_MIME_TYPE_MAP: Record<string, string> = {
  // Microsoft Office (OpenXML)
  'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet': 'xlsx',
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document': 'docx',
  'application/vnd.openxmlformats-officedocument.presentationml.presentation': 'pptx',

  // Microsoft Office (Legacy)
  'application/vnd.ms-excel': 'xls',
  'application/msword': 'doc',
  'application/vnd.ms-powerpoint': 'ppt',

  // Common formats
  'application/pdf': 'pdf',
  'text/plain': 'txt',
  'text/csv': 'csv',
  'application/json': 'json',
  'application/xml': 'xml',
  'text/xml': 'xml',
} as const
