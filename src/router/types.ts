import type { FunctionalComponent, HTMLAttributes, VNodeProps } from 'vue'

import type { PermissionNameType } from '@/apiService/apiSchema/authAPISchema'

/**
 * @description Router meta 屬性類型定義
 *
 * 定義路由 meta 物件中可使用的所有屬性及其類型，
 * 用於控制頁面佈局、權限驗證、側邊欄顯示等功能。
 *
 * @property layout - 頁面佈局類型
 *   - 'centered': 置中佈局，用於登入、錯誤頁面等獨立頁面
 *   - 'sidebar': 側邊欄佈局，用於主要的管理功能頁面
 *   - 主路由通常需要指定，子路由會繼承父路由的佈局
 *
 * @property needAuth - 是否需要身份驗證 (必填)
 *   - true: 需要身份驗證，未登入用戶會被重導向至登入頁面
 *   - false: 不需要身份驗證，任何用戶都可以訪問
 *   - 所有路由都必須明確指定此屬性
 *
 * @property showInSidebar - 是否在側邊欄中顯示
 *   - true: 在側邊欄中顯示此路由的連結
 *   - false 或 undefined: 不在側邊欄中顯示
 *   - 只有 layout 為 'sidebar' 的路由才會考慮此屬性
 *   - 通常用於主要的功能模組，子路由不需要設定
 *
 * @property icon - 側邊欄顯示的圖示組件
 *   - 當 showInSidebar 為 true 時必須提供
 *   - 通常使用 @heroicons/vue 的圖示組件
 *   - 類型: FunctionalComponent<HTMLAttributes & VNodeProps>
 *
 * @property label - 側邊欄顯示的文字標籤
 *   - 當 showInSidebar 為 true 時必須提供
 *   - 應該使用簡潔明瞭的中文描述功能模組
 *
 * @example
 * ```typescript
 * // 需要認證的側邊欄頁面
 * import { UserGroupIcon } from '@heroicons/vue/24/outline'
 *
 * meta: {
 *   layout: 'sidebar',
 *   needAuth: true,
 *   showInSidebar: true,
 *   icon: UserGroupIcon,
 *   label: '使用者管理'
 * }
 *
 * // 不需要認證的置中頁面
 * meta: {
 *   layout: 'centered',
 *   needAuth: false
 * }
 *
 * // 子路由
 * meta: {
 *   needAuth: true
 * }
 * ```
 */
export interface RouterMetaType {
  /** 頁面佈局類型 */
  layout?: 'centered' | 'sidebar'

  /** 是否需要身份驗證 (必填) */
  needAuth: boolean

  /** 擁有所需權限才可進入，權限來自後端 API */
  permission?: PermissionNameType

  /** 是否在側邊欄中顯示 */
  showInSidebar?: boolean

  /** 側邊欄顯示的圖示組件 */
  icon?: FunctionalComponent<HTMLAttributes & VNodeProps>

  /** 側邊欄顯示的文字標籤 */
  label?: string
}
