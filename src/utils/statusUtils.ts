/**
 * @description 狀態工具函數
 *
 * 統一管理所有狀態相關的工具函數，確保一致性
 *
 * 功能包含：
 * - 狀態格式化函數
 * - 狀態樣式取得函數
 *
 * 使用範例：
 * ```typescript
 * import { formatStatus, getStatusClass } from '@/utils/statusUtils'
 *
 * // 格式化狀態顯示
 * const statusText = formatStatus('ENABLE') // '啟用'
 *
 * // 取得狀態樣式
 * const statusClass = getStatusClass('ENABLE') // 'bg-green-100/80 text-green-700'
 * ```
 */
import type { BaseStatusType } from '@/constants/statusConstants'
import { STATUS_BASE_CLASS_MAP, STATUS_LABELS } from '@/constants/statusConstants'

/**
 * @description 格式化狀態顯示文字
 *
 * 統一所有頁面的狀態翻譯，確保介面一致性
 * 使用 statusConstants.ts 中統一定義的狀態標籤
 *
 * @param status - 狀態類型
 *   - ENABLE: 啟用
 *   - DISABLE: 停用
 *
 * @returns 格式化後的狀態顯示文字
 */
export const formatStatus = (status: BaseStatusType): string => {
  return STATUS_LABELS[status]
}

/**
 * @description 取得狀態對應的基礎 CSS 類別
 *
 * 提供基礎的 CSS 類別，適用於需要自訂樣式的場景
 * 使用 statusConstants.ts 中統一定義的樣式對應表
 *
 * @param status - 狀態值
 * @returns CSS 類別字串
 */
export const getStatusClass = (status: BaseStatusType): string => {
  return STATUS_BASE_CLASS_MAP[status]
}
