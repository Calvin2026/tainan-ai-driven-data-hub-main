/**
 * @description UploadHistoryView 常數定義
 *
 * 功能包含：
 * - 表格欄位配置常數
 */
import type { UploadHistoryTableColumnType } from '@/views/UploadHistoryView/types'

/**
 * @description 上傳紀錄表格欄位配置
 */
export const UPLOAD_HISTORY_TABLE_COLUMNS: UploadHistoryTableColumnType[] = [
  {
    key: 'datasetName',
    label: '資料集名稱',
    align: 'left',
  },
  {
    key: 'name',
    label: '檔案名稱',
    align: 'left',
  },
  {
    key: 'uploadUserName',
    label: '上傳人員名稱',
    align: 'left',
  },
  {
    key: 'uploadUserDepartment',
    label: '上傳人員部門',
    align: 'left',
  },
  {
    key: 'uloadTime',
    label: '上傳時間',
    align: 'center',
  },
  {
    key: 'sizeMB',
    label: '檔案大小',
    align: 'right',
  },
  {
    key: 'note',
    label: '備註',
    align: 'left',
  },
  {
    key: 'actions',
    label: '操作',
    align: 'center',
    isAction: true,
  },
] as const
