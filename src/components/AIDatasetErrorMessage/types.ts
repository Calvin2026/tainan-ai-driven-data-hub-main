/**
 * AIDatasetErrorMessage 元件的 Props 類型定義
 */
export interface AIDatasetErrorMessagePropTypes {
  /**
   * 錯誤訊息文字
   */
  error?: string | null

  /**
   * 錯誤訊息與上方元件的間距
   */
  spacing?: 'small' | 'default'
}
