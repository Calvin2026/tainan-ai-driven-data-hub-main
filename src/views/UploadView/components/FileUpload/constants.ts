/**
 * @description 檔案上傳類型配置介面
 *
 * 定義檔案類型配置的結構，包含所有必要的檔案資訊
 */
export interface FileUploadFileTypeConfigType {
  /** 檔案副檔名 */
  extension: string
  /** 支援的 MIME 類型陣列 */
  mimeTypes: readonly string[]
  /** 檔案類型顯示名稱 */
  displayName: string
  /** 檔案類型詳細描述 */
  description: string
}

/**
 * @description 檔案上傳支援類型配置常數
 *
 * 功能包含：
 * - 支援的檔案類型定義
 * - MIME 類型對應關係
 * - 檔案類型顯示文字
 * - 檔案上傳驗證配置
 */
export const FILE_UPLOAD_FILE_TYPE_CONFIGS: readonly FileUploadFileTypeConfigType[] = [
  {
    extension: 'xlsx',
    mimeTypes: ['application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'],
    displayName: 'Excel 檔案',
    description: 'Microsoft Excel 工作表 (.xlsx)',
  },
  {
    extension: 'csv',
    mimeTypes: ['text/csv', 'application/csv'],
    displayName: 'CSV 檔案',
    description: '逗號分隔值檔案 (.csv)',
  },
] as const
