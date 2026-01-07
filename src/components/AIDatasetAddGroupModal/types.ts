import type { DatasetGroupInfoForListType } from '@/apiService/apiSchema/datasetGroupAPISchema'
import type { AIDatasetTableDataType } from '@/components/AIDatasetTable/types'

export interface AIDatasetAddGroupModalPropTypes {
  isOpen: boolean
  selectedGroupIds?: number[]
  existingGroupIds?: number[]
}

export interface AIDatasetAddGroupModalEmitTypes {
  close: []
  confirm: [selectedGroups: DatasetGroupInfoForListType[]]
}

/**
 * 資料集群組表格資料型別
 */
export type DatasetGroupTableDataType = AIDatasetTableDataType<DatasetGroupInfoForListType>
