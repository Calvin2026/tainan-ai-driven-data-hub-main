/**
 * @description 資料集鍵值編輯 API 管理 composable
 *
 * 功能包含：
 * - 載入資料集鍵值資料
 * - 新增資料集鍵值（isGlobal: false，dataset.id 為當前資料集 ID）
 * - 更新資料集鍵值
 */
import { ref } from 'vue'
import { useRouter } from 'vue-router'

import { getDatasetAPI } from '@/apiService/apis/datasetAPI'
import {
  createDatasetKeyAPI,
  getDatasetKeyAPI,
  updateDatasetKeyAPI,
} from '@/apiService/apis/datasetKeyAPI'
import { useToast } from '@/composables/useToast'
import { useDatasetKeyEditForm } from '@/views/DatasetView/DatasetEditView/tabs/TabKey/TabKeyEdit/composables/useDatasetKeyEditForm'
import type { DatasetKeyInfoType } from '@/views/DatasetView/DatasetEditView/tabs/TabKey/TabKeyEdit/types'

/**
 * @description 資料集鍵值編輯 composable
 */
export const useDatasetKeyEdit = () => {
  const router = useRouter()
  const { showSuccess } = useToast()
  const {
    handleSubmit,
    getFormData,
    populateFormFromDatasetKey,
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
  } = useDatasetKeyEditForm()

  const isLoading = ref(false)
  const datasetKey = ref<DatasetKeyInfoType | null>(null)

  /**
   * 載入資料集鍵值資料
   */
  const loadDatasetKey = async (id: number): Promise<boolean> => {
    isLoading.value = true
    try {
      const response = await getDatasetKeyAPI(id)
      datasetKey.value = response.response
      populateFormFromDatasetKey(response.response)
      return true
    } catch (error) {
      console.error('載入資料集鍵值資料時發生錯誤:', error)
      return false
    } finally {
      isLoading.value = false
    }
  }

  /**
   * 新增資料集鍵值
   * isGlobal: false，dataset.id 為當前資料集 ID
   */
  const createDatasetKey = async (datasetId: number): Promise<boolean> => {
    const result = await handleSubmit(async () => {
      isLoading.value = true
      try {
        const formData = getFormData()

        // 取得資料集資料
        const datasetResponse = await getDatasetAPI(datasetId)
        const datasetInfo = datasetResponse.response

        await createDatasetKeyAPI({
          name: formData.name.trim(),
          key: formData.key.trim(),
          description: formData.description.trim(),
          status: formData.status,
          isGlobal: false,
          dataset: {
            id: datasetInfo.id,
            name: datasetInfo.name,
            description: datasetInfo.description,
            parsingMethod: datasetInfo.parsingMethod,
            status: datasetInfo.status,
            isAppendDate: datasetInfo.isAppendDate,
            fileSizeMbLimit: datasetInfo.fileSizeMbLimit,
            note: datasetInfo.note,
            createdAt: datasetInfo.createdAt.toString(),
            updatedAt: datasetInfo.updatedAt.toString(),
          },
        })

        showSuccess('已成功新增欄位')
        router.push({ name: 'datasetEditKeyList', params: { id: datasetId.toString() } })
        return true
      } catch (error) {
        console.error('建立資料集欄位時發生錯誤:', error)
        return false
      } finally {
        isLoading.value = false
      }
    })()
    return result ?? false
  }

  /**
   * 更新資料集鍵值
   */
  const updateDatasetKey = async (id: number): Promise<boolean> => {
    const result = await handleSubmit(async () => {
      if (!datasetKey.value) {
        console.error('無法更新：缺少資料集鍵值資料')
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
          isGlobal: datasetKey.value.isGlobal,
          dataset: datasetKey.value.dataset,
          createdAt: datasetKey.value.createdAt,
          updatedAt: datasetKey.value.updatedAt,
        })

        datasetKey.value = response.response
        showSuccess(`已成功更新欄位「${formData.name}」`)

        // 跳轉回 Key 列表
        if (datasetKey.value.dataset?.id) {
          router.push({
            name: 'datasetEditKeyList',
            params: { id: datasetKey.value.dataset.id.toString() },
          })
        }
        return true
      } catch (error) {
        console.error('更新資料集欄位時發生錯誤:', error)
        return false
      } finally {
        isLoading.value = false
      }
    })()
    return result ?? false
  }

  return {
    isLoading,
    datasetKey,
    loadDatasetKey,
    createDatasetKey,
    updateDatasetKey,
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
