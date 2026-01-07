/**
 * @description 上傳歷史紀錄表格管理 Composable
 *
 * 功能包含：
 * - 表格欄位配置管理
 * - 表格資料格式化
 * - 操作事件處理
 * - 確認對話框狀態管理
 * - 表格互動邏輯
 */
import { type ComputedRef, type Ref, computed, ref } from 'vue'

import type {
  ConfirmDialogStateType,
  UploadHistoryTableRowType,
} from '@/views/UploadHistoryView/types'
import { formatUploadHistoryForTable } from '@/views/UploadHistoryView/utils'

/**
 * @description useUploadHistoryTable 回傳類型
 */
export interface UseUploadHistoryTableReturnType {
  formattedTableData: ComputedRef<Record<string, unknown>[]>
  confirmDialogState: Ref<ConfirmDialogStateType>
  handleDelete: (record: UploadHistoryTableRowType) => void
  handleConfirmDialogConfirm: () => Promise<void>
  handleConfirmDialogCancel: () => void
  isEmpty: ComputedRef<boolean>
}

/**
 * @description 上傳歷史紀錄表格管理 Composable
 *
 * @param uploadHistoryList - 上傳歷史紀錄資料
 * @param onDelete - 刪除檔案回調函數
 * @returns 表格管理相關的響應式狀態和方法
 */
export function useUploadHistoryTable(
  uploadHistoryList: Ref<UploadHistoryTableRowType[]>,
  onDelete: (record: UploadHistoryTableRowType) => Promise<void>,
): UseUploadHistoryTableReturnType {
  // 確認對話框狀態
  const confirmDialogState = ref<ConfirmDialogStateType>({
    isOpen: false,
    record: null,
  })

  /**
   * 格式化後的表格資料
   */
  const formattedTableData = computed<Record<string, unknown>[]>(() => {
    return uploadHistoryList.value?.map((record) => formatUploadHistoryForTable(record)) || []
  })

  /**
   * 檢查是否為空狀態
   */
  const isEmpty = computed<boolean>(() => {
    return !uploadHistoryList.value?.length
  })

  /**
   * 處理刪除操作
   */
  const handleDelete = (record: UploadHistoryTableRowType): void => {
    confirmDialogState.value = {
      isOpen: true,
      record,
    }
  }

  /**
   * 處理確認對話框確認
   */
  const handleConfirmDialogConfirm = async (): Promise<void> => {
    const { record } = confirmDialogState.value

    if (!record) {
      console.warn('No record in confirm dialog state')
      return
    }

    try {
      await onDelete(record)
    } catch (error) {
      console.error('Confirm action failed:', error)
    } finally {
      // 關閉對話框
      handleConfirmDialogCancel()
    }
  }

  /**
   * 處理確認對話框取消
   */
  const handleConfirmDialogCancel = (): void => {
    confirmDialogState.value = {
      isOpen: false,
      record: null,
    }
  }

  return {
    formattedTableData,
    confirmDialogState,
    handleDelete,
    handleConfirmDialogConfirm,
    handleConfirmDialogCancel,
    isEmpty,
  }
}
