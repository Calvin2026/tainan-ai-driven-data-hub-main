/**
 * @fileoverview DatasetEditView 常數與資料流定義
 *
 * # 資料流架構說明
 *
 * ## 整體架構
 * DatasetEditView 採用「父層統一管理，子組件共享」的資料流架構，
 * 透過 Vue 的 provide/inject 機制避免重複載入 API。
 *
 * ## 資料流向
 *
 * ```
 * DatasetEditView (父組件)
 *   ↓
 *   useDatasetEdit (統一管理 dataset)
 *   ├─ 載入 dataset (只載入一次)
 *   ├─ 管理 isLoading 狀態
 *   └─ provide dataset 和 isLoading
 *        ↓
 *        ├─→ useDatasetTabs (Tab 過濾邏輯)
 *        │    ├─ 接收 dataset 作為參數
 *        │    └─ 根據群組權限過濾 upload-file Tab
 *        │
 *        ├─→ TabBaseInfo (inject)
 *        │    ├─ 接收 dataset 填充表單
 *        │    └─ 避免重複載入
 *        │
 *        ├─→ TabUploadFile (inject)
 *        │    ├─ 接收 dataset 檢查狀態
 *        │    └─ 避免重複載入
 *        │
 *        └─→ 其他 Tabs (inject)
 *             └─ 可按需使用共享的 dataset
 * ```
 *
 * ## Provide/Inject Keys
 *
 * 使用 TypeScript 的 InjectionKey 確保類型安全：
 * - `DATASET_INJECTION_KEY`: dataset 資料
 * - `IS_LOADING_DATASET_INJECTION_KEY`: loading 狀態
 */
import type { InjectionKey, Ref } from 'vue'

import type { DatasetInfoForListType } from '@/apiService/apiSchema/datasetAPISchema'
import { STATUS_OPTIONS } from '@/constants/statusConstants'
import type {
  DatasetEditViewModeType,
  DatasetEditViewTabItemType,
} from '@/views/DatasetView/DatasetEditView/types'

/**
 * DatasetEditView 頁面模式常數
 */
export const DATASET_EDIT_MODES = {
  CREATE: 'create' as DatasetEditViewModeType,
  EDIT: 'edit' as DatasetEditViewModeType,
} as const

/**
 * DatasetEditView Tab 配置常數
 */
export const DATASET_EDIT_TABS: DatasetEditViewTabItemType[] = [
  {
    key: 'base-info',
    title: '基本資訊',
    showInCreateMode: true,
    showInEditMode: true,
    permission: 'DATASET__UPDATE',
  },
  {
    key: 'key-list',
    title: '資料 key 管理',
    showInCreateMode: false,
    showInEditMode: true,
    permission: 'DATASET__KEY__VIEW',
  },
  {
    key: 'upload-records',
    title: '上傳紀錄',
    showInCreateMode: false,
    showInEditMode: true,
    permission: 'UPLOAD__HISTORY__VIEW',
  },
  {
    key: 'upload-file',
    title: '上傳檔案',
    showInCreateMode: false,
    showInEditMode: true,
    permission: 'UPLOAD__ANALYSIS__CREATE',
  },
] as const

/**
 * DatasetEditView 預設 Tab
 */
export const DEFAULT_TAB = 'base-info' as const

/**
 * DatasetEditView 狀態選項 (使用統一的 Status Constants)
 */
export const DATASET_STATUS_OPTIONS = STATUS_OPTIONS

/**
 * DatasetEditView 頁面標題配置
 */
export const DATASET_EDIT_PAGE_TITLES = {
  CREATE: '新增資料集',
  EDIT_PLACEHOLDER: '編輯資料集', // 編輯模式時會動態替換為資料集名稱
} as const

/**
 * Dataset 注入 key (Provide/Inject)
 *
 * 用於在 DatasetEditView 中 provide dataset，
 * 讓所有子組件可以透過 inject 接收
 */
export const DATASET_INJECTION_KEY: InjectionKey<Ref<DatasetInfoForListType | null>> =
  Symbol('dataset')

/**
 * Dataset loading 狀態注入 key (Provide/Inject)
 *
 * 用於在 DatasetEditView 中 provide isLoading 狀態，
 * 讓所有子組件可以透過 inject 接收
 */
export const IS_LOADING_DATASET_INJECTION_KEY: InjectionKey<Ref<boolean>> =
  Symbol('isLoadingDataset')
