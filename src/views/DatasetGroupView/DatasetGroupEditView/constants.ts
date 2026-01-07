/**
 * GroupEditView 組件常數定義
 *
 * 這個文件包含 GroupEditView 組件的所有常數定義，包括：
 * - 表格欄位定義
 * - 狀態選項 (使用統一的 Status Constants)
 * - 角色選項 (使用統一的 Role Constants)
 * - 預設值
 */
import type { AIDatasetTableColumnType } from '@/components/AIDatasetTable/types'
import { USER_ROLES } from '@/constants/roleConstants'
import { STATUS_OPTIONS } from '@/constants/statusConstants'
import type { GroupEditStatusType } from '@/views/DatasetGroupView/DatasetGroupEditView/types'

/**
 * 群組人員表格欄位定義
 */
export const GROUP_USER_TABLE_COLUMNS: AIDatasetTableColumnType[] = [
  { key: 'name', label: '姓名', align: 'left' },
  { key: 'department', label: '部門', align: 'left' },
  { key: 'account', label: '帳號', align: 'left' },
  { key: 'email', label: '電子郵件', align: 'left' },
  { key: 'role', label: '角色', align: 'left' },
  { key: 'status', label: '狀態', align: 'center' },
  { key: 'operations', label: '操作', align: 'center', isAction: true },
]

/**
 * 群組狀態選項 (使用統一的 Status Constants)
 */
export const GROUP_STATUS_OPTIONS = STATUS_OPTIONS

/**
 * 群組人員角色選項 (使用統一的 Role Constants)
 */
export const GROUP_USER_ROLE_OPTIONS = Object.values(USER_ROLES)

/**
 * 群組人員狀態選項 (使用統一的 Status Constants)
 */
export const GROUP_USER_STATUS_OPTIONS = STATUS_OPTIONS

/**
 * 預設群組表單資料
 */
export const DEFAULT_GROUP_FORM = {
  name: '',
  description: '',
  status: 'ENABLE' as GroupEditStatusType,
}
