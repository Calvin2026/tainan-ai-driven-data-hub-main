/**
 * UserEditView 組件類型定義
 *
 * 這個文件包含 UserEditView 組件的所有類型定義，包括：
 * - 引用 API Schema 的標準類型
 * - 表單相關類型
 * - 頁面模式類型
 *
 * 使用範例：
 * ```typescript
 * import type { UserEditUserType, UserEditFormType } from '@/views/UserView/UserEditView/types'
 *
 * const user: UserEditUserType = {
 *   id: 1,
 *   name: '張三',
 *   account: 'zhangsan',
 *   email: 'zhangsan@example.com',
 *   department: '技術部',
 *   GroupList: [{ id: 1, name: '管理員群組', description: '', status: 'enable' }],
 *   phone: '0912-345-678',
 *   role: 'admin',
 *   status: 'enable',
 *   note: '系統管理員',
 *   createdAt: new Date('2024-01-15')
 * }
 * ```
 */
import type { DatasetGroupInfoForListType } from '@/apiService/apiSchema/datasetGroupAPISchema'
import type {
  CreateUserRequestType,
  GetUserResponseType,
} from '@/apiService/apiSchema/userAPISchema'
import type { AIDatasetTableDataType } from '@/components/AIDatasetTable/types'
import type { UserRoleType, UserStatusType } from '@/types/userTypes'

/**
 * 使用者基本資料類型 (直接使用 API Schema)
 */
export type UserEditUserType = GetUserResponseType

/**
 * 資料集群組資訊類型 (直接使用 API Schema)
 */
export type UserEditDatasetGroupType = DatasetGroupInfoForListType

/**
 * 使用者狀態類型 (直接使用 API Schema) - 提供給 constants 和 utils 使用
 */
export type UserEditStatusType = UserStatusType

/**
 * 使用者角色類型 (直接使用 API Schema) - 提供給 constants 使用
 */
export type UserEditRoleType = UserRoleType

/**
 * 使用者表單資料類型 (基於 API Schema，增加前端專用欄位)
 */
export interface UserEditFormType
  extends Omit<CreateUserRequestType, 'password' | 'role' | 'datasetGroupList'> {
  account: string // 使用者帳號 - 前端表單必填欄位
  password: string
  confirmPassword: string
  roleId: number // 角色 id
  datasetGroups: number[] // 前端用於選擇資料集群組的 ID 陣列
  datasetGroupList?: DatasetGroupInfoForListType[] // 完整資料集群組資訊
}

/**
 * 頁面模式類型
 */
export type UserEditModeType = 'create' | 'edit'

/**
 * 資料集群組表格資料型別
 */
export type DatasetGroupTableDataType = AIDatasetTableDataType<DatasetGroupInfoForListType>
