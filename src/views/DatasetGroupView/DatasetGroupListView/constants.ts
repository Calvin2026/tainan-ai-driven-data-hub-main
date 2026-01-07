/**
 * @description DatasetGroupListView 相關常數定義
 */
import type { AIDatasetTableColumnType } from '@/components/AIDatasetTable/types'

/** 表格欄位定義 */
export const tableColumns: AIDatasetTableColumnType[] = [
  { key: 'name', label: '群組名稱', align: 'left' },
  { key: 'userCount', label: '人員數量', align: 'left' },
  { key: 'status', label: '狀態', align: 'center' },
  { key: 'createdAt', label: '建立時間', align: 'left' },
  { key: 'operations', label: '操作', align: 'center', isAction: true },
]
