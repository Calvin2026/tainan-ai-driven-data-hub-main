/**
 * @description GlobalKeyEditView 類型定義
 */
import type { GetDatasetKeyResponseType } from '@/apiService/apiSchema/datasetKeyAPISchema'
import type { DatasetKeyStatusType } from '@/types/datasetKeyTypes'

/**
 * 編輯模式類型
 */
export type GlobalKeyEditModeType = 'create' | 'edit'

/**
 * 全域鍵值表單資料類型
 */
export interface GlobalKeyFormType {
  /** 鍵值顯示名稱 */
  name: string
  /** 鍵值在資料庫中的欄位名稱 */
  key: string
  /** 鍵值用途描述 */
  description: string
  /** 鍵值當前狀態 */
  status: DatasetKeyStatusType
}

/**
 * 全域鍵值完整資料類型 (用於編輯模式)
 * 使用 API schema 的型別定義
 */
export type GlobalKeyInfoType = GetDatasetKeyResponseType

/**
 * 表單錯誤類型
 */
export interface GlobalKeyFormErrorType {
  name?: string
  key?: string
  description?: string
}

/**
 * 狀態選項類型
 */
export interface StatusOptionType {
  value: DatasetKeyStatusType
  label: string
}
