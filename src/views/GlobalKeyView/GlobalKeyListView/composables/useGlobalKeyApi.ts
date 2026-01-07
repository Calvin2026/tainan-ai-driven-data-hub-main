/**
 * @description GlobalKey API 管理 composable
 *
 * 功能包含：
 * - 全域鍵值列表載入
 * - 全域鍵值狀態更新
 * - 全域鍵值刪除
 * - 全域鍵值資料管理
 */
import { onMounted, ref } from 'vue'

import {
  deleteDatasetKeyAPI,
  getDatasetKeyListByFilterAPI,
  updateDatasetKeyAPI,
} from '@/apiService/apis/datasetKeyAPI'
import type { GlobalKeyInfoForListType } from '@/views/GlobalKeyView/GlobalKeyListView/types'

/**
 * @description 全域鍵值 API 管理 composable
 *
 * @returns 包含全域鍵值 API 操作的方法和資料
 */
export const useGlobalKeyApi = () => {
  const globalKeys = ref<GlobalKeyInfoForListType[]>([])
  const isLoading = ref(false)

  /**
   * 載入全域鍵值列表
   */
  const loadGlobalKeys = async (): Promise<void> => {
    isLoading.value = true
    try {
      const response = await getDatasetKeyListByFilterAPI({ isGlobal: true })
      globalKeys.value = response.response.list
    } catch (error) {
      console.error('載入全域鍵值列表時發生錯誤:', error)
    } finally {
      isLoading.value = false
    }
  }

  /**
   * 根據 ID 尋找全域鍵值
   */
  const findGlobalKeyById = (id: number): GlobalKeyInfoForListType | undefined => {
    return globalKeys.value.find((key) => key.id === id)
  }

  /**
   * 更新全域鍵值
   */
  const updateGlobalKey = async (id: number, data: GlobalKeyInfoForListType): Promise<boolean> => {
    try {
      await updateDatasetKeyAPI(id, data)
      const index = globalKeys.value.findIndex((key) => key.id === id)
      if (index !== -1) {
        globalKeys.value[index] = data
      }
      return true
    } catch (error) {
      console.error('更新全域鍵值時發生錯誤:', error)
      return false
    }
  }

  /**
   * 刪除全域鍵值
   */
  const deleteGlobalKey = async (id: number): Promise<boolean> => {
    try {
      await deleteDatasetKeyAPI(id)
      const index = globalKeys.value.findIndex((key) => key.id === id)
      if (index !== -1) {
        globalKeys.value.splice(index, 1)
      }
      return true
    } catch (error) {
      console.error('刪除全域鍵值時發生錯誤:', error)
      return false
    }
  }

  onMounted(() => {
    loadGlobalKeys()
  })

  return {
    isLoading,
    globalKeys,
    loadGlobalKeys,
    findGlobalKeyById,
    updateGlobalKey,
    deleteGlobalKey,
  }
}
