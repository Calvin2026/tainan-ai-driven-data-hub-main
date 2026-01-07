/**
 * @description Dataset 資料集 API 相關型別定義
 */
import type { DatasetGroupInfoForListType } from '@/apiService/apiSchema/datasetGroupAPISchema'
import type { DatasetInfoBaseType } from '@/types/datasetTypes'

export interface DatasetInfoForListType extends DatasetInfoBaseType {
  id: number
  createdAt: Date
  updatedAt: Date
  datasetGroupList: DatasetGroupInfoForListType[]
}

export interface DatasetInfoForCreateType extends DatasetInfoBaseType {
  datasetGroupList: DatasetGroupInfoForListType[]
}

// ----- Dataset 基本資訊管理 -----

/** 新增資料集 */
export type CreateDatasetRequestType = DatasetInfoForCreateType
export type CreateDatasetResponseType = DatasetInfoForListType

/** 取得資料集列表 */
export type GetDatasetListResponseType = {
  list: DatasetInfoForListType[]
  meta: {
    totalCount: number
    currentPageCount: number
    currentPage: number
    totalPage: number
  }
}

/** 取得資料集 */
export type GetDatasetResponseType = DatasetInfoForListType

/** 更新資料集 */
export type UpdateDatasetRequestType = DatasetInfoForListType
export type UpdateDatasetResponseType = DatasetInfoForListType

/** 刪除資料集 */
export type DeleteDatasetResponseType = null
