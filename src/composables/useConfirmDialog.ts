/**
 * useConfirmDialog Composable
 *
 * 全域確認對話框狀態管理和操作邏輯 (全域單例模式)
 *
 * 功能包含：
 * - 統一的確認對話框狀態管理
 * - 支援多種對話框類型 (delete, warning, info, success)
 * - 確認和取消操作處理
 * - 載入狀態管理
 * - 自訂訊息和按鈕文字
 * - 類似 useToast 的使用方式,無需在每個 View 引入 component
 *
 * 使用範例：
 * ```typescript
 * const { showConfirm } = useConfirmDialog()
 *
 * // 顯示刪除確認對話框
 * showConfirm({
 *   type: 'delete',
 *   title: '確認刪除',
 *   message: '確定要刪除這個項目嗎？',
 *   onConfirm: async () => {
 *     await deleteItem(id)
 *   }
 * })
 * ```
 */
import { ref } from 'vue'

import type { ConfirmDialogTypeType } from '@/components/AIDatasetConfirmDialog/types'

export interface ConfirmStateType {
  isOpen: boolean
  type: ConfirmDialogTypeType
  title: string
  message: string
  confirmText?: string
  cancelText?: string
  isLoading: boolean
  onConfirm?: () => Promise<void> | void
}

export interface ShowConfirmOptionsType {
  type: ConfirmDialogTypeType
  title: string
  message: string
  confirmText?: string
  cancelText?: string
  onConfirm?: () => Promise<void> | void
}

/**
 * 全域確認對話框狀態 (單例)
 */
const confirmState = ref<ConfirmStateType>({
  isOpen: false,
  type: 'info',
  title: '',
  message: '',
  confirmText: undefined,
  cancelText: undefined,
  isLoading: false,
  onConfirm: undefined,
})

/**
 * 重置狀態
 */
const resetState = (): void => {
  confirmState.value = {
    isOpen: false,
    type: 'info',
    title: '',
    message: '',
    confirmText: undefined,
    cancelText: undefined,
    isLoading: false,
    onConfirm: undefined,
  }
}

/**
 * 顯示確認對話框
 *
 * @param options 對話框選項
 */
const showConfirm = (options: ShowConfirmOptionsType): void => {
  confirmState.value = {
    isOpen: true,
    type: options.type,
    title: options.title,
    message: options.message,
    confirmText: options.confirmText,
    cancelText: options.cancelText,
    isLoading: false,
    onConfirm: options.onConfirm,
  }
}

/**
 * 處理確認操作
 */
const handleConfirm = async (): Promise<void> => {
  if (!confirmState.value.onConfirm) {
    resetState()
    return
  }

  confirmState.value.isLoading = true

  try {
    await confirmState.value.onConfirm()
  } finally {
    resetState()
  }
}

/**
 * 處理取消操作
 */
const handleCancel = (): void => {
  if (!confirmState.value.isLoading) {
    resetState()
  }
}

/**
 * useConfirmDialog Composable
 */
export function useConfirmDialog() {
  return {
    confirmState,
    showConfirm,
    handleConfirm,
    handleCancel,
  }
}
