import type { DatasetEditViewTabItemType } from '@/views/DatasetView/DatasetEditView/types'

/**
 * TabNavigation Props 型別定義
 */
export interface TabNavigationPropTypes {
  availableTabs: DatasetEditViewTabItemType[]
  datasetId: number | null
}
