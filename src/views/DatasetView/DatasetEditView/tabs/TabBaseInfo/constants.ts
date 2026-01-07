import type { AIDatasetTableColumnType } from '@/components/AIDatasetTable/types'
import type { DatasetEditViewFormDataType } from '@/views/DatasetView/DatasetEditView/types'

export const groupTableColumns: AIDatasetTableColumnType[] = [
  { key: 'name', label: '名稱' },
  { key: 'status', label: '狀態', align: 'center' as const },
  { key: 'description', label: '描述' },
  { key: 'operations', label: '操作', align: 'center' as const, isAction: true },
]

/**
 * TabBaseInfo 表單預設值
 */
export const DEFAULT_FORM_DATA: DatasetEditViewFormDataType = {
  name: '',
  description: '',
  parsingMethod: '',
  status: 'ENABLE',
  isAppendDate: false,
  fileSizeMbLimit: 1,
  note: '',
}

/**
 * TabBaseInfo 表單驗證規則 (使用 vee-validate 全域驗證規則)
 */
export const VALIDATION_SCHEMA = {
  name: 'required:名稱|maxLength:100',
  description: 'maxLength:500',
  parsingMethod: 'required:解析方式',
  fileSizeMbLimit: 'integer|minNumber:1|maxNumber:5',
} as const
