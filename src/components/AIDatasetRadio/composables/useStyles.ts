import { computed } from 'vue'

import { CHECKBOX_RADIO_LABEL_TEXT_SIZE, LABEL_TEXT_SIZE } from '@/constants/typographyConstants'

export const useRadioStyles = () => {
  /**
   * 單選群組容器樣式
   */
  const containerClasses = computed(() => ({
    horizontal: 'flex space-x-4 px-4 py-3',
    vertical: 'flex flex-col space-y-3',
  }))

  /**
   * 單選項目樣式
   */
  const itemClasses = 'flex items-center cursor-pointer group'

  /**
   * 自定義單選按鈕樣式
   */
  const radioButtonClasses = computed(() => ({
    base: [
      'relative w-5 h-5 rounded-full border-2 flex items-center justify-center',
      'bg-white/50 backdrop-blur-sm shadow-lg shadow-black/10',
      'transition-all duration-200 group-hover:scale-[1.05]',
    ].join(' '),
    enabled: 'border-slate-300 group-hover:border-blue-400 group-hover:shadow-xl',
    disabled: 'border-slate-200 bg-gray-100/50 opacity-50 cursor-not-allowed',
    checked: 'border-blue-500 bg-blue-50/80 shadow-xl',
    checkedDisabled: 'border-slate-300 bg-gray-100/50 opacity-50',
  }))

  /**
   * 內部圓點樣式
   */
  const radioInnerClasses = computed(() => ({
    base: ['w-2.5 h-2.5 rounded-full transition-all duration-200', 'opacity-0 scale-0'].join(' '),
    checked: 'opacity-100 scale-100 bg-blue-500',
    checkedDisabled: 'opacity-100 scale-100 bg-slate-400',
  }))

  /**
   * 標籤文字樣式
   */
  const labelClasses = computed(() => ({
    base: `ml-3 transition-all duration-200 ${CHECKBOX_RADIO_LABEL_TEXT_SIZE}`,
    enabled: 'text-slate-600 group-hover:text-slate-700',
    disabled: 'text-slate-400 cursor-not-allowed',
  }))

  /**
   * 主標籤樣式
   */
  const mainLabelClasses = computed(
    () => `block font-medium text-slate-700 mb-2 ${LABEL_TEXT_SIZE}`,
  )

  /**
   * 獲取單選按鈕的完整樣式類
   */
  const getRadioButtonClasses = (
    isChecked: boolean,
    isDisabled: boolean,
    isGroupDisabled: boolean,
  ) => {
    const disabled = isDisabled || isGroupDisabled
    let classes = radioButtonClasses.value.base

    if (disabled) {
      classes += ` ${isChecked ? radioButtonClasses.value.checkedDisabled : radioButtonClasses.value.disabled}`
    } else if (isChecked) {
      classes += ` ${radioButtonClasses.value.checked}`
    } else {
      classes += ` ${radioButtonClasses.value.enabled}`
    }

    return classes
  }

  /**
   * 獲取內部圓點的樣式類
   */
  const getRadioInnerClasses = (
    isChecked: boolean,
    isDisabled: boolean,
    isGroupDisabled: boolean,
  ) => {
    const disabled = isDisabled || isGroupDisabled
    let classes = radioInnerClasses.value.base

    if (isChecked) {
      classes += ` ${disabled ? radioInnerClasses.value.checkedDisabled : radioInnerClasses.value.checked}`
    }

    return classes
  }

  /**
   * 獲取標籤文字的樣式類
   */
  const getLabelClasses = (isDisabled: boolean, isGroupDisabled: boolean) => {
    const disabled = isDisabled || isGroupDisabled
    return `${labelClasses.value.base} ${disabled ? labelClasses.value.disabled : labelClasses.value.enabled}`
  }

  return {
    containerClasses,
    itemClasses,
    mainLabelClasses,
    getRadioButtonClasses,
    getRadioInnerClasses,
    getLabelClasses,
  }
}
