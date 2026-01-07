/**
 * AddUserModal 組件工具函數
 *
 * 這個文件包含 AddUserModal 組件使用的工具函數，包括：
 * - 人員資料格式化
 * - 狀態樣式處理
 * - 人員選擇管理
 */
import type { UserInfoForListType } from '@/apiService/apiSchema/userAPISchema'
import type { BaseStatusType } from '@/constants/statusConstants'
import type { UserStatusType } from '@/types/userTypes'
import { formatStatus, getStatusClass } from '@/utils/statusUtils'

/**
 * 過濾可選擇的人員（排除已存在群組中的人員）
 * @param users 所有人員列表
 * @param existingUserIds 已存在群組中的使用者 ID 列表
 * @returns 過濾後的可選擇人員列表
 */
export const getAvailableUsers = (
  users: UserInfoForListType[],
  existingUserIds: number[],
): UserInfoForListType[] => {
  return users.filter((user) => !existingUserIds.includes(user.id))
}

/**
 * 格式化人員狀態顯示 (使用統一的狀態工具函數)
 * @param status 狀態類型
 * @returns 格式化後的狀態文字
 */
export const formatUserStatus = (status: UserStatusType): string => {
  return formatStatus(status as BaseStatusType)
}

/**
 * 取得人員狀態對應的 CSS 樣式類別 (使用統一的狀態工具函數)
 * @param status 狀態類型
 * @returns CSS 樣式類別字串
 */
export const getUserStatusClass = (status: UserStatusType): string => {
  return getStatusClass(status as BaseStatusType)
}

/**
 * 檢查人員是否被選中
 * @param userId 使用者 ID
 * @param selectedIds 已選中的使用者 ID 列表
 * @returns 是否被選中
 */
export const isUserSelected = (userId: number, selectedIds: number[]): boolean => {
  return selectedIds.includes(userId)
}

/**
 * 切換人員選中狀態
 * @param userId 使用者 ID
 * @param selectedIds 目前已選中的使用者 ID 列表
 * @returns 更新後的選中使用者 ID 列表
 */
export const toggleUserSelection = (userId: number, selectedIds: number[]): number[] => {
  if (selectedIds.includes(userId)) {
    return selectedIds.filter((id) => id !== userId)
  }
  return [...selectedIds, userId]
}

/**
 * 根據選中的 ID 列表取得對應的人員物件
 * @param selectedIds 選中的使用者 ID 列表
 * @param allUsers 所有人員列表
 * @returns 選中的人員物件列表
 */
export const getSelectedUsers = (
  selectedIds: number[],
  allUsers: UserInfoForListType[],
): UserInfoForListType[] => {
  return allUsers.filter((user) => selectedIds.includes(user.id))
}
