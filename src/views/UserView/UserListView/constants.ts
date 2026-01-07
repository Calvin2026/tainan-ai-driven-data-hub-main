/**
 * @description UserListView 相關常數定義
 */
import type { AIDatasetTableColumnType } from '@/components/AIDatasetTable/types'

/** 表格欄位定義 */
export const tableColumns: AIDatasetTableColumnType[] = [
  { key: 'name', label: '姓名', align: 'left' },
  { key: 'account', label: '帳號', align: 'left' },
  { key: 'email', label: '電子郵件', align: 'left' },
  { key: 'department', label: '部門', align: 'left' },
  { key: 'datasetGroups', label: '所屬資料集群組', align: 'left' },
  { key: 'role', label: '角色', align: 'left' },
  { key: 'status', label: '狀態', align: 'center' },
  { key: 'createdAt', label: '建立時間', align: 'left' },
  { key: 'operations', label: '操作', align: 'center', isAction: true },
]
