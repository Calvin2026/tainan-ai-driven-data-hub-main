import type { UserInfoForListType } from '@/apiService/apiSchema/userAPISchema'
import type { AIDatasetTableDataType } from '@/components/AIDatasetTable/types'
import type { UserInfoBaseType } from '@/types/userTypes'

/**
 * 可新增的人員類型 (基於 API Schema)
 * @deprecated 建議直接使用 UserInfoForListType
 */
export interface AddUserType extends UserInfoBaseType, Record<string, unknown> {
  id: number
}

export interface AddUserModalPropTypes {
  isOpen: boolean
  selectedUserIds?: number[]
  existingUserIds?: number[]
}

export interface AddUserModalEmitTypes {
  close: []
  confirm: [selectedUsers: UserInfoForListType[]]
}

/**
 * 人員表格資料型別
 */
export type UserInfoTableDataType = AIDatasetTableDataType<UserInfoForListType>
