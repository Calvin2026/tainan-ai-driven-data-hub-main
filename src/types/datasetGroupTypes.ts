/**
 * @description DatasetGroup 資料群組相關型別定義
 *
 * 功能包含：
 * - 資料群組基本資訊型別
 * - 資料群組狀態管理型別
 * - 資料群組權限管理相關型別
 */

/** 資料群組狀態型別 */
export type DatasetGroupStatusType = 'ENABLE' | 'DISABLE'

/**
 * @description DatasetGroup 基本資訊介面
 *
 * 包含資料群組的核心屬性，隨著使用可能會擴展 id、userList、createdAt 等資訊
 */
export interface DatasetGroupInfoBaseType {
  name: string
  description: string
  status: DatasetGroupStatusType
}
