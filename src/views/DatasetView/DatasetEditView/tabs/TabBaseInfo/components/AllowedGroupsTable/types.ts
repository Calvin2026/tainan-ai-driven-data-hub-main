import type { DatasetGroupInfoForListType } from '@/apiService/apiSchema/datasetGroupAPISchema'
import type { AIDatasetTableDataType } from '@/components/AIDatasetTable/types'
import type { DatasetEditViewAllowedGroupsType } from '@/views/DatasetView/DatasetEditView/types'

export interface AllowedGroupsTablePropTypes {
  allowedGroups: DatasetEditViewAllowedGroupsType
  isLoading?: boolean
}

export interface AllowedGroupsTableEmitTypes {
  'update:allowedGroups': [groups: DatasetEditViewAllowedGroupsType]
  'add-group': [groups: DatasetGroupInfoForListType[]]
  'delete-group': [groupId: number]
}

/**
 * 允許上傳的群組表格資料型別
 */
export type AllowedGroupsTableDataType = AIDatasetTableDataType<DatasetGroupInfoForListType>
