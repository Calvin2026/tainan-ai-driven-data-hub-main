import type { DatasetGroupInfoBaseType } from '@/types/datasetGroupTypes'
import type {
  UserAccountInfoType,
  UserInfoBaseType,
  UserPasswordType,
  UserRoleType,
} from '@/types/userTypes'

export interface UserInfoForListType extends UserInfoBaseType {
  id: number
  createdAt: string
  updatedAt: string
  userAccount: UserAccountInfoType
  role: UserRoleType
  datasetGroupList: (DatasetGroupInfoBaseType & {
    id: number
    createdAt: string
    updatedAt: string
    userCount: number
  })[]
}

export interface UserInfoForCreateType extends Omit<UserInfoBaseType, 'role'> {
  account: string
  password: UserPasswordType
  datasetGroupList: (DatasetGroupInfoBaseType & {
    id: number
    createdAt: string
    updatedAt: string
    userCount: number
  })[]
  role: UserRoleType
}

export interface UserInfoForUpdateType extends Omit<UserInfoBaseType, 'role'> {
  datasetGroupList: (DatasetGroupInfoBaseType & {
    id: number
    createdAt: string
    updatedAt: string
    userCount: number
  })[]
  role: UserRoleType
}

// 取得人員列表
export type GetUserListResponseType = {
  list: UserInfoForListType[]
  meta: {
    totalCount: number
    currentPageCount: number
    currentPage: number
    totalPage: number
  }
}

// 取得單一人員
export type GetUserResponseType = UserInfoForListType

// 新增人員
export type CreateUserRequestType = UserInfoForCreateType
export type CreateUserResponseType = UserInfoForListType

// 刪除人員
export type DeleteUserResponseType = null

// 更新人員
export type UpdateUserRequestType = UserInfoForUpdateType
export type UpdateUserResponseType = UserInfoForListType

// 更新人員密碼
export interface UpdateUserPasswordRequestType {
  newPassword: UserPasswordType
}
export type UpdateUserPasswordResponseType = null
