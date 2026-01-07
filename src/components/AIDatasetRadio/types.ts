export interface RadioOptionType {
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

export interface AIDatasetRadioPropTypes {
  /**
   * 當前選中的值
   */
  modelValue: string | number | null
  /**
   * 單選選項陣列
   */
  options: RadioOptionType[]
  /**
   * 標籤文字
   */
  label?: string
  /**
   * 是否禁用整個單選群組
   */
  disabled?: boolean
  /**
   * 單選群組的名稱
   */
  name?: string
  /**
   * 佈局方向
   * - horizontal: 水平排列
   * - vertical: 垂直排列
   */
  direction?: 'horizontal' | 'vertical'
  /**
   * 是否為必填欄位，為 true 時在 label 後顯示紅色 *
   */
  required?: boolean
}

export interface AIDatasetRadioEmitTypes {
  /**
   * 值改變事件
   * @param value 新的選中值
   */
  'update:modelValue': [value: string | number | null]
  /**
   * 選項改變事件
   * @param value 新的選中值
   * @param option 選中的選項物件
   */
  change: [value: string | number | null, option: RadioOptionType | null]
}
