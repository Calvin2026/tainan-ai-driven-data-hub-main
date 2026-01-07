/**
 * @description Dataset 資料集相關型別定義
 *
 * 功能包含：
 * - 資料集基本資訊型別
 * - 資料集狀態管理型別
 */

/**
 * @description 資料集狀態型別
 *
 * 定義資料集的啟用狀態
 * - ENABLE: 啟用狀態，可正常使用
 * - DISABLE: 停用狀態，暫時關閉
 */
export type DatasetStatusType = 'ENABLE' | 'DISABLE'

/**
 * @description Dataset 基本資訊介面
 *
 * 定義資料集的核心屬性，包含名稱、描述、解析設定、檔案限制等資訊
 */
export interface DatasetInfoBaseType {
  name: string
  description: string
  parsingMethod: string
  status: DatasetStatusType
  isAppendDate: boolean
  fileSizeMbLimit: number
  note: string
}
