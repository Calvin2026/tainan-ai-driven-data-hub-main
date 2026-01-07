/**
 * @description 使用者 API 操作 composable
 *
 * 功能包含：
 * - 使用者列表載入
 * - 使用者資料更新
 * - 使用者刪除
 * - 密碼重設
 * - 純 API 層，不包含 UI 邏輯
 */
import { ref } from 'vue'

import type { UpdateUserRequestType } from '@/apiService/apiSchema/userAPISchema'
import {
  deleteUserAPI,
  getUserListAPI,
  updateUserAPI,
  updateUserPasswordAPI,
} from '@/apiService/apis/userAPI'
import type { UserType } from '@/views/UserView/UserListView/types'

export const useUserApi = () => {
  const users = ref<UserType[]>([])
  const isLoading = ref(false)

  /**
   * 載入使用者列表
   */
  const loadUsers = async (): Promise<void> => {
    isLoading.value = true
    try {
      const response = await getUserListAPI()
      users.value = response.response.list
    } catch (error) {
      console.error('載入使用者列表時發生錯誤:', error)
      // 錯誤已由 apiManager 的 errorHandler 處理
      users.value = []
    } finally {
      isLoading.value = false
    }
  }

  /**
   * 更新使用者資料
   */
  const updateUser = async (id: number, userData: UpdateUserRequestType): Promise<void> => {
    try {
      await updateUserAPI(id, userData)
      await loadUsers() // 重新載入列表
    } catch (error) {
      console.error('更新使用者時發生錯誤:', error)
      throw error // 讓呼叫方處理錯誤
    }
  }

  /**
   * 刪除使用者
   */
  const deleteUser = async (id: number): Promise<void> => {
    try {
      await deleteUserAPI(id)
      await loadUsers() // 重新載入列表
    } catch (error) {
      console.error('刪除使用者時發生錯誤:', error)
      throw error // 讓呼叫方處理錯誤
    }
  }

  /**
   * 重設使用者密碼
   */
  const updateUserPassword = async (id: number, newPassword: string): Promise<void> => {
    try {
      await updateUserPasswordAPI(id, { newPassword })
    } catch (error) {
      console.error('重設密碼時發生錯誤:', error)
      throw error // 讓呼叫方處理錯誤
    }
  }

  /**
   * 根據 ID 查找使用者
   */
  const findUserById = (id: number): UserType | undefined => {
    return users.value.find((user) => user.id === id)
  }

  return {
    // 狀態
    users,
    isLoading,

    // 方法
    loadUsers,
    updateUser,
    deleteUser,
    updateUserPassword,
    findUserById,
  }
}
