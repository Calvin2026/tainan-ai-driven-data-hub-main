export interface SelectOptionType {
  /**
   * 選項的值
   */
  value: string | number
  /**
   * 選項的顯示標籤
   */
  label: string
  /**
   * 是否禁用此選項
   */
  disabled?: boolean
}

export interface AIDatasetSelectPropTypes {
  /**
   * 當前選中的值
   */
  modelValue: string | number | null
  /**
   * 下拉選項陣列
   */
  options: SelectOptionType[]
  /**
   * 標籤文字
   */
  label?: string
  /**
   * 預留位置文字
   */
  placeholder?: string
  /**
   * 是否禁用
   */
  disabled?: boolean
  /**
   * 尺寸大小
   * - small: 小尺寸
   * - medium: 中等尺寸
   * - large: 大尺寸
   * - full: 滿寬度
   */
  size?: 'small' | 'medium' | 'large' | 'full'
  /**
   * 是否顯示清除按鈕
   */
  clearable?: boolean
  /**
   * 錯誤狀態
   */
  error?: boolean
  /**
   * 錯誤訊息
   */
  errorMessage?: string
  /**
   * 是否為必填欄位，為 true 時在 label 後顯示紅色 *
   */
  required?: boolean
}

export interface AIDatasetSelectEmitTypes {
  /**
   * 值改變事件
   * @param value 新的選中值
   */
  'update:modelValue': [value: string | number | null]
  /**
   * 選項改變事件
   * @param value 新的選中值
   * @param option 選中的選項物件或 null
   */
  change: [value: string | number | null, option: SelectOptionType | null]
  /**
   * 下拉框展開事件
   */
  open: []
  /**
   * 下拉框關閉事件
   */
  close: []
  /**
   * 清除事件
   */
  clear: []
}
