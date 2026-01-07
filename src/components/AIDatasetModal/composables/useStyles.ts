/**
 * @description AIDatasetModal 樣式管理 composable
 *
 * 功能包含：
 * - 模態框容器樣式計算
 * - 模態框內容樣式計算
 * - 標題樣式計算
 * - 按鈕容器樣式計算
 * - 響應式尺寸處理
 * - 響應式字級支援
 *
 * @param size - 模態框尺寸，預設 'medium'
 *   - small: 小型模態框 (max-w-sm)
 *   - medium: 中型模態框 (max-w-md)
 *   - large: 大型模態框 (max-w-lg)
 *
 * @returns modalContainerClasses - 模態框容器樣式類別
 * @returns modalContentClasses - 模態框內容樣式類別
 * @returns modalTitleClasses - 模態框標題樣式類別
 * @returns modalButtonContainerClasses - 模態框按鈕容器樣式類別
 */
import { computed } from 'vue'

import type { AIDatasetModalPropTypes } from '@/components/AIDatasetModal/types'
import { MODAL_TEXT_SIZES } from '@/constants/typographyConstants'

export const useModalStyles = (size: AIDatasetModalPropTypes['size'] = 'medium') => {
  /**
   * 模態框容器樣式
   */
  const modalContainerClasses = computed(() => [
    'fixed inset-0 z-50 flex items-center justify-center backdrop-blur-sm bg-black/20',
  ])

  /**
   * 模態框內容樣式
   */
  const modalContentClasses = computed(() => [
    'backdrop-blur-lg bg-white/90 border border-white/40 rounded-2xl shadow-xl shadow-black/10 w-full max-h-[90vh] overflow-y-auto',
    {
      'max-w-sm': size === 'small',
      'max-w-md': size === 'medium',
      'max-w-lg': size === 'large',
    },
  ])

  /**
   * 模態框標題樣式
   */
  const modalTitleClasses = computed(() => {
    return [`font-semibold text-slate-700 mb-4 ${MODAL_TEXT_SIZES.title}`]
  })

  /**
   * 模態框按鈕容器樣式
   */
  const modalButtonContainerClasses = computed(() => ['flex justify-end space-x-3 mt-6'])

  return {
    modalContainerClasses,
    modalContentClasses,
    modalTitleClasses,
    modalButtonContainerClasses,
  }
}
