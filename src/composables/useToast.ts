/**
 * useToast Composable
 *
 * 提供全局 Toast 通知的狀態管理和顯示邏輯
 *
 * 功能包含：
 * - 多個 Toast 狀態管理
 * - 自動生成唯一 ID
 * - 移除 Toast 功能
 * - 支援四種嚴重性級別 (success, info, warn, error)
 * - 堆疊顯示多個 Toast
 *
 * 使用範例：
 * ```typescript
 * const { toasts, showToast, removeToast } = useToast()
 *
 * // 顯示成功訊息
 * showToast('success', '操作成功！')
 *
 * // 顯示錯誤訊息
 * showToast('error', '發生錯誤，請稍後再試')
 *
 * // 手動移除特定 Toast
 * removeToast('toast-id')
 * ```
 */
import { ref } from 'vue'

import type { ToastItemType, ToastSeverityType } from '@/components/AIDatasetToast/types'

/**
 * Toast 狀態管理
 */
const toasts = ref<ToastItemType[]>([])

/**
 * 生成唯一 ID
 */
const generateId = (): string => {
  return `toast-${Date.now()}-${Math.random().toString(36).substring(2, 9)}`
}

/**
 * 顯示 Toast 通知
 *
 * @param severity Toast 嚴重性級別
 * @param message 顯示的訊息內容
 * @returns Toast ID
 */
const showToast = (severity: ToastSeverityType, message: string): string => {
  const id = generateId()
  const timestamp = Date.now()

  const newToast: ToastItemType = {
    id,
    severity,
    message,
    timestamp,
  }

  toasts.value.push(newToast)

  return id
}

/**
 * 移除指定的 Toast
 *
 * @param id Toast ID
 */
const removeToast = (id: string): void => {
  const index = toasts.value.findIndex((toast) => toast.id === id)
  if (index > -1) {
    toasts.value.splice(index, 1)
  }
}

/**
 * 清除所有 Toast
 */
const clearAllToasts = (): void => {
  toasts.value = []
}

/**
 * 顯示成功 Toast
 *
 * @param message 成功訊息
 * @returns Toast ID
 */
const showSuccess = (message: string): string => {
  return showToast('success', message)
}

/**
 * 顯示資訊 Toast
 *
 * @param message 資訊訊息
 * @returns Toast ID
 */
const showInfo = (message: string): string => {
  return showToast('info', message)
}

/**
 * 顯示警告 Toast
 *
 * @param message 警告訊息
 * @returns Toast ID
 */
const showWarn = (message: string): string => {
  return showToast('warn', message)
}

/**
 * 顯示錯誤 Toast
 *
 * @param message 錯誤訊息
 * @returns Toast ID
 */
const showError = (message: string): string => {
  return showToast('error', message)
}

/**
 * useToast Composable
 */
export function useToast() {
  return {
    toasts,
    showToast,
    removeToast,
    clearAllToasts,
    showSuccess,
    showInfo,
    showWarn,
    showError,
  }
}
