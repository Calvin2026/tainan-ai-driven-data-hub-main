/**
 * @description AIDatasetToast 樣式管理 composable
 *
 * 功能包含：
 * - 嚴重性級別樣式計算
 * - 基礎樣式組合
 * - Glassmorphism 視覺風格
 * - 圖示樣式計算
 *
 * @param params 樣式計算參數
 * @returns 計算後的樣式類別
 */
import { type ComputedRef, computed } from 'vue'

import type { ToastSeverityType } from '@/components/AIDatasetToast/types'

/**
 * useStyles 參數類型
 */
export interface UseStylesParamsType {
  /**
   * Toast 嚴重性級別
   */
  severity: ComputedRef<ToastSeverityType>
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
  iconClasses: ComputedRef<string>

  /**
   * 關閉按鈕樣式類別
   */
  closeButtonClasses: ComputedRef<string>
}

/**
 * 嚴重性級別樣式對應表
 */
const SEVERITY_CLASSES: Record<ToastSeverityType, string> = {
  success: 'bg-green-100/90 border-green-200/70 text-green-800',
  info: 'bg-blue-100/90 border-blue-200/70 text-blue-800',
  warn: 'bg-yellow-100/90 border-yellow-200/70 text-yellow-800',
  error: 'bg-red-100/90 border-red-200/70 text-red-800',
}

/**
 * 圖示顏色樣式對應表
 */
const ICON_COLOR_CLASSES: Record<ToastSeverityType, string> = {
  success: 'text-green-600',
  info: 'text-blue-600',
  warn: 'text-yellow-600',
  error: 'text-red-600',
}

/**
 * 關閉按鈕顏色樣式對應表
 */
const CLOSE_BUTTON_CLASSES: Record<ToastSeverityType, string> = {
  success: 'text-green-600 hover:text-green-800',
  info: 'text-blue-600 hover:text-blue-800',
  warn: 'text-yellow-600 hover:text-yellow-800',
  error: 'text-red-600 hover:text-red-800',
}

/**
 * 基礎樣式類別
 */
const BASE_STYLE_CLASSES = [
  'fixed top-4 left-1/2 transform -translate-x-1/2',
  'backdrop-blur-md border rounded-2xl shadow-xl shadow-black/20',
  'px-6 py-4 min-w-80 max-w-lg',
  'flex items-center space-x-3',
  'font-medium z-50',
  'transition-all duration-300',
]

/**
 * 圖示基礎樣式
 */
const ICON_BASE_CLASSES = 'w-5 h-5 flex-shrink-0'

/**
 * 關閉按鈕基礎樣式
 */
const CLOSE_BUTTON_BASE_CLASSES = [
  'ml-auto flex-shrink-0 w-5 h-5',
  'cursor-pointer transition-colors duration-200',
  'focus:outline-none hover:scale-110',
].join(' ')

/**
 * AIDatasetToast 樣式管理 composable
 */
export function useStyles(params: UseStylesParamsType): UseStylesReturnType {
  const { severity } = params

  const severityClasses = computed(() => SEVERITY_CLASSES[severity.value])

  const baseClasses = computed(() => [...BASE_STYLE_CLASSES, severityClasses.value])

  const iconClasses = computed(() => `${ICON_BASE_CLASSES} ${ICON_COLOR_CLASSES[severity.value]}`)

  const closeButtonClasses = computed(
    () => `${CLOSE_BUTTON_BASE_CLASSES} ${CLOSE_BUTTON_CLASSES[severity.value]}`,
  )

  return {
    baseClasses,
    iconClasses,
    closeButtonClasses,
  }
}
