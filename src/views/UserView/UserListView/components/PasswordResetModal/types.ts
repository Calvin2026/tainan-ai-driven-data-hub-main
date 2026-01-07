/**
 * PasswordResetModal 組件類型定義
 */
import type { UserType } from '@/views/UserView/UserListView/types'

/**
 * 密碼重設表單類型
 */
export interface PasswordResetFormType {
  /**
   * 新密碼
   */
  password: string

  /**
   * 確認密碼
   */
  confirmPassword: string
}

/**
 * PasswordResetModal Props 類型
 */
export interface PasswordResetModalPropTypes {
  /**
   * 模態框是否開啟
   */
  isOpen: boolean

  /**
   * 要重設密碼的使用者
   */
  user: UserType | null
}

/**
 * PasswordResetModal Emit 類型
 */
export interface PasswordResetModalEmitTypes {
  /**
   * 關閉模態框事件
   */
  close: []

  /**
   * 密碼重設成功事件
   */
  success: []
}
