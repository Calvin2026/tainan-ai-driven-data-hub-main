import type { AIDatasetTableColumnType } from '@/components/AIDatasetTable/types'

/**
 * 新增群組表格欄位定義
 */
export const ADD_GROUP_TABLE_COLUMNS: AIDatasetTableColumnType[] = [
  { key: 'select', label: '選擇', align: 'center', isAction: true },
  { key: 'name', label: '群組名稱', align: 'left' },
  { key: 'description', label: '描述', align: 'left' },
  { key: 'status', label: '狀態', align: 'center' },
]
