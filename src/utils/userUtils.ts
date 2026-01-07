/**
 * @description 使用者相關工具函數
 *
 * 功能包含：
 * - 使用者角色格式化函數
 * - 使用者狀態格式化函數
 * - 使用者資料處理輔助函數
 *
 * 使用範例：
 * ```typescript
 * import { formatUserRole } from '@/utils/userUtils'
 * const roleText = formatUserRole('admin') // '管理員'
 * ```
 */
import { STATUS_LABELS } from '@/constants/statusConstants'
import type { UserStatusType } from '@/types/userTypes'

/**
 * @description 格式化使用者狀態顯示文字
 *
 * 將 UserStatusType ('ENABLE' | 'DISABLE') 轉換為顯示文字
 *
 * @param status - 使用者狀態類型
 * @returns 格式化後的狀態顯示文字
 */
export const formatUserStatus = (status: UserStatusType): string => {
  return STATUS_LABELS[status]
}
