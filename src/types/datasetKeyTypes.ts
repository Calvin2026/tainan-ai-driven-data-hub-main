/**
 * @description DatasetKey 資料集鍵值相關型別定義
 *
 * 功能包含：
 * - 資料集鍵值基本資訊型別
 * - 鍵值狀態管理型別
 */

/**
 * @description 資料集鍵值狀態型別
 *
 * 定義鍵值的啟用狀態
 * - ENABLE: 啟用狀態
 * - DISABLE: 停用狀態
 */
export type DatasetKeyStatusType = 'ENABLE' | 'DISABLE'

/**
 * @description DatasetKey 基本資訊介面
 *
 * 定義資料集鍵值的核心屬性，包含鍵值名稱、描述、狀態等資訊
 */
export interface DatasetKeyInfoBaseType {
  /** 鍵值顯示名稱 */
  name: string
  /** 鍵值在資料庫中的欄位名稱 */
  key: string
  /** 鍵值用途描述 */
  description: string
  /** 是否為全域鍵（可跨資料集使用） */
  isGlobal: boolean
  /** 鍵值當前狀態（啟用/停用） */
  status: DatasetKeyStatusType
}
