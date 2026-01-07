import type { DatasetGroupInfoBaseType } from '@/types/datasetGroupTypes'
import type {
  UserAccountInfoType,
  UserInfoBaseType,
  UserPasswordType,
  UserRoleType,
} from '@/types/userTypes'

/** 登入 API **/
export interface LoginAPIRequestType {
  account: string
  password: UserPasswordType
}
export type LoginAPIResponseType = TokenType

/** refresh token API */
export interface RefrechTokenAPIRequestType {
  token: string
}
export type RefrechTokenAPIResponseType = TokenType

/** 取得 profile */
export interface GetProfileAPIResponseType extends Omit<UserInfoBaseType, 'role'> {
  id: number
  createdAt: Date
  updatedAt: Date
  userAccount: UserAccountInfoType
  datasetGroupList: (DatasetGroupInfoBaseType & {
    id: number
    createdAt: string
    updatedAt: string
    userCount: number
  })[]
}

/** 取得 permission */
export interface GetRoleAndPermissionAPIResponseType extends Omit<UserInfoBaseType, 'role'> {
  role: UserRoleType
  permissions: PermissionType[]
}

/** ---- 此檔案用的 type 定義 ---- */

/** Token */
interface TokenType {
  /** token 的簽發時間 */
  iat: number
  /** token 的過期時間 */
  exp: number
  token: string
}

/**
 * 權限名稱類型
 *
 * 定義系統中所有可用的權限，使用聯合類型提供型別安全和自動完成功能
 */
export type PermissionNameType =
  // 人員管理權限
  | 'USER__VIEW' // 人員查看
  | 'USER__CREATE' // 人員新增
  | 'USER__UPDATE' // 人員更新
  | 'USER__DELETE' // 人員刪除

  // 資料集管理權限
  | 'DATASET__VIEW' // 資料集查看
  | 'DATASET__CREATE' // 資料集新增
  | 'DATASET__UPDATE' // 資料集更新
  | 'DATASET__DELETE' // 資料集刪除

  // 資料集群組權限管理
  | 'DATASET__GROUP__VIEW' // 資料集群組權限查看
  | 'DATASET__GROUP__CREATE' // 資料集群組權限新增
  | 'DATASET__GROUP__UPDATE' // 資料集群組權限更新
  | 'DATASET__GROUP__DELETE' // 資料集群組權限刪除

  // 資料 Key 管理權限
  | 'DATASET__KEY__VIEW' // 資料key查看
  | 'DATASET__KEY__CREATE' // 資料key新增
  | 'DATASET__KEY__UPDATE' // 資料key更新
  | 'DATASET__KEY__DELETE' // 資料key刪除

  // 上傳分析權限
  | 'UPLOAD__ANALYSIS__CREATE' // 上傳分析新增

  // 上傳紀錄權限
  | 'UPLOAD__HISTORY__VIEW' // 上傳紀錄查看
  | 'UPLOAD__HISTORY__CREATE' // 上傳紀錄新增
  | 'UPLOAD__HISTORY__DELETE' // 上傳紀錄刪除

/**
 * Permission 介面
 *
 * 定義從後端 API 返回的權限物件結構
 */
export interface PermissionType {
  name: PermissionNameType
}
