import type { DatasetGroupInfoForListType } from '@/apiService/apiSchema/datasetGroupAPISchema'
import type { UserInfoForListType } from '@/apiService/apiSchema/userAPISchema'
import type { AIDatasetTableDataType } from '@/components/AIDatasetTable/types'
import type { DatasetGroupInfoBaseType, DatasetGroupStatusType } from '@/types/datasetGroupTypes'
import type { UserInfoBaseType, UserRoleType, UserStatusType } from '@/types/userTypes'

/**
 * GroupEditView 組件類型定義
 *
 * 這個文件包含 GroupEditView 組件的所有類型定義，包括：
 * - 群組資料類型 (基於 API Schema)
 * - 群組人員類型 (基於 API Schema)
 * - 表單相關類型
 *
 * 使用範例：
 * ```typescript
 * import type { GroupEditGroupType, GroupEditUserType } from '@/views/DatasetGroupView/DatasetGroupEditView/types'
 *
 * const group: GroupEditGroupType = {
 *   id: 1,
 *   name: '管理員群組',
 *   description: '系統管理員群組',
 *   status: 'ENABLE',
 *   userCount: 3,
 *   createdAt: '2024-01-15T00:00:00Z',
 *   updatedAt: '2024-01-15T00:00:00Z'
 * }
 * ```
 */

/**
 * 群組資料類型 (基於 API Schema)
 * 注意：API 回應的 createdAt 和 updatedAt 是字串格式，不是 Date 物件
 */
export type GroupEditGroupType = DatasetGroupInfoForListType

/**
 * 群組表單資料類型 (基於 API Schema)
 */
export type GroupEditFormType = DatasetGroupInfoBaseType

/**
 * 群組人員資料類型 (基於 API Schema，但簡化為組件使用)
 * 由於組件中不需要 GroupList 欄位，這裡使用基本使用者類型加 ID
 */
export interface GroupEditUserType extends UserInfoBaseType {
  id: number
}

/**
 * 群組人員角色類型 (基於 API Schema) - 提供給 utils 使用
 */
export type GroupEditUserRoleType = UserRoleType

/**
 * 群組人員狀態類型 (基於 API Schema) - 提供給 utils 使用
 */
export type GroupEditUserStatusType = UserStatusType

/**
 * 群組狀態類型 (基於 API Schema) - 提供給 constants 和 utils 使用
 */
export type GroupEditStatusType = DatasetGroupStatusType

/**
 * 頁面模式類型
 */
export type GroupEditModeType = 'create' | 'edit'

/**
 * 表單驗證錯誤類型
 */
export interface GroupEditFormErrorType {
  name?: string
  description?: string
}

/**
 * 使用者資訊表格資料型別
 */
export type UserInfoTableDataType = AIDatasetTableDataType<UserInfoForListType>
