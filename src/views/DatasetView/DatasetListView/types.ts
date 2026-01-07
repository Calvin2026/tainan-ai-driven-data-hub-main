import type { DatasetInfoForListType } from '@/apiService/apiSchema/datasetAPISchema'

/**
 * 資料集型別 - 列表資料型別
 */
export type DatasetType = DatasetInfoForListType

/**
 * 資料集 ID 類型 - 跨組件使用，保留單獨匯出
 */
export type DatasetIdType = number

/**
 * 群組權限編輯 Modal 狀態介面
 */
export interface GroupPermissionModalStateType {
  isOpen: boolean
  selectedDatasetId: number
}
