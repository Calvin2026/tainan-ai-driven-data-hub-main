import type { AIDatasetTableColumnType } from '@/components/AIDatasetTable/types'

/**
 * 新增人員表格欄位定義
 */
export const ADD_USER_TABLE_COLUMNS: AIDatasetTableColumnType[] = [
  { key: 'select', label: '選擇', align: 'center', isAction: true },
  { key: 'name', label: '姓名', align: 'left' },
  { key: 'department', label: '部門', align: 'left' },
  { key: 'email', label: '電子郵件', align: 'left' },
]
