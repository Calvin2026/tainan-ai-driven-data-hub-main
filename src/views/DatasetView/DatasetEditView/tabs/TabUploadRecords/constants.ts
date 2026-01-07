/**
 * @description TabUploadRecords 常數定義
 *
 * 功能包含：
 * - 表格欄位配置常數
 */
import type { UploadRecordTableColumnType } from '@/views/DatasetView/DatasetEditView/tabs/TabUploadRecords/types'

/**
 * @description 上傳紀錄表格欄位配置
 */
export const UPLOAD_RECORDS_TABLE_COLUMNS: UploadRecordTableColumnType[] = [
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
