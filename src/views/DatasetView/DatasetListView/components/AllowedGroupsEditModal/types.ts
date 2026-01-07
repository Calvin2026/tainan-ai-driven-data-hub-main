import type { DatasetGroupInfoForListType } from '@/apiService/apiSchema/datasetGroupAPISchema'

/**
 * AllowedGroupsEditModal Props 類型定義
 */
export interface AllowedGroupsEditModalPropTypes {
  isOpen: boolean
  datasetId: number
  currentGroups: DatasetGroupInfoForListType[]
  availableGroups: DatasetGroupInfoForListType[]
}

/**
 * AllowedGroupsEditModal 事件類型定義
 */
export interface AllowedGroupsEditModalEmitTypes {
  close: []
  save: [datasetId: number, selectedGroupIds: number[]]
}
