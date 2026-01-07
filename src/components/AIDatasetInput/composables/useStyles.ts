/**
 * @description AIDatasetInput 樣式管理 composable
 *
 * 功能包含：
 * - 尺寸樣式計算
 * - 輸入框樣式組合
 * - Label 樣式計算
 * - 容器樣式計算
 * - 錯誤狀態樣式
 * - 響應式字級支援
 *
 * @param params 樣式計算參數
 * @returns 計算後的樣式類別
 */
import { type ComputedRef, computed } from 'vue'

import type { AIDatasetInputPropTypes } from '@/components/AIDatasetInput/types'
import { INPUT_TEXT_SIZES, LABEL_TEXT_SIZE } from '@/constants/typographyConstants'

/**
 * useStyles 參數類型
 */
export interface UseStylesParamsType {
  /**
   * 輸入框尺寸
   */
  size: AIDatasetInputPropTypes['size']

  /**
   * 是否有右側圖示
   */
  hasRightIcon: boolean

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
   * 輸入框樣式類別
   */
  inputClasses: ComputedRef<(string | Record<string, boolean>)[]>

  /**
   * Label 樣式類別
   */
  labelClasses: ComputedRef<string>

  /**
   * 容器樣式類別
   */
  containerClasses: ComputedRef<string>

  /**
   * 右側圖示按鈕樣式類別
   */
  rightIconButtonClasses: ComputedRef<string>
}

/**
 * 尺寸樣式對應表（不含字級）
 */
const SIZE_CLASSES: Record<NonNullable<AIDatasetInputPropTypes['size']>, string> = {
  small: 'px-3 py-2',
  medium: 'px-4 py-3',
  full: 'w-full px-4 py-3',
}

/**
 * 右側圖示間距對應表
 */
const RIGHT_ICON_PADDING: Record<NonNullable<AIDatasetInputPropTypes['size']>, string> = {
  small: 'pr-10',
  medium: 'pr-12',
  full: 'pr-12',
}

/**
 * 基礎輸入框樣式類別
 */
const BASE_INPUT_CLASSES = [
  'bg-white/40 backdrop-blur-sm border border-slate-300/50 rounded-2xl',
  'text-slate-600 placeholder-slate-400',
  'focus:outline-none focus:ring-2 focus:ring-slate-300 focus:border-slate-300',
  'transition-all duration-200',
  'disabled:bg-slate-100/50 disabled:text-slate-400 disabled:cursor-not-allowed',
]

/**
 * 錯誤狀態樣式類別
 */
const ERROR_INPUT_CLASSES = ['border-red-300 focus:ring-red-300 focus:border-red-300']

/**
 * Label 基礎樣式類別（不含字級）
 */
const LABEL_BASE_CLASSES = 'block font-medium text-slate-500 mb-2'

/**
 * 容器樣式類別
 */
const CONTAINER_CLASSES = 'relative'

/**
 * 右側圖示按鈕樣式類別
 */
const RIGHT_ICON_BUTTON_CLASSES = 'absolute inset-y-0 right-0 pr-4 flex items-center cursor-pointer'

/**
 * AIDatasetInput 樣式管理 composable
 */
export function useStyles(params: UseStylesParamsType): UseStylesReturnType {
  const { size, hasRightIcon, disabled, hasError } = params

  const sizeClasses = computed(() => SIZE_CLASSES[size || 'medium'])

  const rightIconPadding = computed(() =>
    hasRightIcon ? RIGHT_ICON_PADDING[size || 'medium'] : '',
  )

  // 直接使用響應式字級類別
  const textSizeClass = computed(() => {
    const sizeKey = size || 'medium'
    return INPUT_TEXT_SIZES[sizeKey]
  })

  const inputClasses = computed(() => [
    ...BASE_INPUT_CLASSES,
    sizeClasses.value,
    textSizeClass.value,
    rightIconPadding.value,
    {
      'cursor-not-allowed': disabled,
    },
    ...(hasError ? ERROR_INPUT_CLASSES : []),
  ])

  const labelClasses = computed(() => `${LABEL_BASE_CLASSES} ${LABEL_TEXT_SIZE}`)

  const containerClasses = computed(() => CONTAINER_CLASSES)

  const rightIconButtonClasses = computed(() => RIGHT_ICON_BUTTON_CLASSES)

  return {
    inputClasses,
    labelClasses,
    containerClasses,
    rightIconButtonClasses,
  }
}
