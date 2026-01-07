/**
 * @description GlobalKeyListView 相關常數定義
 */
import type { AIDatasetTableColumnType } from '@/components/AIDatasetTable/types'

/** 表格欄位定義 */
export const TABLE_COLUMNS: AIDatasetTableColumnType[] = [
  { key: 'name', label: '名稱', align: 'left' },
  { key: 'key', label: '鍵值', align: 'left' },
  { key: 'status', label: '狀態', align: 'center' },
  { key: 'createdAt', label: '建立時間', align: 'left' },
  { key: 'operations', label: '操作', align: 'center', isAction: true },
]
