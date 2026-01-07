export type ToastSeverityType = 'success' | 'info' | 'warn' | 'error'

export interface AIDatasetToastPropTypes {
  /**
   * Toast 嚴重性級別
   */
  severity: ToastSeverityType

  /**
   * 顯示的訊息內容
   */
  message: string

  /**
   * 是否可見
   */
  isVisible: boolean

  /**
   * 唯一識別 ID
   */
  id: string
}

export interface AIDatasetToastEmitTypes {
  /**
   * 關閉事件
   */
  close: [id: string]
}

export interface ToastItemType {
  /**
   * 唯一識別 ID
   */
  id: string

  /**
   * Toast 嚴重性級別
   */
  severity: ToastSeverityType

  /**
   * 顯示的訊息內容
   */
  message: string

  /**
   * 創建時間戳
   */
  timestamp: number
}
