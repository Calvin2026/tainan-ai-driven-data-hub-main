import type { AIDatasetTableColumnType } from '@/components/AIDatasetTable/types'

export const tableColumns: AIDatasetTableColumnType[] = [
  { key: 'name', label: '名稱', align: 'left' },
  { key: 'status', label: '狀態', align: 'center' },
  { key: 'allowedGroups', label: '允許上傳群組', align: 'left' },
  { key: 'operations', label: '快捷功能', align: 'center', isAction: true },
]
