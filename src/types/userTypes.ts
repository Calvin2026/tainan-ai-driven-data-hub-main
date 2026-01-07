/**
 * @description User 使用者相關型別定義
 *
 * 功能包含：
 * - 使用者基本資訊型別
 * - 使用者權限管理型別
 * - 使用者狀態管理型別
 * - 使用者驗證相關型別
 */

/** 使用者密碼型別 */
export type UserPasswordType = string

/** 使用者角色型別 */
export interface UserRoleType {
  id: number
  name: string
  createdAt: string
  updatedAt: string
}

/** 使用者狀態型別 */
export type UserStatusType = 'ENABLE' | 'DISABLE'

/** 使用者帳戶資訊 */
export interface UserAccountInfoType {
  id: number
  account: string
  /** 最後登入時間 */
  lastLoginAt: string
}

/**
 * @description User 基本資訊介面
 *
 * 包含使用者的核心屬性，隨著使用可能會擴展 group 等資訊
 */
export interface UserInfoBaseType {
  /** 使用者姓名 */
  name: string
  /** 使用者信箱 */
  email: string
  /** 使用者電話 */
  phone: string
  /** 使用者部門 */
  department: string
  /** 使用者備註 */
  note: string
  /** 使用者狀態 */
  status: UserStatusType
  /** 使用者角色 */
  role: UserRoleType
}
