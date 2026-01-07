/**
 * @description AIDatasetCheckbox 樣式管理 composable
 *
 * 功能包含：
 * - Glassmorphism 風格的核取方塊樣式
 * - 尺寸樣式計算
 * - 狀態管理（enabled/disabled/checked）
 * - 標籤樣式計算
 * - 容器樣式計算
 * - 錯誤狀態樣式
 * - 一致的過渡動畫效果
 * - 響應式字級支援
 */
import { type ComputedRef, computed } from 'vue'

import type { AIDatasetCheckboxPropTypes } from '@/components/AIDatasetCheckbox/types'
import { CHECKBOX_RADIO_LABEL_TEXT_SIZE, LABEL_TEXT_SIZE } from '@/constants/typographyConstants'

export interface UseStylesParamsType {
  /**
   * 核取方塊尺寸
   */
  size: AIDatasetCheckboxPropTypes['size']

  /**
   * 佈局方向
   */
  direction: AIDatasetCheckboxPropTypes['direction']

  /**
   * 是否禁用
   */
  disabled: boolean

  /**
   * 是否有錯誤
   */
  hasError: boolean

  /**
   * 是否為核取方塊群組
   */
  isGroup: boolean
}

export interface UseStylesReturnType {
  /**
   * 容器樣式類別
   */
  containerClasses: ComputedRef<string>

  /**
   * 標籤樣式類別
   */
  labelClasses: ComputedRef<string>

  /**
   * 核取方塊群組容器類別
   */
  groupContainerClasses: ComputedRef<string>

  /**
   * 個別核取方塊包裝器類別
   */
  checkboxWrapperClasses: ComputedRef<string>

  /**
   * 自定義核取方塊樣式函數
   */
  getCheckboxClasses: (isChecked: boolean, isDisabled: boolean) => string

  /**
   * 核取方塊勾選標記樣式函數
   */
  getCheckmarkClasses: (isChecked: boolean, isDisabled: boolean) => string

  /**
   * 核取方塊標籤樣式類別
   */
  checkboxLabelClasses: ComputedRef<string>
}

/**
 * 尺寸樣式對應表
 */
const SIZE_CLASSES: Record<NonNullable<AIDatasetCheckboxPropTypes['size']>, string> = {
  small: 'w-4 h-4',
  medium: 'w-5 h-5',
  full: 'w-5 h-5',
}

/**
 * 基礎核取方塊容器樣式
 */
const BASE_CHECKBOX_CONTAINER_CLASSES = [
  'relative rounded border-2 flex items-center justify-center',
  'backdrop-blur-sm shadow-lg shadow-black/10',
  'transition-all duration-200 group-hover:scale-[1.02]',
].join(' ')

/**
 * 核取方塊狀態樣式
 */
const CHECKBOX_STATE_CLASSES = {
  enabled:
    'bg-white/50 border-slate-300 group-hover:border-blue-400 group-hover:shadow-xl cursor-pointer',
  disabled: 'border-slate-200 bg-gray-100/50 opacity-50 cursor-not-allowed',
  checked: 'border-blue-500 bg-blue-500 shadow-xl',
  checkedDisabled: 'border-slate-300 bg-gray-100/50 opacity-50',
}

/**
 * 勾選標記樣式
 */
const CHECKMARK_CLASSES = {
  base: 'absolute inset-0 flex items-center justify-center transition-all duration-200',
  hidden: 'opacity-0 scale-0',
  visible: 'opacity-100 scale-100',
  enabled: 'text-white',
  disabled: 'text-slate-400',
}

/**
 * 標籤基礎樣式類別（不含字級）
 */
const LABEL_BASE_CLASSES = 'block font-medium text-slate-700 mb-2'

/**
 * 容器樣式類別
 */
const CONTAINER_CLASSES = 'w-full'

/**
 * 核取方塊標籤基礎樣式類別（不含字級）
 */
const CHECKBOX_LABEL_BASE_CLASSES = 'ml-3 transition-all duration-200 select-none'

/**
 * AIDatasetCheckbox 樣式管理 composable
 */
export function useStyles(params: UseStylesParamsType): UseStylesReturnType {
  const { size, direction, disabled, hasError, isGroup } = params

  const sizeClasses = computed(() => SIZE_CLASSES[size || 'medium'])

  const containerClasses = computed(() => CONTAINER_CLASSES)

  const labelClasses = computed(() => `${LABEL_BASE_CLASSES} ${LABEL_TEXT_SIZE}`)

  const groupContainerClasses = computed(() => {
    if (!isGroup) return ''

    const baseClasses = 'space-y-2'
    const directionClasses =
      direction === 'horizontal' ? 'flex flex-wrap gap-4 space-y-0' : 'space-y-2'

    return `${baseClasses} ${directionClasses}`
  })

  const checkboxWrapperClasses = computed(() => {
    return 'flex items-center cursor-pointer group px-4 py-3'
  })

  /**
   * 獲取核取方塊容器的完整樣式類
   */
  const getCheckboxClasses = (isChecked: boolean, isDisabled: boolean) => {
    let classes = `${BASE_CHECKBOX_CONTAINER_CLASSES} ${sizeClasses.value}`

    if (isDisabled) {
      classes += ` ${isChecked ? CHECKBOX_STATE_CLASSES.checkedDisabled : CHECKBOX_STATE_CLASSES.disabled}`
    } else if (isChecked) {
      classes += ` ${CHECKBOX_STATE_CLASSES.checked}`
    } else {
      classes += ` ${CHECKBOX_STATE_CLASSES.enabled}`
    }

    if (hasError && !isDisabled) {
      classes = classes.replace('border-slate-300', 'border-red-300')
      classes = classes.replace('group-hover:border-blue-400', 'group-hover:border-red-400')
    }

    return classes
  }

  /**
   * 獲取勾選標記的樣式類
   */
  const getCheckmarkClasses = (isChecked: boolean, isDisabled: boolean) => {
    let classes = CHECKMARK_CLASSES.base

    if (isChecked) {
      classes += ` ${CHECKMARK_CLASSES.visible}`
      classes += ` ${isDisabled ? CHECKMARK_CLASSES.disabled : CHECKMARK_CLASSES.enabled}`
    } else {
      classes += ` ${CHECKMARK_CLASSES.hidden}`
    }

    return classes
  }

  const checkboxLabelClasses = computed(() => {
    return `${CHECKBOX_LABEL_BASE_CLASSES} ${CHECKBOX_RADIO_LABEL_TEXT_SIZE} ${disabled ? 'text-slate-400 cursor-not-allowed' : 'text-slate-600 group-hover:text-slate-700 cursor-pointer'}`
  })

  return {
    containerClasses,
    labelClasses,
    groupContainerClasses,
    checkboxWrapperClasses,
    getCheckboxClasses,
    getCheckmarkClasses,
    checkboxLabelClasses,
  }
}
