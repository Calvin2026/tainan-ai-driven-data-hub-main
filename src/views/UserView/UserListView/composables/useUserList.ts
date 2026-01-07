/**
 * @description 使用者列表整合管理 composable
 *
 * 功能包含：
 * - 整合 API 管理和操作邏輯
 * - 確認對話框 UI 狀態管理
 * - 使用者狀態切換和刪除操作
 * - 操作成功/失敗訊息處理
 * - 提供統一介面給 View 使用
 */
import { useRouter } from 'vue-router'

import { useConfirmDialog } from '@/composables/useConfirmDialog'
import { useToast } from '@/composables/useToast'
import { useUserApi } from '@/views/UserView/UserListView/composables/useUserApi'
import type { UserType } from '@/views/UserView/UserListView/types'

export const useUserList = () => {
  const router = useRouter()
  const { showConfirm } = useConfirmDialog()
  const { showSuccess } = useToast()

  // 使用 API 管理 composable
  const {
    users,
    isLoading,
    loadUsers,
    updateUser,
    deleteUser: apiDeleteUser,
    findUserById,
  } = useUserApi()

  /**
   * 執行狀態切換操作
   */
  const executeToggleStatus = async (id: number): Promise<void> => {
    const user = findUserById(id)
    if (!user) return

    const newStatus = user.status === 'ENABLE' ? 'DISABLE' : 'ENABLE'
    const statusText = newStatus === 'ENABLE' ? '啟用' : '停用'

    try {
      await updateUser(id, {
        name: user.name,
        email: user.email,
        phone: user.phone,
        department: user.department,
        datasetGroupList: user.datasetGroupList,
        role: user.role,
        status: newStatus,
        note: user.note,
      })
      showSuccess(`已成功${statusText}使用者「${user.name}」`)
    } catch (error) {
      // 錯誤已由 apiManager 的 errorHandler 處理
      console.error(`${statusText}使用者失敗: `, error)
    }
  }

  /**
   * 執行刪除操作
   */
  const executeDeleteUser = async (id: number): Promise<void> => {
    const user = findUserById(id)
    if (!user) return

    try {
      await apiDeleteUser(id)
      showSuccess(`已成功刪除使用者「${user.name}」`)
    } catch (error) {
      // 錯誤已由 apiManager 的 errorHandler 處理
      console.error('刪除使用者失敗: ', error)
    }
  }

  /**
   * 取得狀態切換確認訊息
   */
  const getToggleStatusConfirmMessage = (
    id: number,
  ): { title: string; message: string; confirmText: string } => {
    const user = findUserById(id)
    if (!user) return { title: '', message: '', confirmText: '' }

    const newStatus = user.status === 'ENABLE' ? '停用' : '啟用'
    return {
      title: '確認變更狀態',
      message: `確定要${newStatus}「${user.name}」的帳號嗎？`,
      confirmText: `${newStatus}使用者`,
    }
  }

  /**
   * 取得刪除確認訊息
   */
  const getDeleteConfirmMessage = (
    id: number,
  ): { title: string; message: string; confirmText: string } => {
    const user = findUserById(id)
    if (!user) return { title: '', message: '', confirmText: '' }

    return {
      title: '確認刪除使用者',
      message: `確定要刪除「${user.name}」的帳號嗎？刪除後無法復原。`,
      confirmText: '刪除',
    }
  }

  /**
   * 切換使用者狀態 (啟用/停用) - UI 操作入口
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
   * 刪除使用者 - UI 操作入口
   */
  const deleteUser = (id: number): void => {
    const confirmConfig = getDeleteConfirmMessage(id)
    if (!confirmConfig.title) return

    showConfirm({
      type: 'delete',
      title: confirmConfig.title,
      message: confirmConfig.message,
      confirmText: confirmConfig.confirmText,
      onConfirm: () => executeDeleteUser(id),
    })
  }

  /**
   * 新增人員
   */
  const addNewUser = (): void => {
    router.push({ name: 'userCreate' })
  }

  /**
   * 編輯人員
   */
  const editUser = (id: number): void => {
    router.push({ name: 'userEdit', params: { id: id.toString() } })
  }

  /**
   * 處理行點擊
   */
  const handleRowClick = (user: UserType): void => {
    editUser(user.id)
  }

  return {
    // 狀態 (來自 API composable)
    users,
    isLoading,

    // 方法
    loadUsers,
    toggleStatus,
    deleteUser,
    addNewUser,
    editUser,
    handleRowClick,
  }
}
