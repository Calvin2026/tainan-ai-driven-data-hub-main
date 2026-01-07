/**
 * @description AIDatasetErrorMessage 樣式管理 composable
 *
 * 功能包含：
 * - 統一錯誤訊息樣式
 * - 間距管理
 */
import { type ComputedRef, computed } from 'vue'

import type { AIDatasetErrorMessagePropTypes } from '@/components/AIDatasetErrorMessage/types'

/**
 * useStyles 參數類型
 */
export interface UseStylesParamsType {
  /**
   * 錯誤訊息間距
   */
  spacing: AIDatasetErrorMessagePropTypes['spacing']
}

/**
 * useStyles 返回類型
 */
export interface UseStylesReturnType {
  /**
   * 錯誤訊息樣式類別
   */
  errorClasses: ComputedRef<string>
}

/**
 * 間距樣式對應表
 */
const SPACING_CLASSES: Record<NonNullable<AIDatasetErrorMessagePropTypes['spacing']>, string> = {
  small: 'mt-1',
  default: 'mt-2',
}

/**
 * 基礎錯誤訊息樣式類別
 */
const BASE_ERROR_CLASSES = 'text-sm text-red-500/90 px-4'

/**
 * AIDatasetErrorMessage 樣式管理 composable
 */
export function useStyles(params: UseStylesParamsType): UseStylesReturnType {
  const { spacing } = params

  const spacingClass = computed(() => SPACING_CLASSES[spacing || 'default'])

  const errorClasses = computed(() => `${spacingClass.value} ${BASE_ERROR_CLASSES}`)

  return {
    errorClasses,
  }
}
