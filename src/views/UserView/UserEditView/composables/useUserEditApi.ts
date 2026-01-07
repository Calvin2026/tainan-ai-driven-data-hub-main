/**
 * @description 使用者編輯 API 操作 composable
 *
 * 功能包含：
 * - 使用者資料 CRUD 操作
 * - 資料集群組列表載入
 * - 角色列表載入
 * - 純 API 層，不包含 UI 邏輯
 */
import { ref } from 'vue'

import type { DatasetGroupInfoForListType } from '@/apiService/apiSchema/datasetGroupAPISchema'
import type {
  CreateUserRequestType,
  UpdateUserRequestType,
} from '@/apiService/apiSchema/userAPISchema'
import { getDatasetGroupListAPI } from '@/apiService/apis/datasetGroupAPI'
import { getRoleListAPI } from '@/apiService/apis/roleAPI'
import { createUserAPI, getUserAPI, updateUserAPI } from '@/apiService/apis/userAPI'
import type { UserRoleType } from '@/types/userTypes'
import type { UserEditUserType } from '@/views/UserView/UserEditView/types'

export const useUserEditApi = () => {
  const isLoading = ref(false)
  const user = ref<UserEditUserType | null>(null)
  const datasetGroupOptions = ref<DatasetGroupInfoForListType[]>([])
  const roleOptions = ref<{ value: number; label: string }[]>([])
  const allRoles = ref<UserRoleType[]>([])

  /**
   * 載入使用者資料
   */
  const loadUser = async (userId: number): Promise<void> => {
    isLoading.value = true
    try {
      const response = await getUserAPI(userId)
      user.value = response.response
    } catch (error) {
      console.error('載入使用者資料時發生錯誤:', error)
      // 錯誤已由 apiManager 的 errorHandler 處理
      user.value = null
    } finally {
      isLoading.value = false
    }
  }

  /**
   * 載入資料集群組選項
   */
  const loadDatasetGroups = async (): Promise<void> => {
    try {
      const response = await getDatasetGroupListAPI()
      datasetGroupOptions.value = response.response.list || []
    } catch (error) {
      console.error('載入群組列表時發生錯誤:', error)
      // 錯誤已由 apiManager 的 errorHandler 處理
      datasetGroupOptions.value = []
    }
  }

  /**
   * 載入角色選項
   */
  const loadRoles = async (): Promise<void> => {
    try {
      const response = await getRoleListAPI()
      allRoles.value = response.response.list
      roleOptions.value = response.response.list.map((role) => ({
        value: role.id,
        label: role.name,
      }))
    } catch (error) {
      console.error('載入角色列表時發生錯誤:', error)
      // 錯誤已由 apiManager 的 errorHandler 處理
      allRoles.value = []
      roleOptions.value = []
    }
  }

  /**
   * 創建新使用者
   */
  const createUser = async (userData: CreateUserRequestType): Promise<void> => {
    isLoading.value = true
    try {
      await createUserAPI(userData)
    } catch (error) {
      console.error('新增人員時發生錯誤:', error)
      throw error // 讓呼叫方處理錯誤
    } finally {
      isLoading.value = false
    }
  }

  /**
   * 更新使用者資料
   */
  const updateUser = async (userId: number, userData: UpdateUserRequestType): Promise<void> => {
    isLoading.value = true
    try {
      await updateUserAPI(userId, userData)
    } catch (error) {
      console.error('更新使用者時發生錯誤:', error)
      throw error // 讓呼叫方處理錯誤
    } finally {
      isLoading.value = false
    }
  }

  /**
   * 初始化所有必要的資料
   */
  const initializeData = async (): Promise<void> => {
    await Promise.all([loadDatasetGroups(), loadRoles()])
  }

  return {
    // 狀態
    isLoading,
    user,
    datasetGroupOptions,
    roleOptions,
    allRoles,

    // 方法
    loadUser,
    loadDatasetGroups,
    loadRoles,
    createUser,
    updateUser,
    initializeData,
  }
}
