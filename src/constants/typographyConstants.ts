/**
 * @description 全局字級配置常數
 *
 * 此文件定義了專案中所有字級的 Tailwind 響應式類別，
 * 確保在不同裝置上提供最佳的閱讀體驗：
 * - 手機版（< 768px）：較小字級，提供精緻細膩的視覺效果
 * - 桌面版（>= 768px）：標準字級，確保舒適的閱讀體驗
 *
 * 使用方式：
 * ```typescript
 * import { BUTTON_TEXT_SIZES } from '@/constants/typographyConstants'
 *
 * // 直接使用 Tailwind 響應式類別
 * const textClass = BUTTON_TEXT_SIZES.medium  // 'text-xs md:text-sm'
 * ```
 */

/**
 * 按鈕字級
 */
export const BUTTON_TEXT_SIZES = {
  small: 'text-xs',
  medium: 'text-xs md:text-sm',
  full: 'text-sm md:text-base',
} as const

/**
 * 輸入框字級（Input / Textarea）
 */
export const INPUT_TEXT_SIZES = {
  small: 'text-xs md:text-sm',
  medium: 'text-sm md:text-base',
  full: 'text-sm md:text-base',
} as const

/**
 * 標籤字級（Label）
 */
export const LABEL_TEXT_SIZE = 'text-xs md:text-sm' as const

/**
 * 頁面標題字級
 */
export const PAGE_TITLE_TEXT_SIZE = 'text-xl md:text-2xl' as const

/**
 * 小節標題字級
 */
export const SECTION_TITLE_TEXT_SIZE = 'text-base md:text-lg' as const

/**
 * 表格字級
 */
export const TABLE_TEXT_SIZES = {
  /**
   * 表格頭部字級
   */
  header: 'text-xs md:text-sm',
  /**
   * 表格內容字級
   */
  body: 'text-xs md:text-sm',
} as const

/**
 * Modal 字級
 */
export const MODAL_TEXT_SIZES = {
  /**
   * Modal 標題字級
   */
  title: 'text-base md:text-lg',
  /**
   * Modal 內容字級
   */
  content: 'text-sm md:text-base',
} as const

/**
 * Badge 字級
 */
export const BADGE_TEXT_SIZE = 'text-xs' as const

/**
 * Toast 通知字級
 */
export const TOAST_TEXT_SIZE = 'text-xs md:text-sm' as const

/**
 * Checkbox/Radio 標籤字級
 */
export const CHECKBOX_RADIO_LABEL_TEXT_SIZE = 'text-xs md:text-sm' as const

/**
 * Select 下拉選單字級
 */
export const SELECT_TEXT_SIZES = {
  /**
   * 選擇器顯示文字字級
   */
  trigger: 'text-sm md:text-base',
  /**
   * 下拉選項字級
   */
  option: 'text-xs md:text-sm',
  /**
   * 標籤字級
   */
  label: 'text-xs md:text-sm',
} as const
