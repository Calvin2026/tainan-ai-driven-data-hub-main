/**
 * @description 全域鍵值編輯 API 管理 composable
 *
 * 功能包含：
 * - 載入全域鍵值資料
 * - 新增全域鍵值
 * - 更新全域鍵值
 */
import { ref } from 'vue'
import { useRouter } from 'vue-router'

import {
  createDatasetKeyAPI,
  getDatasetKeyAPI,
  updateDatasetKeyAPI,
} from '@/apiService/apis/datasetKeyAPI'
import { useToast } from '@/composables/useToast'
import { useGlobalKeyEditForm } from '@/views/GlobalKeyView/GlobalKeyEditView/composables/useGlobalKeyEditForm'
import type { GlobalKeyInfoType } from '@/views/GlobalKeyView/GlobalKeyEditView/types'

/**
 * @description 全域鍵值編輯 composable
 */
export const useGlobalKeyEdit = () => {
  const router = useRouter()
  const { showSuccess } = useToast()
  const {
    handleSubmit,
    getFormData,
    populateFormFromGlobalKey,
    name,
    nameError,
    handleNameBlur,
    key,
    keyError,
    handleKeyBlur,
    description,
    descriptionError,
    handleDescriptionBlur,
    status,
  } = useGlobalKeyEditForm()

  const isLoading = ref(false)
  const globalKey = ref<GlobalKeyInfoType | null>(null)

  /**
   * 載入全域鍵值資料
   */
  const loadGlobalKey = async (id: number): Promise<boolean> => {
    isLoading.value = true
    try {
      const response = await getDatasetKeyAPI(id)
      globalKey.value = response.response
      populateFormFromGlobalKey(response.response)
      return true
    } catch (error) {
      console.error('載入全域鍵值資料時發生錯誤:', error)
      return false
    } finally {
      isLoading.value = false
    }
  }

  /**
   * 新增全域鍵值
   */
  const createGlobalKey = async (): Promise<boolean> => {
    const result = await handleSubmit(async () => {
      isLoading.value = true
      try {
        const formData = getFormData()
        await createDatasetKeyAPI({
          name: formData.name.trim(),
          key: formData.key.trim(),
          description: formData.description.trim(),
          status: formData.status,
          isGlobal: true,
          dataset: null,
        })

        showSuccess('已成功新增欄位')
        router.push({ name: 'globalKeyList' })
        return true
      } catch (error) {
        console.error('建立全域欄位時發生錯誤:', error)
        return false
      } finally {
        isLoading.value = false
      }
    })()
    return result ?? false
  }

  /**
   * 更新全域鍵值
   */
  const updateGlobalKey = async (id: number): Promise<boolean> => {
    const result = await handleSubmit(async () => {
      if (!globalKey.value) {
        console.error('無法更新：缺少全域鍵值資料')
        return false
      }

      isLoading.value = true
      try {
        const formData = getFormData()
        const response = await updateDatasetKeyAPI(id, {
          id,
          name: formData.name.trim(),
          key: formData.key.trim(),
          description: formData.description.trim(),
          status: formData.status,
          isGlobal: globalKey.value.isGlobal,
          dataset: globalKey.value.dataset,
          createdAt: globalKey.value.createdAt,
          updatedAt: globalKey.value.updatedAt,
        })

        globalKey.value = response.response
        showSuccess(`已成功更新欄位「${formData.name}」`)
        router.push({ name: 'globalKeyList' })
        return true
      } catch (error) {
        console.error('更新全域欄位時發生錯誤:', error)
        return false
      } finally {
        isLoading.value = false
      }
    })()
    return result ?? false
  }

  return {
    isLoading,
    globalKey,
    loadGlobalKey,
    createGlobalKey,
    updateGlobalKey,
    // Form fields
    name,
    nameError,
    handleNameBlur,
    key,
    keyError,
    handleKeyBlur,
    description,
    descriptionError,
    handleDescriptionBlur,
    status,
  }
}
