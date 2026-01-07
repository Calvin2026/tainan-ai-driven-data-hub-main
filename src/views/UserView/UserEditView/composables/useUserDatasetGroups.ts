/**
 * @description 使用者資料集群組管理 composable
 *
 * 功能包含：
 * - 使用者資料集群組列表管理
 * - 新增/移除群組
 * - 群組篩選邏輯
 */
import { computed, ref } from 'vue'

import type { DatasetGroupInfoForListType } from '@/apiService/apiSchema/datasetGroupAPISchema'

export const useUserDatasetGroups = () => {
  const userGroups = ref<DatasetGroupInfoForListType[]>([])
  const isAddGroupModalOpen = ref(false)

  const existingGroupIds = computed(() => {
    return userGroups.value.map((group) => group.id)
  })

  /**
   * 初始化使用者群組資料
   */
  const initializeUserGroups = (groups: DatasetGroupInfoForListType[]) => {
    userGroups.value = groups || []
  }

  /**
   * 移除群組
   */
  const removeGroup = (groupId: number) => {
    userGroups.value = userGroups.value.filter((group) => group.id !== groupId)
  }

  /**
   * 開啟新增群組 modal
   */
  const addNewGroup = () => {
    isAddGroupModalOpen.value = true
  }

  /**
   * 關閉新增群組 modal
   */
  const handleAddGroupModalClose = () => {
    isAddGroupModalOpen.value = false
  }

  /**
   * 確認新增群組
   */
  const handleAddGroupModalConfirm = async (newGroups: DatasetGroupInfoForListType[]) => {
    try {
      newGroups.forEach((newGroup) => {
        if (!userGroups.value.some((existingGroup) => existingGroup.id === newGroup.id)) {
          userGroups.value.push(newGroup)
        }
      })

      isAddGroupModalOpen.value = false
    } catch (error) {
      console.error('新增人員群組時發生錯誤:', error)
    }
  }

  /**
   * 取得當前群組 ID 列表
   */
  const getCurrentGroupIds = () => {
    return userGroups.value.map((group) => group.id)
  }

  /**
   * 取得當前完整群組列表
   */
  const getCurrentGroupList = () => {
    return userGroups.value
  }

  return {
    // State
    userGroups,
    isAddGroupModalOpen,

    // Computed
    existingGroupIds,

    // Methods
    initializeUserGroups,
    removeGroup,
    addNewGroup,
    handleAddGroupModalClose,
    handleAddGroupModalConfirm,
    getCurrentGroupIds,
    getCurrentGroupList,
  }
}
