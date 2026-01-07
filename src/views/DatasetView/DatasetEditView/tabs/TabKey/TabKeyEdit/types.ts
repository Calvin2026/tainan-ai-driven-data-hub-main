/**
 * @description DatasetKeyEditView 型別定義
 */
import type { GetDatasetKeyResponseType } from '@/apiService/apiSchema/datasetKeyAPISchema'

/**
 * @description 資料集鍵值資訊型別（完整資料）
 */
export type DatasetKeyInfoType = GetDatasetKeyResponseType

/**
 * @description 編輯模式型別
 * - create: 新增模式
 * - edit: 編輯模式
 */
export type DatasetKeyEditModeType = 'create' | 'edit'

/**
 * @description 資料集鍵值表單型別
 */
export interface DatasetKeyFormType {
  /** 欄位名稱 */
  name: string
  /** 欄位鍵值 */
  key: string
  /** 欄位描述 */
  description: string
  /** 狀態 */
  status: 'ENABLE' | 'DISABLE'
}
