/**
 * @description 資料群組 API 管理 composable
 *
 * 功能包含：
 * - 群組列表資料載入與管理
 * - 基本 CRUD API 呼叫
 * - 載入狀態與錯誤處理
 * - 資料狀態管理
 */
import { ref } from 'vue'

import type { UpdateDatasetGroupRequestType } from '@/apiService/apiSchema/datasetGroupAPISchema'
import {
  deleteDatasetGroupAPI,
  getDatasetGroupListAPI,
  updateDatasetGroupAPI,
} from '@/apiService/apis/datasetGroupAPI'

import type { GroupType } from '../types'

export const useDatasetGroupApi = () => {
  const groups = ref<GroupType[]>([])
  const isLoading = ref(false)

  /**
   * 載入群組列表
   */
  const loadGroups = async (): Promise<void> => {
    try {
      isLoading.value = true

      const response = await getDatasetGroupListAPI()
      groups.value = response.response.list
    } catch (err) {
      console.error('Failed to load groups:', err)
      throw err
    } finally {
      isLoading.value = false
    }
  }

  /**
   * 更新群組
   */
  const updateGroup = async (id: number, data: UpdateDatasetGroupRequestType): Promise<void> => {
    try {
      await updateDatasetGroupAPI(id, data)

      // 更新本地狀態
      const group = groups.value.find((g) => g.id === id)
      if (group) {
        Object.assign(group, {
          name: data.name,
          description: data.description,
          status: data.status,
          updatedAt: data.updatedAt,
        })
      }
    } catch (err) {
      console.error('Failed to update group:', err)
      throw err
    }
  }

  /**
   * 刪除群組
   */
  const deleteGroup = async (id: number): Promise<void> => {
    try {
      await deleteDatasetGroupAPI(id)

      // 從本地狀態中移除
      groups.value = groups.value.filter((g) => g.id !== id)
    } catch (err) {
      console.error('Failed to delete group:', err)
      throw err
    }
  }

  /**
   * 根據 ID 查找群組
   */
  const findGroupById = (id: number): GroupType | undefined => {
    return groups.value.find((g) => g.id === id)
  }

  return {
    // 狀態
    groups,
    isLoading,

    // 方法
    loadGroups,
    updateGroup,
    deleteGroup,
    findGroupById,
  }
}
