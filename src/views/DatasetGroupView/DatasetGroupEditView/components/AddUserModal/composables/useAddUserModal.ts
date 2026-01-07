/**
 * @description AddUserModal 人員管理 composable
 *
 * 功能包含：
 * - 使用真實 API 載入所有人員資料
 * - 篩選可用人員（排除已存在群組的人員）
 * - 人員選擇管理
 */
import { computed, ref } from 'vue'

import type { UserInfoForListType } from '@/apiService/apiSchema/userAPISchema'
import { getUserListAPI } from '@/apiService/apis/userAPI'
import {
  getSelectedUsers,
  toggleUserSelection,
} from '@/views/DatasetGroupView/DatasetGroupEditView/components/AddUserModal/utils'

export const useAddUserModal = () => {
  const allUsers = ref<UserInfoForListType[]>([])
  const selectedIds = ref<number[]>([])
  const isLoading = ref(false)

  /**
   * 載入所有人員資料
   */
  const loadAllUsers = async () => {
    try {
      const { response } = await getUserListAPI()
      allUsers.value = response.list
    } catch (error) {
      console.error('載入人員列表時發生錯誤:', error)
      allUsers.value = []
    }
  }

  /**
   * 取得可用人員（排除已存在群組的人員）
   */
  const getAvailableUsers = (existingUserIds: number[] = []): UserInfoForListType[] => {
    return allUsers.value.filter((user) => !existingUserIds.includes(user.id))
  }

  /**
   * 處理人員選擇切換
   */
  const handleToggleUser = (userId: number) => {
    selectedIds.value = toggleUserSelection(userId, selectedIds.value)
  }

  /**
   * 處理全選/取消全選
   */
  const handleToggleAll = (filteredUsers: UserInfoForListType[]) => {
    if (selectedIds.value.length === filteredUsers.length) {
      selectedIds.value = []
    } else {
      selectedIds.value = filteredUsers.map((user) => user.id)
    }
  }

  /**
   * 取得已選擇的人員資料
   */
  const getSelectedUsersData = () => {
    return getSelectedUsers(selectedIds.value, allUsers.value)
  }

  /**
   * 重置表單狀態
   */
  const resetForm = () => {
    selectedIds.value = []
    isLoading.value = false
  }

  // Computed properties
  const hasSelectedUsers = computed(() => selectedIds.value.length > 0)
  const selectedUsersCount = computed(() => selectedIds.value.length)

  return {
    // State
    selectedIds,
    isLoading,

    // Computed
    hasSelectedUsers,
    selectedUsersCount,

    // Methods
    loadAllUsers,
    getAvailableUsers,
    handleToggleUser,
    handleToggleAll,
    getSelectedUsersData,
    resetForm,
  }
}
