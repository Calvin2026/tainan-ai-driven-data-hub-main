/**
 * @description 檔案基本資訊型別
 *
 * 定義上傳檔案的核心屬性，包含識別碼、名稱、類型、大小、URL 等資訊
 */
export interface FileInfoType {
  uuid: string
  createdAt: Date
  updatedAt: Date
  originFileName: string
  fileName: string
  fileType: string
  /** 檔案大小（單位：Bytes） */
  fileSize: number
  fileUrl: string
}

/**
 * @description 檔案解析結果型別
 *
 * 定義檔案解析後的資料結構：
 * - key: 資料欄位的鍵值定義（欄位名稱、型別等）
 * - data: 解析後的資料陣列，每個元素代表一筆資料紀錄
 */
export interface FileAnalysisResultType {
  key: Record<string, string>
  data: Array<Record<string, string>>
  globalKey: Record<string, string>
}
