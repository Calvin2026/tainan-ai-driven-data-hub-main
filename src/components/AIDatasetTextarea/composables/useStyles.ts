/**
 * @description AIDatasetTextarea 樣式管理 composable
 *
 * 功能包含：
 * - 尺寸樣式計算
 * - Textarea 樣式組合
 * - Label 樣式計算
 * - 容器樣式計算
 * - 錯誤狀態樣式
 * - 響應式字級支援
 *
 * @param params 樣式計算參數
 * @returns 計算後的樣式類別
 */
import { type ComputedRef, computed } from 'vue'

import type { AIDatasetTextareaPropTypes } from '@/components/AIDatasetTextarea/types'
import { INPUT_TEXT_SIZES, LABEL_TEXT_SIZE } from '@/constants/typographyConstants'

/**
 * useStyles 參數類型
 */
export interface UseStylesParamsType {
  /**
   * Textarea 尺寸
   */
  size: AIDatasetTextareaPropTypes['size']

  /**
   * 是否禁用
   */
  disabled: boolean

  /**
   * 是否有錯誤
   */
  hasError: boolean
}

/**
 * useStyles 返回類型
 */
export interface UseStylesReturnType {
  /**
   * Textarea 樣式類別
   */
  textareaClasses: ComputedRef<(string | Record<string, boolean>)[]>

  /**
   * Label 樣式類別
   */
  labelClasses: ComputedRef<string>

  /**
   * 容器樣式類別
   */
  containerClasses: ComputedRef<string>
}

/**
 * 尺寸樣式對應表（不含字級）
 */
const SIZE_CLASSES: Record<NonNullable<AIDatasetTextareaPropTypes['size']>, string> = {
  small: 'px-3 py-2',
  medium: 'px-4 py-3',
  full: 'w-full px-4 py-3',
}

/**
 * 基礎 Textarea 樣式類別
 */
const BASE_TEXTAREA_CLASSES = [
  'bg-white/40 backdrop-blur-sm border border-slate-300/50 rounded-2xl',
  'text-slate-600 placeholder-slate-400',
  'focus:outline-none focus:ring-2 focus:ring-slate-300 focus:border-slate-300',
  'transition-all duration-200',
  'disabled:bg-slate-100/50 disabled:text-slate-400 disabled:cursor-not-allowed',
  'resize-y min-h-[80px]',
]

/**
 * 錯誤狀態樣式類別
 */
const ERROR_TEXTAREA_CLASSES = ['border-red-300 focus:ring-red-300 focus:border-red-300']

/**
 * Label 基礎樣式類別（不含字級）
 */
const LABEL_BASE_CLASSES = 'block font-medium text-slate-700 mb-2'

/**
 * 容器樣式類別
 */
const CONTAINER_CLASSES = 'w-full'

/**
 * AIDatasetTextarea 樣式管理 composable
 */
export function useStyles(params: UseStylesParamsType): UseStylesReturnType {
  const { size, disabled, hasError } = params

  const sizeClasses = computed(() => SIZE_CLASSES[size || 'medium'])

  // 直接使用響應式字級類別
  const textSizeClass = computed(() => {
    const sizeKey = size || 'medium'
    return INPUT_TEXT_SIZES[sizeKey]
  })

  const textareaClasses = computed(() => [
    ...BASE_TEXTAREA_CLASSES,
    sizeClasses.value,
    textSizeClass.value,
    {
      'cursor-not-allowed': disabled,
    },
    ...(hasError ? ERROR_TEXTAREA_CLASSES : []),
  ])

  const labelClasses = computed(() => `${LABEL_BASE_CLASSES} ${LABEL_TEXT_SIZE}`)

  const containerClasses = computed(() => CONTAINER_CLASSES)

  return {
    textareaClasses,
    labelClasses,
    containerClasses,
  }
}
