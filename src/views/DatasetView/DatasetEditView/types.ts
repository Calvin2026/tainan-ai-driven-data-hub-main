import type { PermissionNameType } from '@/apiService/apiSchema/authAPISchema'
import type { DatasetGroupInfoForListType } from '@/apiService/apiSchema/datasetGroupAPISchema'
import type { DatasetInfoBaseType } from '@/types/datasetTypes'

/**
 * DatasetEditView 完整資料集資訊類型（包含 ID 和建立時間）
 * 這個類型在多個檔案中被使用（mockdata, constants），所以保留為單獨匯出
 */
export interface DatasetEditViewDatasetInfoForListType extends DatasetInfoBaseType {
  id: number
  createdAt: Date
  updatedAt: Date
  allowedGroups: DatasetGroupInfoForListType[]
}

/**
 * DatasetEditView 頁面模式類型
 * 在 constants.ts 中被使用，保留為單獨匯出
 */
export type DatasetEditViewModeType = 'create' | 'edit'

/**
 * DatasetEditView Tab 項目類型
 * 在 constants.ts 中被使用，保留為單獨匯出
 */
export type DatasetEditViewTabType = 'base-info' | 'key-list' | 'upload-records' | 'upload-file'

/**
 * DatasetEditView 當前選中的 Tab 類型 - 提供給 composables 使用
 */
export type DatasetEditViewCurrentTabType = DatasetEditViewTabType

/**
 * DatasetEditView 資料集 ID 類型 - 提供給 composables 使用
 */
export type DatasetEditViewDatasetIdType = number | null

/**
 * DatasetEditView 允許上傳的群組列表類型 - 提供給 composables 使用
 */
export type DatasetEditViewAllowedGroupsType = DatasetGroupInfoForListType[]

/**
 * DatasetEditView 完整資料集資訊類型（用於編輯模式） - 提供給 composables 使用
 */
export type DatasetEditViewDatasetInfoType = DatasetEditViewDatasetInfoForListType | null

/**
 * DatasetEditView 載入狀態類型 - 提供給 composables 使用
 */
export type DatasetEditViewIsLoadingType = boolean

/**
 * DatasetEditView 儲存狀態類型 - 提供給 composables 使用
 */
export type DatasetEditViewIsSavingType = boolean

/**
 * DatasetEditView 表單驗證錯誤類型 - 提供給 composables 使用
 */
export type DatasetEditViewFormErrorsType = Record<string, string[]>

/**
 * DatasetEditView Tab 狀態類型 - 提供給 composables 使用
 */
export interface DatasetEditViewTabStateType {
  currentTab: DatasetEditViewCurrentTabType

  availableTabs: DatasetEditViewTabItemType[]
}

/**
 * DatasetEditView 表單資料類型
 * 在 constants.ts 中被使用，保留為單獨匯出
 */
export type DatasetEditViewFormDataType = DatasetInfoBaseType

/**
 * DatasetEditView Tab 項目定義類型
 * 在 constants.ts 中被使用，保留為單獨匯出
 */
export interface DatasetEditViewTabItemType {
  /**
   * Tab 識別碼
   */
  key: DatasetEditViewTabType

  /**
   * Tab 顯示標題
   */
  title: string

  /**
   * 是否在新增模式下顯示
   */
  showInCreateMode: boolean

  /**
   * 是否在編輯模式下顯示
   */
  showInEditMode: boolean

  /**
   * 所需權限（可選）
   */
  permission?: PermissionNameType
}
