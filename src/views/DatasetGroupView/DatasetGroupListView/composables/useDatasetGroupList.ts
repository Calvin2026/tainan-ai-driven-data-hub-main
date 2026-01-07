/**
 * @description 資料群組列表整合管理 composable
 *
 * 功能包含：
 * - 整合 API 管理和操作邏輯
 * - 確認對話框 UI 狀態管理
 * - 群組狀態切換和刪除操作
 * - 操作成功/失敗訊息處理
 * - 提供統一介面給 View 使用
 */
import type { UpdateDatasetGroupRequestType } from '@/apiService/apiSchema/datasetGroupAPISchema'
import { useConfirmDialog } from '@/composables/useConfirmDialog'
import { useToast } from '@/composables/useToast'

import { useDatasetGroupApi } from './useDatasetGroupApi'

export const useDatasetGroupList = () => {
  const { showConfirm } = useConfirmDialog()
  const { showSuccess } = useToast()

  // 使用 API 管理 composable
  const {
    groups,
    isLoading,
    loadGroups,
    updateGroup,
    deleteGroup: apiDeleteGroup,
    findGroupById,
  } = useDatasetGroupApi()

  /**
   * 執行狀態切換操作
   */
  const executeToggleStatus = async (id: number): Promise<void> => {
    const group = findGroupById(id)
    if (!group) return

    const newStatus = group.status === 'ENABLE' ? 'DISABLE' : 'ENABLE'
    const statusText = newStatus === 'ENABLE' ? '啟用' : '停用'

    try {
      // 只更新狀態，不包含 userList（那是編輯頁面才需要的）
      await updateGroup(id, {
        ...group,
        status: newStatus,
      } as UpdateDatasetGroupRequestType)

      showSuccess(`已成功${statusText}群組「${group.name}」`)
    } catch (err) {
      console.error('Failed to toggle group status:', err)
    }
  }

  /**
   * 執行刪除操作
   */
  const executeDeleteGroup = async (id: number): Promise<void> => {
    const group = findGroupById(id)
    if (!group) return

    try {
      await apiDeleteGroup(id)
      showSuccess(`已成功刪除群組「${group.name}」`)
    } catch (err) {
      console.error('Failed to delete group:', err)
    }
  }

  /**
   * 取得狀態切換確認訊息
   */
  const getToggleStatusConfirmMessage = (
    id: number,
  ): { title: string; message: string; confirmText: string } => {
    const group = findGroupById(id)
    if (!group) return { title: '', message: '', confirmText: '' }

    const newStatus = group.status === 'ENABLE' ? '停用' : '啟用'
    return {
      title: '確認變更狀態',
      message: `確定要${newStatus}「${group.name}」群組嗎？`,
      confirmText: `${newStatus}群組`,
    }
  }

  /**
   * 取得刪除確認訊息
   */
  const getDeleteConfirmMessage = (
    id: number,
  ): { title: string; message: string; confirmText: string } => {
    const group = findGroupById(id)
    if (!group) return { title: '', message: '', confirmText: '' }

    return {
      title: '確認刪除群組',
      message: `確定要刪除「${group.name}」群組嗎？刪除後無法復原。`,
      confirmText: '刪除',
    }
  }

  /**
   * 切換群組狀態 (啟用/停用) - UI 操作入口
   */
  const toggleStatus = (id: number): void => {
    const confirmConfig = getToggleStatusConfirmMessage(id)
    if (!confirmConfig.title) return

    showConfirm({
      type: 'warning',
      title: confirmConfig.title,
      message: confirmConfig.message,
      confirmText: confirmConfig.confirmText,
      onConfirm: () => executeToggleStatus(id),
    })
  }

  /**
   * 刪除群組 - UI 操作入口
   */
  const deleteGroup = (id: number): void => {
    const confirmConfig = getDeleteConfirmMessage(id)
    if (!confirmConfig.title) return

    showConfirm({
      type: 'delete',
      title: confirmConfig.title,
      message: confirmConfig.message,
      confirmText: confirmConfig.confirmText,
      onConfirm: () => executeDeleteGroup(id),
    })
  }

  return {
    // 狀態 (來自 API composable)
    groups,
    isLoading,

    // 方法
    loadGroups,
    toggleStatus,
    deleteGroup,
  }
}
