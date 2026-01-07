import { computed } from 'vue'

import { LABEL_TEXT_SIZE, SELECT_TEXT_SIZES } from '@/constants/typographyConstants'

export const useSelectStyles = () => {
  /**
   * 容器樣式
   */
  const containerClasses = 'relative'

  /**
   * 標籤樣式
   */
  const labelClasses = computed(() => `block font-medium text-slate-700 mb-2 ${LABEL_TEXT_SIZE}`)

  /**
   * 選擇器按鈕樣式
   */
  const triggerClasses = computed(() => ({
    base: [
      'relative w-full px-4 py-3 text-left cursor-pointer',
      'bg-white/50 backdrop-blur-lg border border-white/40 rounded-2xl',
      'shadow-lg shadow-black/5 text-slate-600',
      'transition-all duration-200',
      'focus:outline-none focus:ring-2 focus:ring-slate-300 focus:border-slate-300',
      'hover:bg-white/60 hover:shadow-xl hover:scale-[1.01]',
      SELECT_TEXT_SIZES.trigger,
    ].join(' '),
    disabled: [
      'relative w-full px-4 py-3 text-left cursor-not-allowed',
      'bg-gray-100/50 backdrop-blur-lg border border-gray-200/40 rounded-2xl',
      'shadow-lg shadow-black/5 text-slate-400',
      'transition-all duration-200 opacity-50',
      SELECT_TEXT_SIZES.trigger,
    ].join(' '),
    error: [
      'relative w-full px-4 py-3 text-left cursor-pointer',
      'bg-white/50 backdrop-blur-lg border border-red-300/60 rounded-2xl',
      'shadow-lg shadow-black/5 text-slate-600',
      'transition-all duration-200',
      'focus:outline-none focus:ring-2 focus:ring-red-300 focus:border-red-300',
      'hover:bg-white/60 hover:shadow-xl hover:scale-[1.01]',
      SELECT_TEXT_SIZES.trigger,
    ].join(' '),
  }))

  /**
   * 下拉箭頭樣式
   */
  const arrowClasses = computed(() => ({
    base: 'absolute right-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-slate-500 transition-transform duration-200',
    open: 'absolute right-3 top-1/2 transform -translate-y-1/2 rotate-180 w-4 h-4 text-slate-500 transition-transform duration-200',
    disabled:
      'absolute right-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-slate-400 transition-transform duration-200',
  }))

  /**
   * 清除按鈕樣式
   */
  const clearButtonClasses = [
    'absolute right-8 top-1/2 transform -translate-y-1/2',
    'w-4 h-4 text-slate-400 hover:text-slate-600',
    'transition-colors duration-200 cursor-pointer',
  ].join(' ')

  /**
   * 下拉選單容器樣式
   */
  const dropdownClasses = [
    'absolute z-50 w-full mt-1 max-h-60 overflow-auto',
    'bg-white/90 backdrop-blur-lg border border-white/40 rounded-2xl',
    'shadow-xl shadow-black/10',
    'transform transition-all duration-200 origin-top',
  ].join(' ')

  /**
   * 下拉選項樣式
   */
  const optionClasses = computed(() => ({
    base: [
      'relative px-4 py-3 text-slate-600 cursor-pointer transition-colors duration-200',
      'hover:bg-slate-100/80 hover:text-slate-700',
      SELECT_TEXT_SIZES.option,
    ].join(' '),
    selected: [
      'relative px-4 py-3 text-blue-700 cursor-pointer transition-colors duration-200',
      'bg-blue-50/80 hover:bg-blue-100/80',
      SELECT_TEXT_SIZES.option,
    ].join(' '),
    disabled: [
      'relative px-4 py-3 text-slate-400 cursor-not-allowed',
      'opacity-50',
      SELECT_TEXT_SIZES.option,
    ].join(' '),
  }))

  /**
   * 預留位置文字樣式
   */
  const placeholderClasses = 'text-slate-400'

  /**
   * 選中文字樣式
   */
  const selectedTextClasses = 'text-slate-600 truncate pr-8'

  /**
   * 錯誤訊息樣式
   */
  const errorMessageClasses = 'mt-2 text-sm text-red-600'

  /**
   * 尺寸樣式
   */
  const sizeClasses = computed(() => ({
    small: 'w-32',
    medium: 'w-48',
    large: 'w-64',
    full: 'w-full',
  }))

  /**
   * 動畫類別
   */
  const animationClasses = computed(() => ({
    enter: 'opacity-0 scale-95',
    enterTo: 'opacity-100 scale-100',
    leave: 'opacity-100 scale-100',
    leaveTo: 'opacity-0 scale-95',
  }))

  /**
   * 獲取觸發器樣式類
   */
  const getTriggerClasses = (disabled: boolean, error: boolean) => {
    if (disabled) return triggerClasses.value.disabled
    if (error) return triggerClasses.value.error
    return triggerClasses.value.base
  }

  /**
   * 獲取箭頭樣式類
   */
  const getArrowClasses = (isOpen: boolean, disabled: boolean) => {
    if (disabled) return arrowClasses.value.disabled
    return isOpen ? arrowClasses.value.open : arrowClasses.value.base
  }

  /**
   * 獲取選項樣式類
   */
  const getOptionClasses = (isSelected: boolean, isDisabled: boolean) => {
    if (isDisabled) return optionClasses.value.disabled
    return isSelected ? optionClasses.value.selected : optionClasses.value.base
  }

  return {
    containerClasses,
    labelClasses,
    clearButtonClasses,
    dropdownClasses,
    placeholderClasses,
    selectedTextClasses,
    errorMessageClasses,
    sizeClasses,
    animationClasses,
    getTriggerClasses,
    getArrowClasses,
    getOptionClasses,
  }
}
