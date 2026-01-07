import type { DatasetKeyInfoBaseType } from '@/types/datasetKeyTypes'
import type { DatasetInfoBaseType } from '@/types/datasetTypes'

interface DatasetKeyInfoForListType extends DatasetKeyInfoBaseType {
  id: number
  createdAt: string
  updatedAt: string
  /** 所屬資料集 */
  dataset:
    | (DatasetInfoBaseType & {
        id: number
        createdAt: string
        updatedAt: string
      })
    | null
}

// 取得資料集 Key 列表
export type GetDatasetKeyListResponseType = {
  list: DatasetKeyInfoForListType[]
  meta: {
    totalCount: number
    currentPageCount: number
    currentPage: number
    totalPage: number
  }
}

// 取得單一資料集 Key
export type GetDatasetKeyResponseType = DatasetKeyInfoForListType

// 新增資料集 Key
export type CreateDatasetKeyRequestType = DatasetKeyInfoBaseType & {
  dataset:
    | (DatasetInfoBaseType & {
        id: number
        createdAt: string
        updatedAt: string
      })
    | null
}
export type CreateDatasetKeyResponseType = DatasetKeyInfoForListType

// 刪除資料集 Key
export type DeleteDatasetKeyResponseType = null

// 更新資料集 Key
export type UpdateDatasetKeyRequestType = DatasetKeyInfoForListType
export type UpdateDatasetKeyResponseType = DatasetKeyInfoForListType
