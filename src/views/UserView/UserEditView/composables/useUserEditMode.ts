/**
 * @description 使用者編輯模式管理 composable
 *
 * 功能包含：
 * - 新增/編輯模式判斷
 * - 路由參數解析
 * - 頁面標題計算
 * - 模式相關的計算屬性
 */
import { computed } from 'vue'
import { useRoute } from 'vue-router'

import type { UserEditModeType } from '@/views/UserView/UserEditView/types'

export const useUserEditMode = () => {
  const route = useRoute()

  /**
   * 當前模式（新增或編輯）
   */
  const mode = computed<UserEditModeType>(() => {
    return route.name === 'userCreate' ? 'create' : 'edit'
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
   * 解析使用者 ID
   */
  const userId = computed(() => {
    if (route.name === 'userCreate') {
      return null
    }
    const id = route.params.id
    return typeof id === 'string' ? parseInt(id, 10) : null
  })

  /**
   * 頁面標題
   */
  const pageTitle = computed(() => {
    return mode.value === 'create' ? '新增人員' : '編輯人員'
  })

  /**
   * 提交按鈕文字
   */
  const submitButtonText = computed(() => {
    return mode.value === 'create' ? '新增人員' : '儲存變更'
  })

  /**
   * 是否需要密碼欄位
   */
  const requiresPassword = computed(() => {
    return mode.value === 'create'
  })

  return {
    // 模式資訊
    mode,
    isCreateMode,
    isEditMode,
    userId,

    // UI 相關
    pageTitle,
    submitButtonText,
    requiresPassword,
  }
}
