/**
 * UserEditView 組件常數定義
 *
 * 這個文件包含 UserEditView 組件的所有常數定義，包括：
 * - 狀態選項 (使用統一的 Status Constants)
 * - 角色選項 (使用統一的 Role Constants)
 * - 表格欄位定義
 * - 預設值
 *
 * 注意：驗證訊息已遷移到 utils/validation/validationRules.ts 使用 vee-validate 全域驗證規則
 */
import type { AIDatasetTableColumnType } from '@/components/AIDatasetTable/types'
import { PASSWORD_RULE_REQUIRE_STRONG } from '@/constants/passwordConstants'
import { USER_ROLES } from '@/constants/roleConstants'
import { STATUS_OPTIONS } from '@/constants/statusConstants'
import type { UserEditStatusType } from '@/views/UserView/UserEditView/types'

/**
 * 使用者狀態選項 (使用統一的 Status Constants)
 */
export const USER_STATUS_OPTIONS = STATUS_OPTIONS

/**
 * 預設使用者表單資料 (符合 API Schema)
 */
export const DEFAULT_USER_FORM = {
  name: '',
  account: '',
  password: undefined,
  confirmPassword: undefined,
  email: '',
  department: '',
  datasetGroups: [] as number[],
  phone: '',
  roleId: USER_ROLES.USER.id as number,
  status: 'ENABLE' as UserEditStatusType,
  note: '',
  datasetGroupListId: [] as number[],
}

/**
 * 使用者資料集群組表格欄位定義
 */
export const USER_DATASET_GROUP_TABLE_COLUMNS: AIDatasetTableColumnType[] = [
  { key: 'name', label: '群組名稱', align: 'left' },
  { key: 'description', label: '描述', align: 'left' },
  { key: 'status', label: '狀態', align: 'center' },
  { key: 'operations', label: '操作', align: 'center', isAction: true },
]

/**
 * 表單區塊標題
 */
export const FORM_SECTION_TITLES = {
  BASIC_INFO: '基本資訊',
  DATASET_GROUPS: '所屬資料集群組',
} as const

/**
 * 按鈕文字
 */
export const BUTTON_TEXT = {
  SAVE: '儲存',
  CANCEL: '取消',
  CREATE_USER: '新增人員',
  UPDATE_USER: '儲存變更',
} as const

/**
 * 表單驗證規則
 */
export const VALIDATION_SCHEMA = {
  BASE: {
    name: 'required:姓名|minLength:2|maxLength:50',
    account: 'required:帳號|minLength:3|maxLength:30|account',
    email: 'required:電子郵件|email',
    department: 'required:部門',
    phone: 'required:電話|phone',
    note: 'maxLength:500',
  },
  CREATE_MODE: {
    password: PASSWORD_RULE_REQUIRE_STRONG,
    confirmPassword: 'required:確認密碼|passwordMatch:@password',
  },
} as const
