/**
 * 側邊欄相關常數定義
 */

/**
 * LocalStorage 儲存鍵值
 */
export const SIDEBAR_STORAGE_KEY = 'navbarShowLabels' as const

/**
 * 側邊欄寬度設定
 */
export const SIDEBAR_WIDTH = {
  EXPANDED: 'w-32', // 128px
  COLLAPSED: 'w-16', // 64px
} as const

/**
 * 側邊欄預設狀態
 */
export const SIDEBAR_DEFAULT_STATE = {
  SHOW_LABELS: true,
} as const

/**
 * 動畫過渡時間
 */
export const SIDEBAR_TRANSITION = {
  DURATION: 'duration-300',
} as const
