/**
 * @description 資料集 API 管理 composable
 *
 * 功能包含：
 * - 資料集列表資料載入與管理
 * - 資料集群組列表載入
 * - 基本 CRUD API 呼叫
 * - 載入狀態與錯誤處理
 * - 資料狀態管理
 */
import { ref } from 'vue'

import type { UpdateDatasetRequestType } from '@/apiService/apiSchema/datasetAPISchema'
import type { GetDatasetGroupListResponseType } from '@/apiService/apiSchema/datasetGroupAPISchema'
import {
  deleteDatasetListAPI,
  getDatasetListAPI,
  updateDatasetListAPI,
} from '@/apiService/apis/datasetAPI'
import { getDatasetGroupListAPI } from '@/apiService/apis/datasetGroupAPI'
import { USER_ROLES } from '@/constants/roleConstants'
import { useAuthStore } from '@/stores/authStore'

import type { DatasetType } from '../types'

export const useDatasetApi = () => {
  const authStore = useAuthStore()
  const datasets = ref<DatasetType[]>([])
  const availableGroups = ref<GetDatasetGroupListResponseType['list']>([])
  const isLoading = ref(false)

  /**
   * 載入資料集列表
   */
  const loadDatasets = async (): Promise<void> => {
    try {
      isLoading.value = true

      const response = await getDatasetListAPI()
      let filteredList = response.response.list

      // 如果是普通使用者（USER），只顯示所屬群組的資料集
      if (authStore.hasRole(USER_ROLES.USER.id)) {
        const userGroupIds = authStore.user?.datasetGroupList?.map((g) => g.id) || []
        filteredList = filteredList.filter((dataset) =>
          dataset.datasetGroupList.some((group) => userGroupIds.includes(group.id)),
        )
      }

      datasets.value = filteredList
    } catch (err) {
      console.error('Failed to load datasets:', err)
      throw err
    } finally {
      isLoading.value = false
    }
  }

  /**
   * 載入可用的資料集群組列表
   */
  const loadAvailableGroups = async (): Promise<void> => {
    try {
      const response = await getDatasetGroupListAPI()
      availableGroups.value = response.response.list
    } catch (err) {
      console.error('Failed to load available groups:', err)
      throw err
    }
  }

  /**
   * 更新資料集
   */
  const updateDataset = async (id: number, data: UpdateDatasetRequestType): Promise<void> => {
    try {
      await updateDatasetListAPI(id, data)

      const dataset = datasets.value.find((d) => d.id === id)
      if (dataset) {
        Object.assign(dataset, data)
      }
    } catch (err) {
      console.error('Failed to update dataset:', err)
      throw err
    }
  }

  /**
   * 刪除資料集
   */
  const deleteDataset = async (id: number): Promise<void> => {
    try {
      await deleteDatasetListAPI(id)

      // 從本地狀態中移除
      datasets.value = datasets.value.filter((d) => d.id !== id)
    } catch (err) {
      console.error('Failed to delete dataset:', err)
      throw err
    }
  }

  /**
   * 根據 ID 查找資料集
   */
  const findDatasetById = (id: number): DatasetType | undefined => {
    return datasets.value.find((d) => d.id === id)
  }

  return {
    // 狀態
    datasets,
    availableGroups,
    isLoading,

    // 方法
    loadDatasets,
    loadAvailableGroups,
    updateDataset,
    deleteDataset,
    findDatasetById,
  }
}
