/**
 * @description 資料群組人員管理 composable
 *
 * 功能包含：
 * - 群組人員列表管理
 * - 新增/移除人員
 * - 人員篩選邏輯
 */
import { computed, ref } from 'vue'

import type { UserInfoForListType } from '@/apiService/apiSchema/userAPISchema'
import { getUserListByDatasetGroupIdAPI } from '@/apiService/apis/userAPI'

export const useDatasetGroupUsers = () => {
  const users = ref<UserInfoForListType[]>([])
  const isAddUserModalOpen = ref(false)

  const existingUserIds = computed(() => {
    return users.value.map((user) => user.id)
  })

  /**
   * 載入群組人員資料
   */
  const loadGroupUsers = async (datasetGroupId: number) => {
    try {
      const { response } = await getUserListByDatasetGroupIdAPI(datasetGroupId)
      users.value = response.list
    } catch (error) {
      console.error('載入群組人員時發生錯誤:', error)
    }
  }

  /**
   * 移除人員
   */
  const removeUser = (userId: number) => {
    users.value = users.value.filter((user) => user.id !== userId)
  }

  /**
   * 開啟新增人員 modal
   */
  const addNewUser = () => {
    isAddUserModalOpen.value = true
  }

  /**
   * 關閉新增人員 modal
   */
  const handleAddUserModalClose = () => {
    isAddUserModalOpen.value = false
  }

  /**
   * 確認新增人員
   */
  const handleAddUserModalConfirm = async (newUsers: UserInfoForListType[]) => {
    try {
      newUsers.forEach((newUser) => {
        if (!users.value.some((existingUser) => existingUser.id === newUser.id)) {
          users.value.push(newUser)
        }
      })

      isAddUserModalOpen.value = false
    } catch (error) {
      console.error('新增群組人員時發生錯誤:', error)
    }
  }

  /**
   * 取得當前使用者 ID 列表
   */
  const getCurrentUserIds = () => {
    return users.value.map((user) => user.id)
  }

  /**
   * 取得當前完整使用者列表
   */
  const getCurrentUserList = () => {
    return users.value
  }

  return {
    // State
    users,
    isAddUserModalOpen,

    // Computed
    existingUserIds,

    // Methods
    loadGroupUsers,
    removeUser,
    addNewUser,
    handleAddUserModalClose,
    handleAddUserModalConfirm,
    getCurrentUserIds,
    getCurrentUserList,
  }
}
