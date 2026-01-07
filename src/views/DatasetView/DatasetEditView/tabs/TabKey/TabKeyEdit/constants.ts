/**
 * @description DatasetKeyEditView 常數定義
 */
import { STATUS_OPTIONS as GLOBAL_STATUS_OPTIONS } from '@/constants/statusConstants'
import type { DatasetKeyFormType } from '@/views/DatasetView/DatasetEditView/tabs/TabKey/TabKeyEdit/types'

/**
 * 表單預設值
 */
export const DEFAULT_DATASET_KEY_FORM: DatasetKeyFormType = {
  name: '',
  key: '',
  description: '',
  status: 'ENABLE',
}

/**
 * 狀態選項 (使用統一的 Status Constants)
 */
export const STATUS_OPTIONS = GLOBAL_STATUS_OPTIONS

/**
 * 表單驗證規則 (使用 vee-validate 全域驗證規則)
 */
export const VALIDATION_SCHEMA = {
  name: 'required:欄位名稱|maxLength:50',
  key: 'required:欄位鍵值|fieldKey|maxLength:50',
  description: 'maxLength:200',
} as const
