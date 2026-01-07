/**
 * @description 全域表單驗證規則
 * 使用 vee-validate defineRule 定義全域驗證規則
 */
import { defineRule } from 'vee-validate'

/**
 * 通用必填欄位驗證規則
 * 使用方式: 'required:欄位名稱'
 */
defineRule('required', (value: string, [fieldName]: [string]): boolean | string => {
  if (!value || value.trim() === '') {
    return fieldName ? `請輸入${fieldName}` : '此欄位為必填'
  }
  return true
})

/**
 * 電子郵件格式驗證規則
 * 使用方式: 'email'
 */
defineRule('email', (value: string): boolean | string => {
  if (!value) return true // 如果為空，交由 required 規則處理
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  return emailRegex.test(value) || '電子郵件格式不正確'
})

/**
 * 帳號格式驗證規則 (只能包含英文字母、數字和底線)
 * 使用方式: 'account'
 */
defineRule('account', (value: string): boolean | string => {
  if (!value) return true // 如果為空，交由 required 規則處理
  const accountRegex = /^[a-zA-Z0-9_]+$/
  return accountRegex.test(value) || '帳號只能包含英文字母、數字和底線'
})

/**
 * 欄位鍵值格式驗證規則 (只能包含英文字母、數字和底線，且開頭必須是字母或底線)
 * 使用方式: 'fieldKey'
 */
defineRule('fieldKey', (value: string): boolean | string => {
  if (!value) return true // 如果為空，交由 required 規則處理
  const fieldKeyRegex = /^[a-zA-Z_][a-zA-Z0-9_]*$/
  return fieldKeyRegex.test(value) || '欄位鍵值只能包含英文字母、數字和底線，且開頭必須是字母或底線'
})

/**
 * 電話格式驗證規則
 * 使用方式: 'phone'
 */
defineRule('phone', (value: string): boolean | string => {
  if (!value) return true // 如果為空，交由 required 規則處理
  const phoneRegex = /^[0-9-+\s()]+$/
  return (phoneRegex.test(value) && value.length >= 8) || '電話格式不正確'
})

/**
 * 最小長度驗證規則
 * 使用方式: 'minLength:最小長度'
 */
defineRule('minLength', (value: string, [minLength]: [string]): boolean | string => {
  if (!value) return true // 如果為空，交由 required 規則處理
  const min = parseInt(minLength, 10)
  return value.length >= min || `最少需要${min}個字元`
})

/**
 * 最大長度驗證規則
 * 使用方式: 'maxLength:最大長度'
 */
defineRule('maxLength', (value: string, [maxLength]: [string]): boolean | string => {
  if (!value) return true // 如果為空，交由 required 規則處理
  const max = parseInt(maxLength, 10)
  return value.length <= max || `最多不能超過${max}個字元`
})

/**
 * 強密碼驗證規則 (包含字母和數字，至少 8 個字元)
 * 使用方式: 'passwordStrong'
 */
defineRule('passwordStrong', (value: string): boolean | string => {
  if (!value) return true // 如果為空，交由 required 規則處理
  if (value.length < 8) {
    return '密碼長度至少需要 8 個字元'
  }
  if (!/^(?=.*[a-zA-Z])(?=.*\d)/.test(value)) {
    return '密碼必須包含至少一個字母和一個數字'
  }
  return true
})

/**
 * 密碼確認驗證規則
 * 使用方式: 'passwordMatch:@fieldName' (fieldName 為目標欄位名稱)
 */
defineRule('passwordMatch', (value: string, [target]: [string]): boolean | string => {
  if (!value) return true // 如果為空，交由 required 規則處理
  return value === target || '確認密碼與密碼不一致'
})

/**
 * 最小數字驗證規則
 * 使用方式: 'minNumber:最小值'
 */
defineRule('minNumber', (value: number, [min]: [string]): boolean | string => {
  if (value === null || value === undefined) return true // 如果為空，交由 required 規則處理
  const minValue = parseInt(min, 10)
  return value >= minValue || `數值不可小於${minValue}`
})

/**
 * 最大數字驗證規則
 * 使用方式: 'maxNumber:最大值'
 */
defineRule('maxNumber', (value: number, [max]: [string]): boolean | string => {
  if (value === null || value === undefined) return true // 如果為空，交由 required 規則處理
  const maxValue = parseInt(max, 10)
  return value <= maxValue || `數值不可大於 ${maxValue}`
})

/**
 * 日期格式驗證規則
 * 使用方式: 'date'
 */
defineRule('date', (value: string): boolean | string => {
  if (!value) return true // 如果為空，交由 required 規則處理
  const date = new Date(value)
  return !isNaN(date.getTime()) || '日期格式不正確'
})

/**
 * 整數驗證規則
 * 使用方式: 'integer'
 */
defineRule('integer', (value: number): boolean | string => {
  if (value === null || value === undefined) return true // 如果為空，交由 required 規則處理
  return Number.isInteger(value) || '請輸入整數'
})
