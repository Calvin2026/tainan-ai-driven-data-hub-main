/**
 * @description 資料群組 API 相關型別定義
 *
 * 功能包含：
 * - 資料群組列表顯示型別
 * - 資料群組新增編輯型別
 * - 資料群組狀態管理型別
 * - 使用者關聯管理型別
 */
import type { UserInfoForListType } from '@/apiService/apiSchema/userAPISchema'
import type { DatasetGroupInfoBaseType } from '@/types/datasetGroupTypes'

/**
 * @description 資料群組列表顯示型別
 *
 * 用於資料群組列表顯示，包含完整資料群組資訊和使用者列表
 */
export interface DatasetGroupInfoForListType extends DatasetGroupInfoBaseType {
  id: number
  createdAt: string
  updatedAt: string
  userCount: number
}

export interface DatasetGroupInfoForCreateType extends DatasetGroupInfoBaseType {
  userList: UserInfoForListType[]
}

/** 新增 dataset-group  API*/
export type CreateDatasetGroupRequestType = DatasetGroupInfoForCreateType
export type CreateDatasetGroupResponseType = DatasetGroupInfoForListType

/** 取得 dataset-group 列表 API*/
export type GetDatasetGroupListResponseType = {
  list: DatasetGroupInfoForListType[]
  meta: {
    totalCount: number
    currentPageCount: number
    currentPage: number
    totalPage: number
  }
}

/** 取得單一 dataset-group  API*/
export type GetDatasetGroupResponseType = DatasetGroupInfoForListType

/** 更新 dataset-group  API*/
export type UpdateDatasetGroupRequestType = DatasetGroupInfoForListType & {
  userList: UserInfoForListType[]
}
export type UpdateDatasetGroupResponseType = DatasetGroupInfoForListType

/** 刪除資料群組 API 回應型別 */
export type DeleteDatasetGroupResponseType = null
