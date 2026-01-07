export interface AIDatasetCheckboxOptionType {
  value: string
  label: string
  disabled?: boolean
}

export interface AIDatasetCheckboxPropTypes {
  /**
   * 核取方塊尺寸變體
   */
  size?: 'small' | 'medium' | 'full'

  /**
   * 核取方塊標籤文字
   */
  label?: string

  /**
   * 模型值 - 單個核取方塊使用 boolean，核取方塊群組使用 string[]
   */
  modelValue?: boolean | string[]

  /**
   * 群組模式的核取方塊選項
   */
  options?: AIDatasetCheckboxOptionType[]

  /**
   * 核取方塊群組的佈局方向
   */
  direction?: 'horizontal' | 'vertical'

  /**
   * 是否禁用核取方塊
   */
  disabled?: boolean

  /**
   * 核取方塊 ID，用於標籤關聯
   */
  id?: string

  /**
   * 錯誤訊息文字
   */
  error?: string

  /**
   * 核取方塊 name 屬性
   */
  name?: string

  /**
   * 是否為必填欄位，為 true 時在 label 後顯示紅色 *
   */
  required?: boolean
}

export interface AIDatasetCheckboxEmitTypes {
  'update:modelValue': [value: boolean | string[]]
  change: [value: boolean | string[]]
}
