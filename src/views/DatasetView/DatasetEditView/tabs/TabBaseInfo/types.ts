import type {
  DatasetEditViewDatasetIdType,
  DatasetEditViewModeType,
} from '@/views/DatasetView/DatasetEditView/types'

export interface TabBaseInfoPropTypes {
  /**
   * Edit mode (create/edit)
   */
  mode: DatasetEditViewModeType
  datasetId: DatasetEditViewDatasetIdType
}
