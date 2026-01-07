/**
 * @description 資料集鍵值編輯模式管理 composable
 *
 * 功能包含：
 * - 判斷當前頁面模式 (新增/編輯)
 * - 提供模式相關的衍生狀態和文字
 * - 從路由參數取得資料集鍵值 ID 或 datasetId
 */
import { computed } from 'vue'
import { useRoute } from 'vue-router'

import type { DatasetKeyEditModeType } from '@/views/DatasetView/DatasetEditView/tabs/TabKey/TabKeyEdit/types'

export const useDatasetKeyEditMode = () => {
  const route = useRoute()

  /**
   * 當前編輯模式 (create/edit)
   */
  const mode = computed<DatasetKeyEditModeType>(() => {
    return route.name === 'datasetKeyCreate' ? 'create' : 'edit'
  })

  /**
   * 是否為新增模式
   */
  const isCreateMode = computed(() => mode.value === 'create')

  /**
   * 是否為編輯模式
   */
  const isEditMode = computed(() => mode.value === 'edit')

  /**
   * 送出按鈕文字
   */
  const submitButtonText = computed(() => {
    return mode.value === 'create' ? '建立欄位' : '儲存變更'
  })

  /**
   * 資料集鍵值 ID (編輯模式下才有值)
   * 從路由參數 keyId 取得
   */
  const datasetKeyId = computed(() => {
    if (route.name === 'datasetKeyCreate') {
      return null
    }
    const id = route.params.keyId
    return typeof id === 'string' ? parseInt(id, 10) : null
  })

  /**
   * 資料集 ID (從父路由參數取得)
   */
  const datasetId = computed(() => {
    const id = route.params.id
    return typeof id === 'string' ? parseInt(id, 10) : null
  })

  return {
    mode,
    isCreateMode,
    isEditMode,
    submitButtonText,
    datasetKeyId,
    datasetId,
  }
}
