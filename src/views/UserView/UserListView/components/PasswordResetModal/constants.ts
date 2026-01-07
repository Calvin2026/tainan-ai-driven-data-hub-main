/**
 * @description PasswordResetModal 相關常數定義
 */
import {
  PASSWORD_TEXT_INPUT_PLACEHOLDER,
  PASSWORD_TEXT_NEW_LABLE,
} from '@/constants/passwordConstants'

/** 模態框標題 */
export const MODAL_TITLE = '重設密碼'

/** 模態框大小 */
export const MODAL_SIZE = 'medium' as const

/** 按鈕文字 */
export const BUTTON_TEXT = {
  CANCEL: '取消',
  CONFIRM: '確認重設',
} as const

/** 輸入框佔位符文字 */
export const PLACEHOLDER_TEXT = {
  PASSWORD: PASSWORD_TEXT_INPUT_PLACEHOLDER,
  CONFIRM_PASSWORD: '請再次輸入新密碼',
} as const

/** 標籤文字 */
export const LABEL_TEXT = {
  PASSWORD: PASSWORD_TEXT_NEW_LABLE,
  CONFIRM_PASSWORD: '確認密碼',
  USER_INFO: '使用者：',
} as const
