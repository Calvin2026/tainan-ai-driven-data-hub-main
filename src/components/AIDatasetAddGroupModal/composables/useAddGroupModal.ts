/**
 * @description AddGroupModal 群組管理 composable
 *
 * 功能包含：
 * - 使用真實 API 載入所有群組資料
 * - 篩選可用群組（排除已存在的群組）
 * - 群組選擇管理
 */
import { computed, ref } from 'vue'

import type { DatasetGroupInfoForListType } from '@/apiService/apiSchema/datasetGroupAPISchema'
import { getDatasetGroupListAPI } from '@/apiService/apis/datasetGroupAPI'
import { getSelectedGroups, toggleGroupSelection } from '@/components/AIDatasetAddGroupModal/utils'

export const useAddGroupModal = () => {
  const allGroups = ref<DatasetGroupInfoForListType[]>([])
  const selectedIds = ref<number[]>([])
  const isLoading = ref(false)

  /**
   * 載入所有群組資料
   */
  const loadAllGroups = async () => {
    isLoading.value = true
    try {
      const { response } = await getDatasetGroupListAPI()
      allGroups.value = response.list
    } catch (error) {
      console.error('載入群組列表時發生錯誤:', error)
      allGroups.value = []
    } finally {
      isLoading.value = false
    }
  }

  /**
   * 取得可用群組（排除已存在的群組）
   */
  const getAvailableGroups = (existingGroupIds: number[] = []): DatasetGroupInfoForListType[] => {
    return allGroups.value.filter((group) => !existingGroupIds.includes(group.id))
  }

  /**
   * 處理群組選擇切換
   */
  const handleToggleGroup = (groupId: number) => {
    selectedIds.value = toggleGroupSelection(groupId, selectedIds.value)
  }

  /**
   * 處理全選/取消全選
   */
  const handleToggleAll = (filteredGroups: DatasetGroupInfoForListType[]) => {
    if (selectedIds.value.length === filteredGroups.length) {
      selectedIds.value = []
    } else {
      selectedIds.value = filteredGroups.map((group) => group.id)
    }
  }

  /**
   * 取得已選擇的群組資料
   */
  const getSelectedGroupsData = () => {
    return getSelectedGroups(selectedIds.value, allGroups.value)
  }

  /**
   * 重置表單狀態
   */
  const resetForm = () => {
    selectedIds.value = []
    isLoading.value = false
  }

  // Computed properties
  const hasSelectedGroups = computed(() => selectedIds.value.length > 0)
  const selectedGroupsCount = computed(() => selectedIds.value.length)

  return {
    // State
    selectedIds,
    isLoading,

    // Computed
    hasSelectedGroups,
    selectedGroupsCount,

    // Methods
    loadAllGroups,
    getAvailableGroups,
    handleToggleGroup,
    handleToggleAll,
    getSelectedGroupsData,
    resetForm,
  }
}
