/**
 * @description 全域鍵值編輯模式管理 composable
 *
 * 功能包含：
 * - 判斷當前頁面模式 (新增/編輯)
 * - 提供模式相關的衍生狀態和文字
 * - 從路由參數取得全域鍵值 ID
 */
import { computed } from 'vue'
import { useRoute } from 'vue-router'

import type { GlobalKeyEditModeType } from '@/views/GlobalKeyView/GlobalKeyEditView/types'

export const useGlobalKeyEditMode = () => {
  const route = useRoute()

  /**
   * 當前編輯模式 (create/edit)
   */
  const mode = computed<GlobalKeyEditModeType>(() => {
    return route.name === 'globalKeyCreate' ? 'create' : 'edit'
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
   * 頁面標題
   */
  const pageTitle = computed(() => {
    return mode.value === 'create' ? '新增全域欄位' : '編輯全域欄位'
  })

  /**
   * 送出按鈕文字
   */
  const submitButtonText = computed(() => {
    return mode.value === 'create' ? '建立欄位' : '儲存變更'
  })

  /**
   * 全域鍵值 ID (編輯模式下才有值)
   */
  const globalKeyId = computed(() => {
    if (route.name === 'globalKeyCreate') {
      return null
    }
    const id = route.params.id
    return typeof id === 'string' ? parseInt(id, 10) : null
  })

  return {
    mode,
    isCreateMode,
    isEditMode,
    pageTitle,
    submitButtonText,
    globalKeyId,
  }
}
