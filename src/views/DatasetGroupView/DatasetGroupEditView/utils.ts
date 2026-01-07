/**
 * GroupEditView 組件工具函數
 *
 * 這個文件包含 GroupEditView 組件的工具函數，包括：
 * - 狀態格式化函數
 * - 角色格式化函數
 * - 表單驗證函數
 * - 資料轉換函數
 */
import type { BaseStatusType } from '@/constants/statusConstants'
import { formatStatus, getStatusClass } from '@/utils/statusUtils'
import type {
  GroupEditStatusType,
  GroupEditUserStatusType,
} from '@/views/DatasetGroupView/DatasetGroupEditView/types'

/**
 * 格式化群組狀態顯示文字 (使用統一的狀態工具函數)
 * @param status 群組狀態
 * @returns 格式化後的狀態文字
 */
export const formatGroupStatus = (status: GroupEditStatusType): string => {
  return formatStatus(status as BaseStatusType)
}

/**
 * 取得群組狀態對應的 CSS 類別 (使用統一的狀態工具函數)
 * @param status 群組狀態
 * @returns CSS 類別字串
 */
export const getGroupStatusClass = (status: GroupEditStatusType): string => {
  return getStatusClass(status as BaseStatusType)
}

/**
 * 格式化群組人員狀態顯示文字 (使用統一的狀態工具函數)
 * @param status 使用者狀態
 * @returns 格式化後的狀態文字
 */
export const formatUserStatus = (status: GroupEditUserStatusType): string => {
  return formatStatus(status as BaseStatusType)
}

/**
 * 取得群組人員狀態對應的 CSS 類別 (使用統一的狀態工具函數)
 * @param status 使用者狀態
 * @returns CSS 類別字串
 */
export const getUserStatusClass = (status: GroupEditUserStatusType): string => {
  return getStatusClass(status as BaseStatusType)
}
