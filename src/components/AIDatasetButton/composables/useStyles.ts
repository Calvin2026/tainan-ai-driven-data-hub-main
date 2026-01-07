/**
 * @description AIDatasetButton 樣式管理 composable
 *
 * 功能包含：
 * - 尺寸樣式計算
 * - 變體樣式計算
 * - 基礎樣式組合
 * - 圖示樣式計算
 * - 響應式字級支援
 *
 * @param params 樣式計算參數
 * @returns 計算後的樣式類別
 */
import { type ComputedRef, computed } from 'vue'

import type { AIDatasetButtonPropTypes } from '@/components/AIDatasetButton/types'
import { BUTTON_TEXT_SIZES } from '@/constants/typographyConstants'

/**
 * useStyles 參數類型
 */
export interface UseStylesParamsType {
  /**
   * 按鈕尺寸
   */
  size: ComputedRef<AIDatasetButtonPropTypes['size']>

  /**
   * 按鈕樣式變體
   */
  variant: ComputedRef<AIDatasetButtonPropTypes['variant']>

  /**
   * 是否有圖示
   */
  icon?: ComputedRef<unknown>

  /**
   * 是否有文字內容
   */
  hasText: ComputedRef<boolean>

  /**
   * 是否禁用
   */
  disabled?: ComputedRef<boolean | undefined>
}

/**
 * useStyles 返回類型
 */
export interface UseStylesReturnType {
  /**
   * 基礎樣式類別
   */
  baseClasses: ComputedRef<(string | Record<string, boolean>)[]>

  /**
   * 圖示樣式類別
   */
  iconClasses: ComputedRef<(string | Record<string, boolean>)[]>
}

/**
 * 尺寸樣式對應表（不含字級）
 */
const SIZE_CLASSES: Record<NonNullable<AIDatasetButtonPropTypes['size']>, string> = {
  small: 'w-8 h-8',
  medium: 'px-4 py-2',
  full: 'w-full py-3 px-4',
}

/**
 * 變體樣式對應表
 */
const VARIANT_CLASSES: Record<NonNullable<AIDatasetButtonPropTypes['variant']>, string> = {
  default:
    'bg-slate-100/80 border-slate-200/60 text-slate-700 hover:bg-slate-300/80 hover:text-slate-800',
  success: 'bg-green-100/80 border-green-200/60 text-green-700 hover:bg-green-200/80',
  danger: 'bg-red-100/80 border-red-200/60 text-red-600 hover:bg-red-200/80',
}

/**
 * 基礎樣式類別
 */
const BASE_STYLE_CLASSES = [
  'backdrop-blur-sm border rounded-2xl shadow-lg shadow-black/10 font-medium',
  'focus:outline-none transition-all duration-200 cursor-pointer',
  'hover:shadow-xl hover:scale-[1.02]',
  'flex items-center justify-center',
]

/**
 * 圖示尺寸
 */
const ICON_SIZE = 'w-4 h-4'

/**
 * AIDatasetButton 樣式管理 composable
 */
export function useStyles(params: UseStylesParamsType): UseStylesReturnType {
  const { size, variant, icon, hasText, disabled } = params

  const sizeClasses = computed(() => SIZE_CLASSES[size.value || 'medium'])

  const variantClasses = computed(() => VARIANT_CLASSES[variant.value || 'default'])

  // 直接使用響應式字級類別
  const textSizeClass = computed(() => {
    const sizeKey = size.value || 'medium'
    return BUTTON_TEXT_SIZES[sizeKey]
  })

  const baseClasses = computed(() => [
    ...BASE_STYLE_CLASSES,
    sizeClasses.value,
    textSizeClass.value,
    variantClasses.value,
    {
      'space-x-2': !!icon?.value && hasText.value,
      'opacity-40 grayscale cursor-not-allowed hover:scale-100 hover:shadow-lg': !!disabled?.value,
    },
  ])

  const iconClasses = computed(() => [ICON_SIZE, { 'mr-0': !hasText.value }])

  return {
    baseClasses,
    iconClasses,
  }
}
